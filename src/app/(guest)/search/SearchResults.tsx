"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { FlatPhoto } from "@/components/FlatPhoto";
import { MapView } from "@/components/MapView";
import { Reasons } from "@/components/ScoreBreakdown";
import { ScoreRing } from "@/components/ScoreRing";
import { SearchForm } from "@/components/SearchForm";
import { WeightSliders } from "@/components/WeightSliders";
import { mapPoints } from "@/lib/data";
import { formatDateRange, npr } from "@/lib/format";
import type { Weights } from "@/lib/match-score";
import { placeName, searchUnits, toQuery, weightsQuery, type Search } from "@/lib/search";

export function SearchResults({ search, initialWeights }: { search: Search; initialWeights: Weights }) {
  const t = useTranslations();
  const [weights, setWeights] = useState(initialWeights);
  const { matches, excluded } = searchUnits(search, weights);
  const best = matches[0];
  const per = search.stay === "nightly" ? t("common.perNight") : t("common.perMonth");
  const linkQuery = `${toQuery(search)}&${weightsQuery(weights)}`;

  const summary = [
    t(`common.${search.stay}`),
    formatDateRange(search.from, search.to),
    `${search.guests} ${search.guests === 1 ? "guest" : t("common.guests").toLowerCase()}`,
    `up to ${npr(search.max)} ${per}`,
    search.place ? `${placeName(search.place)} ≤ ${search.limit} min` : null,
    ...search.must,
  ].filter(Boolean);

  return (
    <div className="container page">
      <div className="page-head">
        <div>
          <h1>{t("search.title")}</h1>
          <p>{summary.join(" · ")}</p>
        </div>
      </div>

      <div className="sidebar-layout">
        <aside className="stack">
          <div className="panel">
            <h3>{t("search.matters")}</h3>
            <p className="micro muted">{t("search.sliderNote")}</p>
            <WeightSliders weights={weights} onChange={setWeights} commuteOff={!search.place} />
            <p className="micro muted">
              Hard limits come first: dates, maximum budget, stay type and guests. Must-haves are filters, not part of the score.
            </p>
          </div>
          <details className="lm-card card">
            <summary style={{ cursor: "pointer", fontWeight: 600 }}>{t("search.editSearch")}</summary>
            <div style={{ marginTop: 16 }}>
              <SearchForm initial={search} />
            </div>
          </details>
        </aside>

        <section className="stack" aria-label="Results">
          {best && (
            <div className="grid-2">
              <div className="best-pick">
                <span className="lm-kicker" style={{ margin: 0 }}>{t("search.bestMatch")}</span>
                <div className="row" style={{ flexWrap: "nowrap", gap: 16 }}>
                  <ScoreRing score={best.match.score} size="lg" />
                  <div>
                    <h2>{best.unit.name}</h2>
                    <p className="muted">{best.unit.tagline}</p>
                    <p style={{ fontWeight: 700 }}>{npr(best.price)} {per}</p>
                  </div>
                </div>
                <Reasons match={best.match} />
                <Link className="lm-btn lm-btn--primary" href={`/flats/${best.unit.id}?${linkQuery}`}>{t("search.open")}</Link>
              </div>
              <MapView height={300} points={mapPoints()} />
            </div>
          )}

          {matches.length === 0 && <div className="empty">{t("search.noResults")}. Try other dates or a higher maximum budget.</div>}

          {matches.map(({ unit, price, match }) => (
            <Link key={unit.id} href={`/flats/${unit.id}?${linkQuery}`} className="lm-card result">
              <FlatPhoto hue={unit.photoHue} label={unit.name} />
              <div>
                <h3>{unit.name} <span className="muted small" style={{ fontFamily: "var(--font-body)" }}>· {unit.tagline}</span></h3>
                <p className="small muted" style={{ marginBottom: 8 }}>
                  <b style={{ color: "var(--heading)" }}>{npr(price)} {per}</b> · sleeps {unit.maxGuests} · {unit.floor}
                </p>
                <Reasons match={match} />
              </div>
              <ScoreRing score={match.score} />
            </Link>
          ))}

          {excluded.length > 0 && (
            <div>
              <h3 style={{ marginBottom: 8 }}>{t("search.notShown")}</h3>
              <ul className="small muted" style={{ margin: 0, paddingLeft: 20 }}>
                {excluded.map((r) => (
                  <li key={r.unit.id}>{r.unit.name}: {r.excludedBecause}</li>
                ))}
              </ul>
            </div>
          )}

          <p className="micro muted">
            All four flats are in one building, so travel, transport, gym and shop scores are the same and the ranking mostly follows price. Scores become more useful when more Boudha landlords join.
          </p>
        </section>
      </div>
    </div>
  );
}
