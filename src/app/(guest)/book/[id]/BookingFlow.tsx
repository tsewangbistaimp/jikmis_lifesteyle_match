"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { ScoreRing } from "@/components/ScoreRing";
import { quote } from "@/lib/data";
import { formatDateRange, npr } from "@/lib/format";
import type { Search } from "@/lib/search";
import type { Unit } from "@/lib/types";

type Step = "stay" | "pay" | "esewa" | "done";
type Method = "esewa" | "arrival";

const HOLD_SECONDS = 15 * 60; // dates are held for 15 minutes while the guest pays (section 11)

export function BookingFlow({ unit, search, score }: { unit: Unit; search: Search; score?: number }) {
  const t = useTranslations();
  const [step, setStep] = useState<Step>("stay");
  const [method, setMethod] = useState<Method>("esewa");
  const [guest, setGuest] = useState({ name: "Sonam Lama", phone: "+977 98XXXXXX05", email: "sonam@example.com" });
  const [secondsLeft, setSecondsLeft] = useState(HOLD_SECONDS);
  const q = quote(unit.id, search.stay, search.from, search.to)!;
  // In the real app the reference comes from the bookings table.
  const [ref] = useState(() => `JLM-${10670 + Math.floor(Math.random() * 300)}`);

  // Count down the hold while the guest is on the payment step.
  useEffect(() => {
    if (step !== "pay" && step !== "esewa") return;
    const timer = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, [step]);

  // Simulates eSewa's redirect back. The real backend verifies the signature and the status API first.
  useEffect(() => {
    if (step !== "esewa") return;
    const done = setTimeout(() => setStep("done"), 2200);
    return () => clearTimeout(done);
  }, [step]);

  const steps: [Step, string][] = [["stay", t("booking.stepStay")], ["pay", t("booking.stepPay")], ["done", t("booking.stepDone")]];
  const order = ["stay", "pay", "done"];
  const current = step === "esewa" ? "pay" : step;
  const mmss = `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, "0")}`;

  return (
    <div className="container page" style={{ maxWidth: 980 }}>
      <h1 style={{ marginBottom: 20 }}>{t("booking.title")}</h1>
      <ol className="stepper">
        {steps.map(([key, label]) => (
          <li key={key} data-state={key === current ? "current" : order.indexOf(key) < order.indexOf(current) ? "done" : "todo"}>{label}</li>
        ))}
      </ol>

      <div className="split">
        <div className="lm-card card stack">
          {step === "stay" && (
            <form className="stack" onSubmit={(e) => { e.preventDefault(); setSecondsLeft(HOLD_SECONDS); setStep("pay"); }}>
              <h2>{t("booking.yourDetails")}</h2>
              <p className="notice">Signed in with your phone number (demo). Confirmations go to this phone by SMS from JIKMIS and to your email.</p>
              <label className="field"><span>{t("booking.contactName")}</span>
                <input className="lm-input" value={guest.name} onChange={(e) => setGuest({ ...guest, name: e.target.value })} required />
              </label>
              <div className="grid-2" style={{ gap: 12 }}>
                <label className="field"><span>{t("booking.contactPhone")}</span>
                  <input className="lm-input" type="tel" value={guest.phone} onChange={(e) => setGuest({ ...guest, phone: e.target.value })} required />
                </label>
                <label className="field"><span>{t("booking.contactEmail")}</span>
                  <input className="lm-input" type="email" value={guest.email} onChange={(e) => setGuest({ ...guest, email: e.target.value })} />
                </label>
              </div>
              <label className="check"><input type="checkbox" required /> I agree to the house rules and the cancellation policy.</label>
              <button className="lm-btn lm-btn--primary" type="submit">{t("common.continue")}</button>
            </form>
          )}

          {step === "pay" && (
            <div className="stack">
              <h2>{t("booking.payTitle")}</h2>
              <p className="notice notice--warn">We are holding {unit.name} for you for {mmss}.</p>
              <div className="grid-2" style={{ gap: 12 }}>
                <button type="button" className="choice" aria-pressed={method === "esewa"} onClick={() => setMethod("esewa")}>
                  <b>{t("booking.esewa")}</b>
                  <span>Your booking is confirmed as soon as eSewa confirms the payment.</span>
                </button>
                <button type="button" className="choice" aria-pressed={method === "arrival"} onClick={() => setMethod("arrival")}>
                  <b>{t("booking.payOnArrival")}</b>
                  <span>Pay cash or by bank transfer at check-in. Good if you have no eSewa.</span>
                </button>
              </div>
              <p className="micro muted">Cards, Khalti and ConnectIPS come later.</p>
              <div className="row">
                <button type="button" className="lm-btn lm-btn--secondary" onClick={() => setStep("stay")}>{t("common.back")}</button>
                <button type="button" className="lm-btn lm-btn--primary" disabled={secondsLeft === 0} onClick={() => setStep(method === "esewa" ? "esewa" : "done")}>
                  {method === "esewa" ? `${t("booking.payWithEsewa")} · ${npr(q.dueNow)}` : t("booking.confirm")}
                </button>
              </div>
              {secondsLeft === 0 && <p className="notice notice--warn">The hold ran out and the dates were released. Go back to start again.</p>}
            </div>
          )}

          {step === "esewa" && (
            <div className="stack" style={{ textAlign: "center", padding: "32px 0" }}>
              <div className="tick" aria-hidden="true">⋯</div>
              <h2>Waiting for eSewa</h2>
              <p className="muted">In the real app you are sent to eSewa to pay, then back here. We confirm only after our server checks the payment with eSewa.</p>
            </div>
          )}

          {step === "done" && (
            <div className="stack" style={{ textAlign: "center" }}>
              <div className="tick" aria-hidden="true">✓</div>
              <h2>{t("booking.confirmedTitle")}</h2>
              <p>Reference <b>{ref}</b></p>
              <p className="muted">
                {method === "esewa"
                  ? `Paid ${npr(q.dueNow)} with eSewa.`
                  : `Pay ${npr(q.dueNow)} in cash or by bank transfer when you arrive.`}{" "}
                We sent an SMS to {guest.phone}{guest.email ? ` and an email to ${guest.email}` : ""}, and will remind you 24 hours before {search.stay === "nightly" ? "check-in" : "move-in"}.
              </p>
              <div className="row" style={{ justifyContent: "center" }}>
                <Link className="lm-btn lm-btn--primary" href="/bookings">{t("booking.viewBookings")}</Link>
                <Link className="lm-btn lm-btn--secondary" href="/">{t("nav.home")}</Link>
              </div>
            </div>
          )}
        </div>

        <aside className="lm-card card stack">
          <div className="row-between" style={{ flexWrap: "nowrap" }}>
            <div>
              <h3>{unit.name}</h3>
              <p className="small muted">{unit.tagline}</p>
            </div>
            {score !== undefined && <ScoreRing score={score} size="sm" />}
          </div>
          <div>
            <div className="kv"><span>{t(`common.${search.stay}`)}</span><span>{formatDateRange(search.from, search.to)}</span></div>
            <div className="kv"><span>{t("common.guests")}</span><span>{search.guests}</span></div>
            {q.lines.map((l) => <div className="kv" key={l.label}><span>{l.label}</span><span>{npr(l.amount)}</span></div>)}
            <div className="kv total"><span>{t("booking.dueNow")}</span><span>{npr(q.dueNow)}</span></div>
          </div>
          <p className="micro muted">
            {search.stay === "nightly"
              ? "Free cancellation up to 48 hours before check-in. After that, the first night is charged."
              : "The first month and deposit are paid now. The deposit is kept if you cancel less than 7 days before move-in."}
          </p>
        </aside>
      </div>
    </div>
  );
}
