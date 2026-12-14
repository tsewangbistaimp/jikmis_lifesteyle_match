"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

/** Nightly and monthly prices. Every change goes to the audit log in the real app. */
export function PriceEditor({ nightly, monthly, deposit }: { nightly: number; monthly: number; deposit: number }) {
  const t = useTranslations("admin");
  const [saved, setSaved] = useState(false);
  return (
    <form className="stack" onSubmit={(e) => { e.preventDefault(); setSaved(true); }} onChange={() => setSaved(false)}>
      <h3>{t("prices")}</h3>
      <label className="field"><span>Nightly (NPR)</span><input className="lm-input" type="number" min={0} step={100} defaultValue={nightly} /></label>
      <div className="grid-2" style={{ gap: 12 }}>
        <label className="field"><span>Monthly (NPR)</span><input className="lm-input" type="number" min={0} step={500} defaultValue={monthly} /></label>
        <label className="field"><span>Deposit (NPR)</span><input className="lm-input" type="number" min={0} step={500} defaultValue={deposit} /></label>
      </div>
      <p className="micro muted">Sample prices. New prices apply to new bookings only.</p>
      <button className="lm-btn lm-btn--primary" style={{ justifySelf: "start" }}>{t("saveChanges")}</button>
      {saved && <p className="notice notice--good">Prices saved (demo, not stored).</p>}
    </form>
  );
}
