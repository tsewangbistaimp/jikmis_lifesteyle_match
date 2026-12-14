"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { formatDateRange, npr } from "@/lib/format";
import type { Booking, BookingStatus, PaymentStatus } from "@/lib/types";

export type BookingRow = Booking & { unitName: string; paymentStatus?: PaymentStatus };

const STATUSES: (BookingStatus | "all")[] = ["all", "confirmed", "checked_in", "completed", "cancelled"];

export function BookingsTable({ rows }: { rows: BookingRow[] }) {
  const t = useTranslations();
  const [status, setStatus] = useState<BookingStatus | "all">("all");
  const [query, setQuery] = useState("");
  const shown = rows.filter(
    (r) => (status === "all" || r.status === status) && `${r.guestName} ${r.ref} ${r.unitName}`.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="lm-card card stack">
      <div className="row-between">
        <div className="pills" role="group" aria-label="Status">
          {STATUSES.map((s) => (
            <button key={s} className="pill" aria-pressed={status === s} onClick={() => setStatus(s)}>
              {s === "all" ? "All" : t(`status.${s}`)}
            </button>
          ))}
        </div>
        <input className="lm-input" style={{ maxWidth: 260 }} placeholder={`${t("common.search")}: name, ref, flat`} value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Ref</th><th>Guest</th><th>{t("common.flat")}</th><th>Dates</th><th>Type</th><th>Channel</th><th>{t("common.status")}</th><th>Payment</th><th className="num">{t("common.total")}</th></tr>
          </thead>
          <tbody>
            {shown.map((b) => (
              <tr key={b.id}>
                <td className="small">{b.ref}</td>
                <td>{b.guestName}<br /><span className="micro muted">{b.guestPhone}</span></td>
                <td>{b.unitName}</td>
                <td style={{ whiteSpace: "nowrap" }}>{formatDateRange(b.checkIn, b.checkOut)}</td>
                <td>{t(`common.${b.stayType}`)}</td>
                <td className="small">{b.channel.replace("_", "-")}</td>
                <td><StatusBadge status={b.status} /></td>
                <td>{b.paymentStatus && <StatusBadge status={b.paymentStatus} />}</td>
                <td className="num">{npr(b.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {shown.length === 0 && <div className="empty">No bookings match.</div>}
      </div>
    </div>
  );
}
