import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { FlatPhoto } from "@/components/FlatPhoto";
import { StatusBadge } from "@/components/StatusBadge";
import { getBookingsForGuest, getPaymentForBooking, getUnit, nightsBetween, today } from "@/lib/data";
import { formatDateRange, npr } from "@/lib/format";
import { DEMO_GUEST_ID } from "@/lib/mock-data";
import type { Booking } from "@/lib/types";
import { CancelBooking } from "./CancelBooking";
import { MatchSurvey } from "./MatchSurvey";

export const metadata: Metadata = { title: "My bookings" };

function cancelRule(b: Booking) {
  const hoursToGo = nightsBetween(today(), b.checkIn) * 24;
  if (b.stayType === "nightly") {
    return hoursToGo > 48
      ? "Cancelling now is free. eSewa payments are refunded by Jikmis."
      : "Check-in is less than 48 hours away, so the first night is charged.";
  }
  return hoursToGo >= 7 * 24 ? "Cancelling now is free." : "Move-in is less than 7 days away, so the deposit is kept.";
}

export default async function MyBookingsPage() {
  const t = await getTranslations();
  const all = getBookingsForGuest(DEMO_GUEST_ID);
  const upcoming = all.filter((b) => ["held", "confirmed", "checked_in"].includes(b.status));
  const past = all.filter((b) => !upcoming.includes(b)).reverse();

  const card = (b: Booking, isPast: boolean) => {
    const unit = getUnit(b.unitId)!;
    const pay = getPaymentForBooking(b.id);
    return (
      <article key={b.id} className="lm-card card" style={{ display: "grid", gridTemplateColumns: "120px minmax(0,1fr)", gap: 20 }}>
        <div style={{ alignSelf: "start", aspectRatio: "4 / 3" }}><FlatPhoto hue={unit.photoHue} label={unit.name} /></div>
        <div className="stack" style={{ gap: 10 }}>
          <div className="row-between">
            <h3>{unit.name} · {unit.tagline}</h3>
            <div className="row" style={{ gap: 6 }}>
              <StatusBadge status={b.status} />
              {pay && <StatusBadge status={pay.status} />}
            </div>
          </div>
          <p className="small muted">
            {b.ref} · {t(`common.${b.stayType}`)} · {formatDateRange(b.checkIn, b.checkOut)} · {b.guests} {b.guests === 1 ? "guest" : t("common.guests").toLowerCase()} · {npr(b.total)}
            {pay?.status === "unpaid" && " · pay on arrival"}
          </p>
          <div className="row">
            <Link className="lm-btn lm-btn--secondary lm-btn--sm" href={`/bookings/${b.id}`}>{isPast ? t("myBookings.receipt") : t("myBookings.details")}</Link>
            {!isPast && b.status === "confirmed" && <CancelBooking rule={cancelRule(b)} />}
          </div>
          {isPast && b.status === "completed" && <MatchSurvey score={b.matchScore} />}
        </div>
      </article>
    );
  };

  return (
    <div className="container page" style={{ maxWidth: 900 }}>
      <div className="page-head"><div><h1>{t("myBookings.title")}</h1><p>Signed in as Sonam Lama (demo guest).</p></div></div>
      <div className="stack-lg">
        <section className="stack">
          <h2>{t("myBookings.upcoming")}</h2>
          {upcoming.length ? upcoming.map((b) => card(b, false)) : <div className="empty">No upcoming stays.</div>}
        </section>
        <section className="stack">
          <h2>{t("myBookings.past")}</h2>
          {past.length ? past.map((b) => card(b, true)) : <div className="empty">No past stays yet.</div>}
        </section>
      </div>
    </div>
  );
}
