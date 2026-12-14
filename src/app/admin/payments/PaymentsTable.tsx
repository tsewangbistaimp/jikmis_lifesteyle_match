"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { formatDate, npr } from "@/lib/format";
import type { BookingStatus, Payment, PaymentStatus } from "@/lib/types";

export type PaymentRow = Payment & { ref: string; guestName: string; unitName: string; checkIn: string; bookingStatus: BookingStatus };

const METHOD = { esewa: "eSewa", cash: "Cash", bank: "Bank transfer" } as const;

export function PaymentsTable({ rows }: { rows: PaymentRow[] }) {
  const t = useTranslations();
  const [filter, setFilter] = useState<PaymentStatus | "all">("all");
  const [status, setStatus] = useState<Record<string, PaymentStatus>>(Object.fromEntries(rows.map((r) => [r.id, r.status])));
  const shown = rows.filter((r) => filter === "all" || status[r.id] === filter);

  return (
    <div className="lm-card card stack">
      <div className="pills" role="group" aria-label="Status">
        {(["all", "paid", "unpaid", "refunded"] as const).map((s) => (
          <button key={s} className="pill" aria-pressed={filter === s} onClick={() => setFilter(s)}>{s === "all" ? "All" : t(`status.${s}`)}</button>
        ))}
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Booking</th><th>Guest</th><th>{t("common.flat")}</th><th>Method</th><th>Details</th><th>{t("common.status")}</th><th className="num">Amount</th><th>{t("common.actions")}</th></tr>
          </thead>
          <tbody>
            {shown.map((p) => (
              <tr key={p.id}>
                <td className="small">{p.ref}</td>
                <td>{p.guestName}</td>
                <td>{p.unitName}</td>
                <td>{p.method ? METHOD[p.method] : "Pay on arrival"}</td>
                <td className="small muted">
                  {p.esewaRef && `eSewa ref ${p.esewaRef}`}
                  {p.recordedBy && `Recorded by ${p.recordedBy}`}
                  {p.paidAt ? ` · ${formatDate(p.paidAt, false)}` : `Due ${formatDate(p.checkIn, false)}`}
                </td>
                <td><StatusBadge status={status[p.id]} /></td>
                <td className="num">{npr(p.amount)}</td>
                <td>
                  {status[p.id] === "paid" && p.method === "esewa" && p.bookingStatus === "cancelled" && (
                    <button className="lm-btn lm-btn--secondary lm-btn--sm" onClick={() => setStatus({ ...status, [p.id]: "refunded" })}>{t("admin.markRefunded")}</button>
                  )}
                  {status[p.id] === "unpaid" && (
                    <button className="lm-btn lm-btn--secondary lm-btn--sm" onClick={() => setStatus({ ...status, [p.id]: "paid" })}>{t("staff.recordPayment")}</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="micro muted">eSewa refunds are made in the eSewa merchant panel first, then marked refunded here.</p>
    </div>
  );
}
