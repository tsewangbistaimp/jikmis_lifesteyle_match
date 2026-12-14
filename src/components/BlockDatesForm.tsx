"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { addDays, getUnits, isAvailable, today } from "@/lib/data";
import { formatDateRange } from "@/lib/format";

/** Block dates for repairs or family use. Refuses dates that already have a booking. */
export function BlockDatesForm({ unitId }: { unitId?: string }) {
  const t = useTranslations("admin");
  const [unit, setUnit] = useState(unitId ?? getUnits()[0].id);
  const [from, setFrom] = useState(addDays(today(), 30));
  const [to, setTo] = useState(addDays(today(), 32));
  const [reason, setReason] = useState("Repairs");
  const [saved, setSaved] = useState<string | null>(null);
  const free = isAvailable(unit, from, to);

  return (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        setSaved(`${getUnits().find((u) => u.id === unit)!.name} blocked ${formatDateRange(from, to)} (${reason}).`);
      }}
    >
      <h3>{t("blockDates")}</h3>
      <div className="grid-2" style={{ gap: 12 }}>
        {!unitId && (
          <label className="field"><span>Flat</span>
            <select className="lm-input" value={unit} onChange={(e) => setUnit(e.target.value)}>
              {getUnits().map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
            </select>
          </label>
        )}
        <label className="field"><span>Reason</span>
          <select className="lm-input" value={reason} onChange={(e) => setReason(e.target.value)}>
            <option>Repairs</option><option>Family use</option><option>Other</option>
          </select>
        </label>
        <label className="field"><span>From</span><input className="lm-input" type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
        <label className="field"><span>To</span><input className="lm-input" type="date" value={to} min={from} onChange={(e) => setTo(e.target.value)} /></label>
      </div>
      {!free && <p className="notice notice--warn">These dates overlap a booking or another block. Move or cancel that first.</p>}
      <button className="lm-btn lm-btn--primary" disabled={!free} style={{ justifySelf: "start" }}>{t("blockDates")}</button>
      {saved && <p className="notice notice--good">{saved} (demo, not saved)</p>}
    </form>
  );
}
