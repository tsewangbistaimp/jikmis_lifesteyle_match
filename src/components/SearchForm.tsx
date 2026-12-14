"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { destinations } from "@/lib/mock-data";
import { defaultSearch, MUST_HAVES, toQuery, type Search } from "@/lib/search";
import type { StayType } from "@/lib/types";

/**
 * Step 2 and 3 of the guest journey: stay type, dates, people, budget,
 * then optionally "a place I go often" and must-haves. Submits to /search.
 */
export function SearchForm({ initial, compact }: { initial?: Search; compact?: boolean }) {
  const t = useTranslations();
  const router = useRouter();
  const [s, setS] = useState<Search>(initial ?? defaultSearch());
  const [more, setMore] = useState(!compact || Boolean(initial?.place || initial?.must.length));

  const set = <K extends keyof Search>(key: K, value: Search[K]) => setS((prev) => ({ ...prev, [key]: value }));

  function changeStay(stay: StayType) {
    // Budget and dates mean different things per night and per month, so reset them.
    const d = defaultSearch(stay);
    setS((prev) => ({ ...d, place: prev.place, must: prev.must }));
  }

  function toggleMust(item: string) {
    set("must", s.must.includes(item) ? s.must.filter((m) => m !== item) : [...s.must, item]);
  }

  const unit = s.stay === "nightly" ? t("common.perNight") : t("common.perMonth");

  return (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(`/search?${toQuery(s)}`);
      }}
    >
      <div className="pills" role="group" aria-label="Stay type">
        {(["nightly", "monthly"] as const).map((st) => (
          <button key={st} type="button" className="pill" aria-pressed={s.stay === st} onClick={() => changeStay(st)}>
            {t(`common.${st}`)}
          </button>
        ))}
      </div>

      <div className="grid-2" style={{ gap: 12 }}>
        <label className="field">
          <span>{s.stay === "nightly" ? t("common.checkIn") : t("common.moveIn")}</span>
          <input className="lm-input" type="date" value={s.from} onChange={(e) => set("from", e.target.value)} required />
        </label>
        <label className="field">
          <span>{s.stay === "nightly" ? t("common.checkOut") : t("common.moveOut")}</span>
          <input className="lm-input" type="date" value={s.to} min={s.from} onChange={(e) => set("to", e.target.value)} required />
        </label>
        <label className="field">
          <span>{t("search.target")} <span className="hint">{unit}</span></span>
          <input className="lm-input" type="number" min={0} step={100} value={s.target} onChange={(e) => set("target", Number(e.target.value))} />
        </label>
        <label className="field">
          <span>{t("search.max")} <span className="hint">{unit}</span></span>
          <input className="lm-input" type="number" min={0} step={100} value={s.max} onChange={(e) => set("max", Number(e.target.value))} />
        </label>
        <label className="field">
          <span>{t("common.guests")}</span>
          <select className="lm-input" value={s.guests} onChange={(e) => set("guests", Number(e.target.value))}>
            {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </label>
        <label className="field">
          <span>{t("search.placeOften")}</span>
          <select className="lm-input" value={s.place ?? ""} onChange={(e) => set("place", e.target.value || undefined)}>
            <option value="">{t("search.placeNone")}</option>
            {destinations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </label>
      </div>

      {compact && !more && (
        <button type="button" className="lm-btn lm-btn--ghost" style={{ justifySelf: "start" }} onClick={() => setMore(true)}>
          + Travel time and must-haves
        </button>
      )}

      {more && (
        <>
          {s.place && (
            <div className="grid-2" style={{ gap: 12 }}>
              <label className="field">
                <span>{t("search.preferred")}</span>
                <input className="lm-input" type="number" min={5} value={s.preferred} onChange={(e) => set("preferred", Number(e.target.value))} />
              </label>
              <label className="field">
                <span>{t("search.limit")}</span>
                <input className="lm-input" type="number" min={10} value={s.limit} onChange={(e) => set("limit", Number(e.target.value))} />
              </label>
            </div>
          )}
          <div className="field">
            <span>{t("search.mustHaves")}</span>
            <div className="pills">
              {MUST_HAVES.map((m) => (
                <button key={m} type="button" className="pill" aria-pressed={s.must.includes(m)} onClick={() => toggleMust(m)}>
                  {m}
                </button>
              ))}
            </div>
          </div>
          <p className="micro muted">
            Your place is used only to estimate travel time, with your consent. Nothing about religion, caste, ethnicity or gender is asked or scored.
          </p>
        </>
      )}

      <button className="lm-btn lm-btn--primary lm-btn--block" type="submit">
        {initial ? t("search.update") : t("home.findFlats")}
      </button>
    </form>
  );
}
