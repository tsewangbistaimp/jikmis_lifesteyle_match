// Read helpers over the sample data. Pages only call these functions, never the arrays directly,
// so this is the one file to change when the Supabase queries are written.

import {
  blockedDates,
  bookings,
  DEMO_TODAY,
  payments,
  places,
  prices,
  problems,
  properties,
  tasks,
  unitFeatures,
  units,
} from "./mock-data";
import type { Booking, Place, PlaceType, StayType, Unit } from "./types";

export function getUnits(): Unit[] {
  return units;
}

export function getUnit(id: string): Unit | undefined {
  return units.find((u) => u.id === id);
}

export function getProperty(id = "prop-jikmis-boudha") {
  return properties.find((p) => p.id === id)!;
}

export function getPrice(unitId: string, stayType: StayType) {
  return prices.find((p) => p.unitId === unitId && p.stayType === stayType);
}

export function getFeatures(unitId: string) {
  return unitFeatures.filter((f) => f.unitId === unitId);
}

export function getPlaces(): Place[] {
  return places;
}

const PLACE_LABELS: Record<PlaceType, string> = {
  bus_stop: "Bus stop",
  gym: "Gym",
  market: "Market",
  hospital: "Clinic",
  school: "School",
  landmark: "Stupa",
};

export const placeLabel = (type: PlaceType) => PLACE_LABELS[type];

/** Map pins for the building and the places that count in the score. */
export function mapPoints(flatLabel = "Jikmis flats") {
  return [
    { ...getProperty().location, label: flatLabel },
    ...places.map((p) => ({ ...p.location, label: PLACE_LABELS[p.type], kind: "place" as const })),
  ];
}

export function nearestPlace(type: PlaceType): Place | undefined {
  return places
    .filter((p) => p.type === type)
    .sort((a, b) => a.distanceM - b.distanceM)[0];
}

export function getBooking(id: string) {
  return bookings.find((b) => b.id === id || b.ref === id);
}

export function getBookings() {
  return [...bookings].sort((a, b) => a.checkIn.localeCompare(b.checkIn));
}

export function getBookingsForGuest(guestId: string) {
  return getBookings().filter((b) => b.guestId === guestId);
}

export function getPaymentForBooking(bookingId: string) {
  return payments.find((p) => p.bookingId === bookingId);
}

export function getPayments() {
  return payments;
}

export function getTasks() {
  return tasks;
}

export function getProblems() {
  return problems;
}

export function getBlockedDates(unitId?: string) {
  return unitId ? blockedDates.filter((b) => b.unitId === unitId) : blockedDates;
}

export function today() {
  return DEMO_TODAY;
}

// ---- Dates ---------------------------------------------------------------

const DAY = 24 * 60 * 60 * 1000;

export function addDays(iso: string, days: number) {
  const d = new Date(iso + "T00:00:00Z");
  return new Date(d.getTime() + days * DAY).toISOString().slice(0, 10);
}

export function addMonths(iso: string, months: number) {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCMonth(d.getUTCMonth() + months);
  return d.toISOString().slice(0, 10);
}

export function nightsBetween(from: string, to: string) {
  return Math.max(0, Math.round((Date.parse(to) - Date.parse(from)) / DAY));
}

/** Two stays overlap when one starts before the other ends. Check-out day is free for the next guest. */
function overlaps(aFrom: string, aTo: string, bFrom: string, bTo: string) {
  return aFrom < bTo && bFrom < aTo;
}

/**
 * Availability rule from the project document (section 11):
 * a unit is free when it has no held, confirmed or checked-in booking and no blocked date on those days.
 * In the real app a Postgres exclusion constraint enforces this too.
 */
export function isAvailable(unitId: string, from: string, to: string) {
  const busy = bookings.some(
    (b) =>
      b.unitId === unitId &&
      ["held", "confirmed", "checked_in"].includes(b.status) &&
      overlaps(from, to, b.checkIn, b.checkOut),
  );
  const blocked = blockedDates.some(
    (d) => d.unitId === unitId && overlaps(from, to, d.from, d.to),
  );
  return !busy && !blocked;
}

/** What a unit is doing on one day, for the owner's calendar. */
export function dayStatus(unitId: string, day: string): { kind: "free" | "booked" | "blocked"; booking?: Booking; reason?: string } {
  const next = addDays(day, 1);
  const booking = bookings.find(
    (b) => b.unitId === unitId && b.status !== "cancelled" && overlaps(day, next, b.checkIn, b.checkOut),
  );
  if (booking) return { kind: "booked", booking };
  const block = blockedDates.find((d) => d.unitId === unitId && overlaps(day, next, d.from, d.to));
  if (block) return { kind: "blocked", reason: block.reason };
  return { kind: "free" };
}

/** Price of a stay. Nightly = price x nights. Monthly = first month (+ deposit) due at booking. */
export function quote(unitId: string, stayType: StayType, from: string, to: string) {
  const price = getPrice(unitId, stayType);
  if (!price) return null;
  if (stayType === "nightly") {
    const nights = nightsBetween(from, to);
    return { lines: [{ label: `NPR ${price.amount.toLocaleString("en-IN")} x ${nights} nights`, amount: price.amount * nights }], dueNow: price.amount * nights, nights };
  }
  const months = Math.max(1, Math.round(nightsBetween(from, to) / 30));
  const deposit = price.deposit ?? 0;
  return {
    lines: [
      { label: "First month's rent", amount: price.amount },
      { label: "Deposit (returned at move-out)", amount: deposit },
    ],
    dueNow: price.amount + deposit,
    months,
    monthly: price.amount,
  };
}
