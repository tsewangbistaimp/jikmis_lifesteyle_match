// The guest's search lives in the URL (?stay=nightly&from=...), so every page
// (results, flat detail, booking) can read it and links can be shared.

import { addDays, addMonths, getFeatures, getPrice, getUnits, isAvailable, nearestPlace, today } from "./data";
import { destinations } from "./mock-data";
import { CRITERIA, DEFAULT_WEIGHTS, matchScore, type MatchResult, type Weights } from "./match-score";
import type { StayType, Unit } from "./types";

export interface Search {
  stay: StayType;
  from: string;
  to: string;
  guests: number;
  target: number;
  max: number;
  place?: string; // id from `destinations`
  preferred: number; // minutes
  limit: number; // minutes
  must: string[];
}

export const MUST_HAVES = ["Wi-Fi", "Hot water", "Kitchen", "Parking"] as const;

type Params = Record<string, string | string[] | undefined>;

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const num = (v: string | undefined, fallback: number) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : fallback;
};

export function defaultSearch(stay: StayType = "nightly"): Search {
  // Monthly stays usually start a few weeks out; nightly stays next week.
  const from = addDays(today(), stay === "nightly" ? 7 : 32);
  return stay === "nightly"
    ? { stay, from, to: addDays(from, 3), guests: 2, target: 2500, max: 4000, preferred: 20, limit: 45, must: [] }
    : { stay, from, to: addMonths(from, 3), guests: 1, target: 25000, max: 32000, preferred: 25, limit: 50, must: [] };
}

export function parseSearch(params: Params): Search {
  const stay: StayType = one(params.stay) === "monthly" ? "monthly" : "nightly";
  const d = defaultSearch(stay);
  const from = one(params.from) ?? d.from;
  const to = one(params.to) ?? d.to;
  return {
    stay,
    from,
    to: to > from ? to : d.to,
    guests: num(one(params.guests), d.guests),
    target: num(one(params.target), d.target),
    max: num(one(params.max), d.max),
    place: one(params.place) || undefined,
    preferred: num(one(params.preferred), d.preferred),
    limit: num(one(params.limit), d.limit),
    must: (one(params.must) ?? "").split(",").filter(Boolean),
  };
}

export function toQuery(s: Search) {
  const q = new URLSearchParams({
    stay: s.stay,
    from: s.from,
    to: s.to,
    guests: String(s.guests),
    target: String(s.target),
    max: String(s.max),
    preferred: String(s.preferred),
    limit: String(s.limit),
  });
  if (s.place) q.set("place", s.place);
  if (s.must.length) q.set("must", s.must.join(","));
  return q.toString();
}

export function placeName(id?: string) {
  return destinations.find((d) => d.id === id)?.name;
}

export interface ScoredUnit {
  unit: Unit;
  price: number;
  available: boolean;
  /** Why a flat is left out: the hard limits come before the score. */
  excludedBecause?: string;
  match: MatchResult;
}

/** Score one flat for a search. Hard limits first: dates, budget ceiling, stay type, guests. */
export function scoreUnit(unit: Unit, s: Search, weights: Weights): ScoredUnit {
  const price = getPrice(unit.id, s.stay)?.amount ?? 0;
  const available = isAvailable(unit.id, s.from, s.to);
  const commute = destinations.find((d) => d.id === s.place)?.minutes;

  let excludedBecause: string | undefined;
  if (!unit.stayTypes.includes(s.stay)) excludedBecause = "Not offered for this stay type";
  else if (unit.maxGuests < s.guests) excludedBecause = `Sleeps up to ${unit.maxGuests}`;
  else if (price > s.max) excludedBecause = "Over your maximum budget";
  else if (!available) excludedBecause = "Booked on your dates";
  else {
    // Must-haves are filters and listing facts, not part of the score.
    const features = getFeatures(unit.id);
    const missing = s.must.find(
      (m) => !features.some((f) => f.feature === m && f.dataStatus !== "unknown"),
    );
    if (missing) excludedBecause = `${missing} not confirmed`;
  }

  const match = matchScore(
    {
      price,
      targetPrice: s.target,
      maxPrice: s.max,
      commuteMinutes: commute,
      preferredMinutes: s.preferred,
      limitMinutes: s.limit,
      busStopM: nearestPlace("bus_stop")?.distanceM,
      gymM: nearestPlace("gym")?.distanceM,
      shopsM: nearestPlace("market")?.distanceM,
    },
    weights,
  );
  return { unit, price, available, excludedBecause, match };
}

export function searchUnits(s: Search, weights: Weights) {
  const all = getUnits().map((u) => scoreUnit(u, s, weights));
  const matches = all.filter((r) => !r.excludedBecause).sort((a, b) => b.match.score - a.match.score);
  const excluded = all.filter((r) => r.excludedBecause);
  return { matches, excluded };
}

// ---- Slider weights in the URL (?w=5,4,3,2,1), so the flat page shows the same score ----


export function parseWeights(params: Params): Weights {
  const parts = (one(params.w) ?? "").split(",").map(Number);
  if (parts.length !== CRITERIA.length || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 5)) {
    return DEFAULT_WEIGHTS;
  }
  return Object.fromEntries(CRITERIA.map((k, i) => [k, parts[i]])) as Weights;
}

export function weightsQuery(w: Weights) {
  return `w=${CRITERIA.map((k) => w[k]).join(",")}`;
}
