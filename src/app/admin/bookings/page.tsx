import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getBookings, getPaymentForBooking, getUnit } from "@/lib/data";
import { BookingsTable, type BookingRow } from "./BookingsTable";

export const metadata: Metadata = { title: "Bookings" };

export default async function AdminBookingsPage() {
  const t = await getTranslations("admin");
  const rows: BookingRow[] = getBookings()
    .reverse()
    .map((b) => ({ ...b, unitName: getUnit(b.unitId)!.name, paymentStatus: getPaymentForBooking(b.id)?.status }));

  return (
    <div className="stack-lg">
      <div className="page-head" style={{ marginBottom: 0 }}>
        <div>
          <h1>{t("bookings")}</h1>
          <p>Every booking from every channel. Phone, WhatsApp and walk-in bookings are added by hand.</p>
        </div>
        <Link href="/admin/bookings/new" className="lm-btn lm-btn--primary">+ {t("addBooking")}</Link>
      </div>
      <BookingsTable rows={rows} />
    </div>
  );
}
