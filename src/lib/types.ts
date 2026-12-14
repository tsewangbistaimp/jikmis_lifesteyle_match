// Types that mirror the version 1 database tables (project document, section 10).
// When Supabase is added, these become the row types of those tables.

export type StayType = "nightly" | "monthly";
export type DataStatus = "verified" | "estimated" | "unknown";
export type Role = "guest" | "owner" | "staff" | "admin";

export interface Organization {
  id: string;
  name: string;
  type: "company" | "landlord";
  phone: string;
}

export interface Area {
  id: string;
  name: string;
  city: string;
}

export interface Property {
  id: string;
  orgId: string;
  areaId: string;
  name: string;
  address: string;
  location: { lat: number; lng: number };
  houseRules: string[];
}

export interface Unit {
  id: string;
  propertyId: string;
  name: string;
  tagline: string;
  maxGuests: number;
  sizeSqFt: number;
  floor: string;
  stayTypes: StayType[];
  /** Index into the placeholder photo palette until real photos are uploaded. */
  photoHue: number;
}

export interface UnitFeature {
  unitId: string;
  feature: string;
  value: string;
  dataStatus: DataStatus;
  source: string;
}

export interface Price {
  unitId: string;
  stayType: StayType;
  amount: number;
  /** Deposit for monthly stays (open question 1 in the project document). */
  deposit?: number;
}

export type BookingStatus = "held" | "confirmed" | "checked_in" | "completed" | "cancelled";
export type BookingChannel = "web" | "phone" | "whatsapp" | "walk_in";

export interface Booking {
  id: string;
  ref: string;
  unitId: string;
  guestId: string;
  guestName: string;
  guestPhone: string;
  checkIn: string; // ISO date, e.g. "2026-12-20"
  checkOut: string; // ISO date, the day the guest leaves
  stayType: StayType;
  guests: number;
  status: BookingStatus;
  channel: BookingChannel;
  total: number;
  /** Match score the guest saw when booking, if they booked through search. */
  matchScore?: number;
}

export interface BlockedDate {
  unitId: string;
  from: string;
  to: string;
  reason: string;
}

export type PaymentMethod = "esewa" | "cash" | "bank";
export type PaymentStatus = "paid" | "unpaid" | "refunded";

export interface Payment {
  id: string;
  bookingId: string;
  method: PaymentMethod | null; // null until a pay-on-arrival booking is paid
  amount: number;
  status: PaymentStatus;
  esewaRef?: string;
  recordedBy?: string;
  paidAt?: string;
}

export type TaskType = "cleaning" | "repair" | "check_in" | "check_out";
export type TaskStatus = "open" | "done";

export interface Task {
  id: string;
  unitId: string;
  type: TaskType;
  title: string;
  detail: string;
  status: TaskStatus;
  assignedTo: string;
  due: string; // ISO date-time
  bookingId?: string;
}

export interface Problem {
  id: string;
  unitId: string;
  title: string;
  detail: string;
  reportedBy: string;
  reportedAt: string;
  status: "open" | "fixed";
  flatBlocked: boolean;
}

export type PlaceType = "bus_stop" | "gym" | "market" | "hospital" | "school" | "landmark";

export interface Place {
  id: string;
  areaId: string;
  type: PlaceType;
  name: string;
  distanceM: number; // walking distance from the Jikmis building
  location: { lat: number; lng: number };
  dataStatus: DataStatus;
}

/** A "place I go often" the guest can pick. Travel time is estimated (driving time x 1.5 for traffic). */
export interface Destination {
  id: string;
  name: string;
  minutes: number;
}

export interface StaffUser {
  id: string;
  name: string;
  phone: string;
  role: Role;
  propertyId: string;
}
