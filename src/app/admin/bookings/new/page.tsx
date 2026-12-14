"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { addDays, getUnits, isAvailable, quote, today } from "@/lib/data";
import { formatDateRange, npr } from "@/lib/format";
import type { BookingChannel, StayType } from "@/lib/types";

// Owner journey: add phone or walk-in bookings by hand, so all bookings live in one calendar.
export default function NewBookingPage() {
  const t = useTranslations();
  const [unitId, setUnitId] = useState(getUnits()[0].id);
  const [stay, setStay] = useState<StayType>("nightly");
  const [from, setFrom] = useState(addDays(today(), 1));
  const [to, setTo] = useState(addDays(today(), 3));
  const [channel, setChannel] = useState<BookingChannel>("phone");
  const [paid, setPaid] = useState<"unpaid" | "cash" | "bank">("unpaid");
  const [saved, setSaved] = useState(false);

  const free = to > from && isAvailable(unitId, from, to);
  const q = to > from ? quote(unitId, stay, from, to) : null;

  if (saved) {
    return (
      <div className="lm-card card stack" style={{ maxWidth: 560, textAlign: "center" }}>
        <div className="tick" aria-hidden="true">✓</div>
        <h2>Booking added</h2>
        <p className="muted">{getUnits().find((u) => u.id === unitId)!.name} · {formatDateRange(from, to)}. The guest gets an SMS confirmation from JIKMIS.</p>
        <div className="row" style={{ justifyContent: "center" }}>
          <Link className="lm-btn lm-btn--primary" href="/admin/bookings">{t("admin.bookings")}</Link>
          <button className="lm-btn lm-btn--secondary" onClick={() => setSaved(false)}>Add another</button>
        </div>
      </div>
    );
  }

  return (
    <div className="stack-lg" style={{ maxWidth: 760 }}>
      <div>
        <Link href="/admin/bookings" className="lm-btn lm-btn--ghost">← {t("admin.bookings")}</Link>
        <h1>{t("admin.addBooking")}</h1>
      </div>
      <form className="lm-card card stack" onSubmit={(e) => { e.preventDefault(); setSaved(true); }}>
        <div className="grid-2" style={{ gap: 12 }}>
          <label className="field"><span>{t("common.flat")}</span>
            <select className="lm-input" value={unitId} onChange={(e) => setUnitId(e.target.value)}>
              {getUnits().map((u) => <option key={u.id} value={u.id}>{u.name} · {u.tagline}</option>)}
            </select>
          </label>
          <div className="field"><span>Stay type</span>
            <div className="pills">
              {(["nightly", "monthly"] as const).map((s) => (
                <button type="button" key={s} className="pill" aria-pressed={stay === s} onClick={() => setStay(s)}>{t(`common.${s}`)}</button>
              ))}
            </div>
          </div>
          <label className="field"><span>{t("common.checkIn")}</span><input className="lm-input" type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
          <label className="field"><span>{t("common.checkOut")}</span><input className="lm-input" type="date" value={to} min={from} onChange={(e) => setTo(e.target.value)} /></label>
          <label className="field"><span>Guest name</span><input className="lm-input" required /></label>
          <label className="field"><span>Guest phone</span><input className="lm-input" type="tel" placeholder="98XXXXXXXX" required /></label>
          <label className="field"><span>{t("common.guests")}</span>
            <select className="lm-input">{[1, 2, 3, 4].map((n) => <option key={n}>{n}</option>)}</select>
          </label>
          <label className="field"><span>Channel</span>
            <select className="lm-input" value={channel} onChange={(e) => setChannel(e.target.value as BookingChannel)}>
              <option value="phone">Phone</option><option value="whatsapp">WhatsApp</option><option value="walk_in">Walk-in</option>
            </select>
          </label>
          <label className="field"><span>Payment</span>
            <select className="lm-input" value={paid} onChange={(e) => setPaid(e.target.value as typeof paid)}>
              <option value="unpaid">Not paid yet (pay on arrival)</option><option value="cash">Paid in cash</option><option value="bank">Paid by bank transfer</option>
            </select>
          </label>
        </div>
        {free ? (
          <p className="notice notice--good">Free on these dates.{q ? ` Total ${npr(q.dueNow)}${stay === "monthly" ? " now (first month + deposit)" : ""}.` : ""}</p>
        ) : (
          <p className="notice notice--warn">Not free on these dates. Pick other dates or another flat. Double booking is blocked.</p>
        )}
        <button className="lm-btn lm-btn--primary" disabled={!free} style={{ justifySelf: "start" }}>{t("common.save")}</button>
      </form>
    </div>
  );
}
