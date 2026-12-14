"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { formatDate, formatTime, npr } from "@/lib/format";
import type { Booking, Payment, Task } from "@/lib/types";

export type Arrival = { booking: Booking; unitName: string; payment?: Payment };
export type Departure = { booking: Booking; unitName: string };

export function StaffToday({ dateLabel, arrivals, departures, openTasks }: { dateLabel: string; arrivals: Arrival[]; departures: Departure[]; openTasks: Task[] }) {
  const t = useTranslations();
  // Local state stands in for the database until Supabase is connected.
  const [checkedIn, setCheckedIn] = useState<Record<string, string>>({}); // bookingId -> how they paid
  const [paying, setPaying] = useState<string | null>(null);
  const [checkedOut, setCheckedOut] = useState<Record<string, boolean>>(
    Object.fromEntries(departures.filter((d) => d.booking.status === "completed").map((d) => [d.booking.id, true])),
  );
  const [done, setDone] = useState<Record<string, boolean>>({});

  const arrivalsLeft = arrivals.filter((a) => !checkedIn[a.booking.id] && a.booking.status === "confirmed").length;
  const departuresLeft = departures.filter((d) => !checkedOut[d.booking.id] && d.booking.status === "checked_in").length;
  const tasksLeft = openTasks.filter((x) => !done[x.id]).length;

  function checkIn(a: Arrival, method?: "cash" | "bank") {
    setCheckedIn({ ...checkedIn, [a.booking.id]: method ? `Paid ${npr(a.booking.total)} by ${method === "cash" ? "cash" : "bank transfer"}, recorded by you` : "Already paid" });
    setPaying(null);
  }

  return (
    <div className="stack-lg">
      <div>
        <h1>{t("staff.today")}</h1>
        <p className="muted">{dateLabel} · Jikmis Apartment, Boudha</p>
      </div>

      <div className="count-tiles" style={{ marginBottom: 0 }}>
        <div><b>{arrivalsLeft}</b><span>{t("staff.checkIns")}</span></div>
        <div><b>{departuresLeft}</b><span>{t("staff.checkOuts")}</span></div>
        <div><b>{tasksLeft}</b><span>{t("staff.openTasks")}</span></div>
      </div>

      <section className="stack">
        <h2>{t("staff.checkIns")}</h2>
        {arrivals.length === 0 && <div className="empty">No arrivals today.</div>}
        {arrivals.map((a) => {
          const unpaid = a.payment?.status === "unpaid";
          const done = checkedIn[a.booking.id] || a.booking.status === "checked_in";
          return (
            <article key={a.booking.id} className={`lm-card task-card${done ? " is-done" : ""}`}>
              <div className="row-between">
                <h3>{a.unitName} · {a.booking.guestName}</h3>
                {a.payment && <StatusBadge status={checkedIn[a.booking.id] && unpaid ? "paid" : a.payment.status} />}
              </div>
              <p className="small muted">
                {a.booking.guests} guests · until {formatDate(a.booking.checkOut, false)} · {a.booking.ref} · {a.booking.guestPhone}
              </p>
              {unpaid && !done && <p className="small"><b>Pay on arrival: {npr(a.booking.total)}</b>. Check ID, then take payment.</p>}
              {done ? (
                <p className="notice notice--good">{t("staff.guestArrived")}. {checkedIn[a.booking.id]}</p>
              ) : paying === a.booking.id ? (
                <div className="stack" style={{ gap: 8 }}>
                  <b className="small">{t("staff.recordPayment")}: {npr(a.booking.total)}</b>
                  <div className="big-actions">
                    <button className="lm-btn lm-btn--primary" onClick={() => checkIn(a, "cash")}>{t("staff.cash")}</button>
                    <button className="lm-btn lm-btn--primary" onClick={() => checkIn(a, "bank")}>{t("staff.bank")}</button>
                  </div>
                  <button className="lm-btn lm-btn--ghost" onClick={() => setPaying(null)}>{t("common.back")}</button>
                </div>
              ) : (
                <button className="lm-btn lm-btn--primary lm-btn--block" onClick={() => (unpaid ? setPaying(a.booking.id) : checkIn(a))}>
                  {t("staff.checkIn")}
                </button>
              )}
            </article>
          );
        })}
      </section>

      <section className="stack">
        <h2>{t("staff.checkOuts")}</h2>
        {departures.length === 0 && <div className="empty">No departures today.</div>}
        {departures.map((d) => {
          const isOut = checkedOut[d.booking.id] || d.booking.status === "completed";
          return (
            <article key={d.booking.id} className={`lm-card task-card${isOut ? " is-done" : ""}`}>
              <h3>{d.unitName} · {d.booking.guestName}</h3>
              <p className="small muted">Leaves by 11:00 · {d.booking.ref}</p>
              {isOut ? (
                <p className="notice notice--good">Checked out. A cleaning task for {d.unitName} was added.</p>
              ) : (
                <button className="lm-btn lm-btn--secondary lm-btn--block" onClick={() => setCheckedOut({ ...checkedOut, [d.booking.id]: true })}>
                  {t("staff.checkOut")}
                </button>
              )}
            </article>
          );
        })}
      </section>

      <section className="stack">
        <h2>{t("staff.openTasks")}</h2>
        {openTasks.map((task) => (
          <article key={task.id} className={`lm-card task-card${done[task.id] ? " is-done" : ""}`}>
            <div className="row-between">
              <h3>{task.title}</h3>
              <span className="small muted">by {formatTime(task.due)}</span>
            </div>
            <p className="small muted">{task.detail}</p>
            <button className="lm-btn lm-btn--secondary lm-btn--block" onClick={() => setDone({ ...done, [task.id]: !done[task.id] })}>
              {done[task.id] ? "Undo" : t("staff.markDone")}
            </button>
          </article>
        ))}
      </section>
    </div>
  );
}
