// Lifestyle Match score, version 1 (project document, section 7).
// A rule-based weighted average from 0 to 100. No AI decides the score.
// In the real app this runs in a Supabase Edge Function; it is a pure function so it can move there unchanged.

import type { DataStatus } from "./types";

export type CriterionKey = "commute" | "budget" | "transport" | "gym" | "shops";

/** Slider weights: 0 = off, 1 = low, 3 = medium, 5 = high. */
export type Weights = Record<CriterionKey, number>;

export const DEFAULT_WEIGHTS: Weights = { commute: 5, budget: 4, transport: 3, gym: 2, shops: 1 };

export const CRITERIA: CriterionKey[] = ["commute", "budget", "transport", "gym", "shops"];

export interface MatchInput {
  price: number;
  targetPrice: number;
  maxPrice: number;
  /** Estimated minutes to the guest's "place I go often". Undefined when the guest gave no place. */
  commuteMinutes?: number;
  preferredMinutes: number;
  limitMinutes: number;
  /** Walking distances in metres. Undefined means the fact is unknown. */
  busStopM?: number;
  gymM?: number;
  shopsM?: number;
}

export interface CriterionResult {
  key: CriterionKey;
  score: number; // 0 to 100
  weight: number;
  status: DataStatus;
  /** Plain-words fact behind the score, e.g. "Bus stop 250 m". */
  fact: string;
}

export interface MatchResult {
  score: number; // 0 to 100
  criteria: CriterionResult[];
  reasonsFor: string[];
  reasonsAgainst: string[];
  unknown: string[];
}

/** 100 at or below `full`, falling in a straight line to 0 at `zero`. */
export function linear(value: number, full: number, zero: number) {
  if (value <= full) return 100;
  if (value >= zero) return 0;
  return Math.round(100 - ((value - full) / (zero - full)) * 100);
}

const NEUTRAL = 50; // honesty rule: an unknown fact scores 50 and is listed as unknown

function distanceCriterion(
  key: CriterionKey,
  label: string,
  metres: number | undefined,
  full: number,
  zero: number,
  weight: number,
): CriterionResult {
  if (metres === undefined) {
    return { key, score: NEUTRAL, weight, status: "unknown", fact: `${label}: unknown` };
  }
  return { key, score: linear(metres, full, zero), weight, status: "estimated", fact: `${label} ${metres} m` };
}

export function matchScore(input: MatchInput, weights: Weights): MatchResult {
  const npr = (n: number) => `NPR ${n.toLocaleString("en-IN")}`;

  const criteria: CriterionResult[] = [
    input.commuteMinutes === undefined
      ? // No place given: commute is switched off rather than guessed.
        { key: "commute", score: NEUTRAL, weight: 0, status: "unknown", fact: "Add a place you go often to score travel time" }
      : {
          key: "commute",
          score: linear(input.commuteMinutes, input.preferredMinutes, input.limitMinutes),
          weight: weights.commute,
          status: "estimated",
          fact: `About ${input.commuteMinutes} min to your place`,
        },
    {
      key: "budget",
      score: linear(input.price, input.targetPrice, input.maxPrice),
      weight: weights.budget,
      status: "verified",
      fact: input.price <= input.targetPrice ? `${npr(input.price)}, within your target` : `${npr(input.price - input.targetPrice)} over your target`,
    },
    distanceCriterion("transport", "Bus stop", input.busStopM, 200, 1000, weights.transport),
    distanceCriterion("gym", "Gym", input.gymM, 300, 1500, weights.gym),
    distanceCriterion("shops", "Market", input.shopsM, 200, 1000, weights.shops),
  ];

  const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0);
  const score = totalWeight
    ? Math.round(criteria.reduce((sum, c) => sum + c.score * c.weight, 0) / totalWeight)
    : 0;

  // Honesty rule: every score shows its top 2 reasons for and top 1 to 2 reasons against.
  const counted = criteria.filter((c) => c.weight > 0 && c.status !== "unknown");
  const byImpact = [...counted].sort((a, b) => b.score * b.weight - a.score * a.weight);
  const reasonsFor = byImpact.filter((c) => c.score >= 70).slice(0, 2).map((c) => c.fact);
  const reasonsAgainst = [...counted]
    .filter((c) => c.score < 70)
    .sort((a, b) => (100 - b.score) * b.weight - (100 - a.score) * a.weight)
    .slice(0, 2)
    .map((c) => c.fact);
  const unknown = criteria.filter((c) => c.status === "unknown" && c.weight > 0).map((c) => c.fact);

  return { score, criteria, reasonsFor, reasonsAgainst, unknown };
}
