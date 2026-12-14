import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { StatusBadge } from "@/components/StatusBadge";
import { getBooking, getPaymentForBooking, getProperty, getUnit, nightsBetween } from "@/lib/data";
import { formatDate, formatDateRange, npr } from "@/lib/format";
import { PrintButton } from "./PrintButton";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const b = getBooking((await params).id);
  return { title: b ? `Booking ${b.ref}` : "Booking" };
}

const METHOD = { esewa: "eSewa", cash: "Cash", bank: "Bank transfer" } as const;

/** Booking details and receipt (sent by email after check-out). */
export default async function BookingDetailPage({ params }: Props) {
  const b = getBooking((await params).id);
  if (!b) notFound();
  const t = await getTranslations();
  const unit = getUnit(b.unitId)!;
  const property = getProperty(unit.propertyId);
  const pay = getPaymentForBooking(b.id);
  const length = b.stayType === "nightly" ? `${nightsBetween(b.checkIn, b.checkOut)} nights` : `${Math.round(nightsBetween(b.checkIn, b.checkOut) / 30)} months`;

  return (
    <div className="container page" style={{ maxWidth: 720 }}>
      <Link href="/bookings" className="lm-btn lm-btn--ghost" style={{ marginBottom: 12 }}>← {t("myBookings.title")}</Link>
      <article className="lm-card card stack">
        <div className="row-between">
          <div>
            <p className="lm-kicker" style={{ margin: 0 }}>{b.status === "completed" ? t("myBookings.receipt") : t("myBookings.details")}</p>
            <h1>{b.ref}</h1>
          </div>
          <div className="row" style={{ gap: 6 }}>
            <StatusBadge status={b.status} />
            {pay && <StatusBadge status={pay.status} />}
          </div>
        </div>
        <div>
          <div className="kv"><span>Guest</span><span>{b.guestName}</span></div>
          <div className="kv"><span>{t("common.flat")}</span><span>{unit.name}, {unit.tagline}</span></div>
          <div className="kv"><span>Address</span><span>{property.name}, {property.address}</span></div>
          <div className="kv"><span>Dates</span><span>{formatDateRange(b.checkIn, b.checkOut)} ({length})</span></div>
          <div className="kv"><span>{t("common.guests")}</span><span>{b.guests}</span></div>
          <div className="kv"><span>Payment</span><span>{pay?.method ? METHOD[pay.method] : "Pay on arrival"}{pay?.esewaRef ? ` · ref ${pay.esewaRef}` : ""}{pay?.paidAt ? ` · ${formatDate(pay.paidAt)}` : ""}</span></div>
          <div className="kv total"><span>{t("common.total")}</span><span>{npr(b.total)}</span></div>
        </div>
        <p className="micro muted">Check-in from 14:00, check-out by 11:00. Questions: call or SMS Jikmis on {"+977 1-4XXXXXX"}.</p>
        <div className="row"><PrintButton /></div>
      </article>
    </div>
  );
}
