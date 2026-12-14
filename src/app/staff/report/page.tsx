"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { getUnits } from "@/lib/data";

// Staff journey: report a problem with a photo. The owner is alerted, and the flat can be blocked.
export default function ReportProblemPage() {
  const t = useTranslations("staff");
  const [sent, setSent] = useState<{ flat: string; blocked: boolean } | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);

  if (sent) {
    return (
      <div className="lm-card card stack" style={{ textAlign: "center" }}>
        <div className="tick" aria-hidden="true">✓</div>
        <h2>Report sent</h2>
        <p className="muted">
          The owner got an SMS. A repair task was added for {sent.flat}.
          {sent.blocked ? ` ${sent.flat} is blocked for new bookings until it is fixed.` : ""}
        </p>
        <button className="lm-btn lm-btn--secondary" onClick={() => { setSent(null); setPhoto(null); }}>Report another problem</button>
      </div>
    );
  }

  return (
    <form
      className="stack-lg"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setSent({ flat: String(data.get("flat")), blocked: data.get("block") === "on" });
      }}
    >
      <div>
        <h1>{t("reportTitle")}</h1>
        <p className="muted">For example: no hot water in Flat 2.</p>
      </div>
      <div className="stack">
        <label className="field">
          <span>Flat</span>
          <select name="flat" className="lm-input" required>
            {getUnits().map((u) => <option key={u.id}>{u.name}</option>)}
            <option>Shared area</option>
          </select>
        </label>
        <label className="field">
          <span>What is wrong?</span>
          <textarea name="detail" className="lm-input" placeholder="Describe the problem" required />
        </label>
        <label className="field">
          <span>{t("addPhoto")}</span>
          <input
            className="lm-input"
            type="file"
            accept="image/*"
            capture="environment"
            onChange={(e) => {
              const file = e.target.files?.[0];
              setPhoto(file ? URL.createObjectURL(file) : null);
            }}
          />
        </label>
        {photo && <img src={photo} alt="Problem photo preview" style={{ width: "100%", borderRadius: 12 }} />}
        <label className="check"><input type="checkbox" name="block" /> {t("blockFlat")}</label>
      </div>
      <button className="lm-btn lm-btn--primary lm-btn--block" type="submit">{t("sendReport")}</button>
    </form>
  );
}
