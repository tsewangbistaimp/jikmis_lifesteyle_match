import { getBookings, getPaymentForBooking, getTasks, getUnit, today } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { StaffToday, type Arrival, type Departure } from "./StaffToday";

// Staff journey: today's check-ins, check-outs and open tasks at this property only.
export default function StaffTodayPage() {
  const day = today();
  const bookings = getBookings().filter((b) => b.status !== "cancelled");

  const arrivals: Arrival[] = bookings
    .filter((b) => b.checkIn === day)
    .map((b) => ({ booking: b, unitName: getUnit(b.unitId)!.name, payment: getPaymentForBooking(b.id) }));
  const departures: Departure[] = bookings
    .filter((b) => b.checkOut === day)
    .map((b) => ({ booking: b, unitName: getUnit(b.unitId)!.name }));
  const openTasks = getTasks().filter((t) => t.status === "open" && t.due.startsWith(day) && (t.type === "cleaning" || t.type === "repair"));

  return <StaffToday dateLabel={formatDate(day)} arrivals={arrivals} departures={departures} openTasks={openTasks} />;
}
