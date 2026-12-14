"use client";

import { useTranslations } from "next-intl";
import { CRITERIA, type Weights } from "@/lib/match-score";

const LEVELS = ["Off", "Low", "Low-med", "Medium", "Med-high", "High"];

export function WeightSliders({ weights, onChange, commuteOff }: { weights: Weights; onChange: (w: Weights) => void; commuteOff?: boolean }) {
  const t = useTranslations("search");
  return (
    <div>
      {CRITERIA.map((k) => (
        <div className="slider" key={k}>
          <label htmlFor={`w-${k}`}>
            {t(k)} <small>{k === "commute" && commuteOff ? "Add a place" : LEVELS[weights[k]]}</small>
          </label>
          <input
            id={`w-${k}`}
            type="range"
            min={0}
            max={5}
            value={weights[k]}
            disabled={k === "commute" && commuteOff}
            onChange={(e) => onChange({ ...weights, [k]: Number(e.target.value) })}
          />
        </div>
      ))}
    </div>
  );
}
