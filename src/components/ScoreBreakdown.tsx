import { useTranslations } from "next-intl";
import type { MatchResult } from "@/lib/match-score";
import { DataBadge } from "./DataBadge";

/** Per-criterion bars plus reasons for and against (honesty rules, section 7). */
export function ScoreBreakdown({ match }: { match: MatchResult }) {
  const t = useTranslations("search");
  return (
    <div className="stack">
      <div>
        {match.criteria.map((c) => (
          <div className="criterion" key={c.key}>
            <span>
              {t(c.key)} <small>×{c.weight}</small>
            </span>
            <div className="bar-track"><i style={{ width: `${c.weight ? c.score : 0}%` }} /></div>
            <span className="num" style={{ textAlign: "right", fontWeight: 700 }}>{c.weight ? c.score : "–"}</span>
            <DataBadge status={c.status} />
          </div>
        ))}
      </div>
      <Reasons match={match} />
      <p className="micro muted">
        Match % = Σ(weight × criterion score) ÷ Σ weights. Unknown facts score a neutral 50. Travel times are estimated (driving time × 1.5 for traffic).
      </p>
    </div>
  );
}

export function Reasons({ match, limit }: { match: MatchResult; limit?: number }) {
  const forList = limit ? match.reasonsFor.slice(0, limit) : match.reasonsFor;
  return (
    <div className="reasons">
      {forList.map((r) => <span key={r} className="reason-for">✓ {r}</span>)}
      {match.reasonsAgainst.map((r) => <span key={r} className="reason-against">✕ {r}</span>)}
      {match.unknown.map((r) => <span key={r} className="reason-unknown">? {r}</span>)}
    </div>
  );
}
