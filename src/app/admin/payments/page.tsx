import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getBooking, getPayments, getUnit } from "@/lib/data";
import { npr } from "@/lib/format";
import { PaymentsTable, type PaymentRow } from "./PaymentsTable";

export const metadata: Metadata = { title: "Payments" };

// Owner journey: see what is paid, what is due and how each was paid.
export default async function AdminPaymentsPage() {
  const t = await getTranslations();
  const rows: PaymentRow[] = getPayments().map((p) => {
    const b = getBooking(p.bookingId)!;
    return { ...p, ref: b.ref, guestName: b.guestName, unitName: getUnit(b.unitId)!.name, checkIn: b.checkIn, bookingStatus: b.status };
  });
  const sum = (s: string) => rows.filter((r) => r.status === s).reduce((n, r) => n + r.amount, 0);

  return (
    <div className="stack-lg">
      <div className="page-head" style={{ marginBottom: 0 }}>
        <div>
          <h1>{t("admin.payments")}</h1>
          <p>eSewa payments are confirmed by the server. Cash and bank payments are recorded by staff with their name and the time.</p>
        </div>
      </div>
      <div className="kpis" style={{ marginBottom: 0 }}>
        <div className="lm-card kpi"><b>{npr(sum("paid"))}</b><span>{t("status.paid")}</span></div>
        <div className="lm-card kpi"><b>{npr(sum("unpaid"))}</b><span>{t("status.unpaid")} (pay on arrival)</span></div>
        <div className="lm-card kpi"><b>{npr(sum("refunded"))}</b><span>{t("status.refunded")}</span></div>
      </div>
      <PaymentsTable rows={rows} />
    </div>
  );
}
