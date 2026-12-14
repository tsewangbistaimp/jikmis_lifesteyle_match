// Sample data for the version 1 UI. Nothing here is real yet.
// Prices are placeholders (open question 1 in the project document): NPR 1,500 to 4,000 a night.
// Each export matches one database table, so swapping to Supabase later means
// replacing these arrays with queries in src/lib/data.ts and nothing else.

import type {
  Area,
  BlockedDate,
  Booking,
  Destination,
  Organization,
  Payment,
  Place,
  Price,
  Problem,
  Property,
  StaffUser,
  Task,
  Unit,
  UnitFeature,
} from "./types";

/** The demo runs as if today were this date, so the sample bookings always line up. */
export const DEMO_TODAY = "2026-12-14";

/** The signed-in guest in the demo. */
export const DEMO_GUEST_ID = "guest-sonam";

export const organizations: Organization[] = [
  { id: "org-jikmis", name: "Jikmis", type: "company", phone: "+977 1-4XXXXXX" },
];

export const areas: Area[] = [{ id: "area-boudha", name: "Boudha", city: "Kathmandu" }];

export const properties: Property[] = [
  {
    id: "prop-jikmis-boudha",
    orgId: "org-jikmis",
    areaId: "area-boudha",
    name: "Jikmis Apartment",
    address: "Boudha, Kathmandu (sample address)",
    location: { lat: 27.7228, lng: 85.3598 },
    houseRules: [
      "Check-in from 14:00, check-out by 11:00",
      "No smoking inside the flats",
      "Quiet hours 22:00 to 06:00",
      "Valid ID needed at check-in",
      "Visitors leave by 21:00",
    ],
  },
];

export const units: Unit[] = [
  {
    id: "flat-1",
    propertyId: "prop-jikmis-boudha",
    name: "Flat 1",
    tagline: "Garden studio",
    maxGuests: 2,
    sizeSqFt: 320,
    floor: "Ground floor",
    stayTypes: ["nightly", "monthly"],
    photoHue: 0,
  },
  {
    id: "flat-2",
    propertyId: "prop-jikmis-boudha",
    name: "Flat 2",
    tagline: "One-bedroom with work desk",
    maxGuests: 2,
    sizeSqFt: 450,
    floor: "1st floor",
    stayTypes: ["nightly", "monthly"],
    photoHue: 1,
  },
  {
    id: "flat-3",
    propertyId: "prop-jikmis-boudha",
    name: "Flat 3",
    tagline: "Two-bedroom family flat",
    maxGuests: 4,
    sizeSqFt: 720,
    floor: "2nd floor",
    stayTypes: ["nightly", "monthly"],
    photoHue: 2,
  },
  {
    id: "flat-4",
    propertyId: "prop-jikmis-boudha",
    name: "Flat 4",
    tagline: "Rooftop flat with stupa view",
    maxGuests: 3,
    sizeSqFt: 520,
    floor: "Top floor",
    stayTypes: ["nightly", "monthly"],
    photoHue: 3,
  },
];

export const prices: Price[] = [
  { unitId: "flat-1", stayType: "nightly", amount: 1500 },
  { unitId: "flat-1", stayType: "monthly", amount: 22000, deposit: 10000 },
  { unitId: "flat-2", stayType: "nightly", amount: 2200 },
  { unitId: "flat-2", stayType: "monthly", amount: 25000, deposit: 10000 },
  { unitId: "flat-3", stayType: "nightly", amount: 3000 },
  { unitId: "flat-3", stayType: "monthly", amount: 30000, deposit: 15000 },
  { unitId: "flat-4", stayType: "nightly", amount: 4000 },
  { unitId: "flat-4", stayType: "monthly", amount: 35000, deposit: 15000 },
];

const commonFeatures = (unitId: string): UnitFeature[] => [
  { unitId, feature: "Wi-Fi", value: "100 Mbps fibre", dataStatus: "verified", source: "Checked by Jikmis" },
  { unitId, feature: "Hot water", value: "Solar + electric backup", dataStatus: "verified", source: "Checked by Jikmis" },
  { unitId, feature: "Water supply", value: "24 h tank", dataStatus: "verified", source: "Checked by Jikmis" },
  { unitId, feature: "Power backup", value: "Inverter for lights and Wi-Fi", dataStatus: "verified", source: "Checked by Jikmis" },
];

export const unitFeatures: UnitFeature[] = [
  ...commonFeatures("flat-1"),
  { unitId: "flat-1", feature: "Kitchen", value: "Kitchenette", dataStatus: "verified", source: "Checked by Jikmis" },
  { unitId: "flat-1", feature: "Parking", value: "Bike only", dataStatus: "verified", source: "Checked by Jikmis" },
  ...commonFeatures("flat-2"),
  { unitId: "flat-2", feature: "Kitchen", value: "Full kitchen", dataStatus: "verified", source: "Checked by Jikmis" },
  { unitId: "flat-2", feature: "Parking", value: "Bike only", dataStatus: "verified", source: "Checked by Jikmis" },
  ...commonFeatures("flat-3"),
  { unitId: "flat-3", feature: "Kitchen", value: "Full kitchen", dataStatus: "verified", source: "Checked by Jikmis" },
  { unitId: "flat-3", feature: "Parking", value: "1 car space", dataStatus: "verified", source: "Checked by Jikmis" },
  { unitId: "flat-3", feature: "Washing machine", value: "Unknown", dataStatus: "unknown", source: "Not confirmed" },
  ...commonFeatures("flat-4"),
  { unitId: "flat-4", feature: "Kitchen", value: "Full kitchen", dataStatus: "verified", source: "Checked by Jikmis" },
  { unitId: "flat-4", feature: "Parking", value: "Unknown", dataStatus: "unknown", source: "Not confirmed" },
  { unitId: "flat-4", feature: "Stupa view", value: "From the roof terrace", dataStatus: "verified", source: "Checked by Jikmis" },
];

// Places near the building, imported from OpenStreetMap and walked by hand.
export const places: Place[] = [
  { id: "pl-bus", location: { lat: 27.7206, lng: 85.3588 }, areaId: "area-boudha", type: "bus_stop", name: "Boudha bus and tempo stop", distanceM: 250, dataStatus: "verified" },
  { id: "pl-gym", location: { lat: 27.7247, lng: 85.3625 }, areaId: "area-boudha", type: "gym", name: "Boudha fitness centre", distanceM: 400, dataStatus: "estimated" },
  { id: "pl-market", location: { lat: 27.7234, lng: 85.3589 }, areaId: "area-boudha", type: "market", name: "Local grocery and vegetable market", distanceM: 150, dataStatus: "verified" },
  { id: "pl-hospital", location: { lat: 27.7262, lng: 85.3560 }, areaId: "area-boudha", type: "hospital", name: "Nearest clinic", distanceM: 700, dataStatus: "estimated" },
  { id: "pl-school", location: { lat: 27.7190, lng: 85.3640 }, areaId: "area-boudha", type: "school", name: "Nearest school", distanceM: 600, dataStatus: "estimated" },
  { id: "pl-stupa", location: { lat: 27.7215, lng: 85.3620 }, areaId: "area-boudha", type: "landmark", name: "Boudhanath Stupa", distanceM: 350, dataStatus: "verified" },
];

// "A place I go often". Minutes are driving time x 1.5 for Kathmandu traffic, so always "estimated".
export const destinations: Destination[] = [
  { id: "stupa", name: "Boudhanath Stupa", minutes: 6 },
  { id: "chabahil", name: "Chabahil", minutes: 12 },
  { id: "jorpati", name: "Jorpati", minutes: 15 },
  { id: "airport", name: "Tribhuvan Airport", minutes: 18 },
  { id: "maharajgunj", name: "Maharajgunj", minutes: 24 },
  { id: "baneshwor", name: "New Baneshwor", minutes: 30 },
  { id: "thamel", name: "Thamel", minutes: 33 },
  { id: "patan", name: "Patan Durbar Square", minutes: 45 },
];

export const bookings: Booking[] = [
  { id: "b1", ref: "JLM-10641", unitId: "flat-1", guestId: "guest-tom", guestName: "Tom R.", guestPhone: "+44 7700 900123", checkIn: "2026-12-12", checkOut: "2026-12-15", stayType: "nightly", guests: 1, status: "checked_in", channel: "web", total: 4500, matchScore: 88 },
  { id: "b2", ref: "JLM-10588", unitId: "flat-2", guestId: "guest-asha", guestName: "Asha G.", guestPhone: "+977 98XXXXXX01", checkIn: "2026-12-01", checkOut: "2027-01-01", stayType: "monthly", guests: 1, status: "checked_in", channel: "web", total: 25000, matchScore: 81 },
  { id: "b3", ref: "JLM-10652", unitId: "flat-3", guestId: "guest-sharma", guestName: "Sharma family", guestPhone: "+977 98XXXXXX02", checkIn: "2026-12-14", checkOut: "2026-12-17", stayType: "nightly", guests: 4, status: "confirmed", channel: "phone", total: 9000 },
  { id: "b4", ref: "JLM-10637", unitId: "flat-4", guestId: "guest-mei", guestName: "Mei L.", guestPhone: "+86 138 0000 0000", checkIn: "2026-12-11", checkOut: "2026-12-14", stayType: "nightly", guests: 2, status: "completed", channel: "web", total: 12000, matchScore: 74 },
  { id: "b5", ref: "JLM-10655", unitId: "flat-1", guestId: "guest-lukas", guestName: "Lukas B.", guestPhone: "+49 151 0000000", checkIn: "2026-12-15", checkOut: "2026-12-18", stayType: "nightly", guests: 2, status: "confirmed", channel: "web", total: 4500, matchScore: 90 },
  { id: "b6", ref: "JLM-10657", unitId: "flat-4", guestId: "guest-priya", guestName: "Priya K.", guestPhone: "+91 98XXXXXX03", checkIn: "2026-12-14", checkOut: "2026-12-16", stayType: "nightly", guests: 2, status: "confirmed", channel: "walk_in", total: 8000 },
  { id: "b7", ref: "JLM-10660", unitId: "flat-2", guestId: "guest-bikash", guestName: "Bikash S.", guestPhone: "+977 98XXXXXX04", checkIn: "2027-01-01", checkOut: "2027-04-01", stayType: "monthly", guests: 1, status: "confirmed", channel: "web", total: 75000, matchScore: 83 },
  { id: "b8", ref: "JLM-10602", unitId: "flat-3", guestId: DEMO_GUEST_ID, guestName: "Sonam Lama", guestPhone: "+977 98XXXXXX05", checkIn: "2026-12-05", checkOut: "2026-12-08", stayType: "nightly", guests: 3, status: "completed", channel: "web", total: 9000, matchScore: 79 },
  { id: "b9", ref: "JLM-10620", unitId: "flat-1", guestId: "guest-anna", guestName: "Anna K.", guestPhone: "+33 6 00 00 00 00", checkIn: "2026-12-20", checkOut: "2026-12-22", stayType: "nightly", guests: 1, status: "cancelled", channel: "web", total: 3000 },
  { id: "b10", ref: "JLM-10658", unitId: "flat-4", guestId: DEMO_GUEST_ID, guestName: "Sonam Lama", guestPhone: "+977 98XXXXXX05", checkIn: "2026-12-24", checkOut: "2026-12-27", stayType: "nightly", guests: 2, status: "confirmed", channel: "web", total: 12000, matchScore: 85 },
  { id: "b11", ref: "JLM-10661", unitId: "flat-1", guestId: DEMO_GUEST_ID, guestName: "Sonam Lama", guestPhone: "+977 98XXXXXX05", checkIn: "2027-01-05", checkOut: "2027-01-08", stayType: "nightly", guests: 1, status: "confirmed", channel: "web", total: 4500, matchScore: 91 },
  { id: "b12", ref: "JLM-10662", unitId: "flat-3", guestId: "guest-rai", guestName: "Rai family", guestPhone: "+977 98XXXXXX06", checkIn: "2026-12-19", checkOut: "2026-12-26", stayType: "nightly", guests: 4, status: "confirmed", channel: "whatsapp", total: 21000 },
];

export const blockedDates: BlockedDate[] = [
  { unitId: "flat-3", from: "2026-12-28", to: "2027-01-02", reason: "Family use" },
  { unitId: "flat-2", from: "2026-12-14", to: "2026-12-15", reason: "Hot water repair" },
];

export const payments: Payment[] = [
  { id: "p1", bookingId: "b1", method: "esewa", amount: 4500, status: "paid", esewaRef: "000AE01", paidAt: "2026-12-02T10:12:00" },
  { id: "p2", bookingId: "b2", method: "esewa", amount: 25000, status: "paid", esewaRef: "000AD77", paidAt: "2026-11-25T16:40:00" },
  { id: "p3", bookingId: "b3", method: null, amount: 9000, status: "unpaid" },
  { id: "p4", bookingId: "b4", method: "cash", amount: 12000, status: "paid", recordedBy: "Pemba (staff)", paidAt: "2026-12-11T14:20:00" },
  { id: "p5", bookingId: "b5", method: "esewa", amount: 4500, status: "paid", esewaRef: "000AE19", paidAt: "2026-12-10T09:05:00" },
  { id: "p6", bookingId: "b6", method: null, amount: 8000, status: "unpaid" },
  { id: "p7", bookingId: "b7", method: "esewa", amount: 35000, status: "paid", esewaRef: "000AE25", paidAt: "2026-12-12T18:30:00" },
  { id: "p8", bookingId: "b8", method: "esewa", amount: 9000, status: "paid", esewaRef: "000ACF2", paidAt: "2026-11-30T12:00:00" },
  { id: "p9", bookingId: "b9", method: "esewa", amount: 3000, status: "refunded", esewaRef: "000AD90", paidAt: "2026-12-03T08:15:00" },
  { id: "p10", bookingId: "b10", method: "esewa", amount: 12000, status: "paid", esewaRef: "000AE21", paidAt: "2026-12-11T20:44:00" },
  { id: "p11", bookingId: "b11", method: null, amount: 4500, status: "unpaid" },
  { id: "p12", bookingId: "b12", method: "bank", amount: 10500, status: "paid", recordedBy: "Owner", paidAt: "2026-12-09T11:00:00" },
];

export const staff: StaffUser[] = [
  { id: "u-owner", name: "Jikmis owner", phone: "+977 98XXXXXX10", role: "owner", propertyId: "prop-jikmis-boudha" },
  { id: "u-pemba", name: "Pemba", phone: "+977 98XXXXXX11", role: "staff", propertyId: "prop-jikmis-boudha" },
  { id: "u-maya", name: "Maya", phone: "+977 98XXXXXX12", role: "staff", propertyId: "prop-jikmis-boudha" },
];

export const tasks: Task[] = [
  { id: "t1", unitId: "flat-3", type: "check_in", title: "Check in Sharma family", detail: "Arrives about 14:00 · pay on arrival NPR 9,000", status: "open", assignedTo: "u-pemba", due: "2026-12-14T14:00", bookingId: "b3" },
  { id: "t2", unitId: "flat-4", type: "check_out", title: "Check out Mei L.", detail: "Leaves by 11:00 · already paid", status: "done", assignedTo: "u-pemba", due: "2026-12-14T11:00", bookingId: "b4" },
  { id: "t3", unitId: "flat-4", type: "cleaning", title: "Clean Flat 4", detail: "Made on check-out at 10:40 · next guest at 15:00", status: "open", assignedTo: "u-maya", due: "2026-12-14T14:30", bookingId: "b4" },
  { id: "t4", unitId: "flat-4", type: "check_in", title: "Check in Priya K.", detail: "Walk-in · arrives about 15:00 · pay on arrival NPR 8,000", status: "open", assignedTo: "u-pemba", due: "2026-12-14T15:00", bookingId: "b6" },
  { id: "t5", unitId: "flat-2", type: "repair", title: "Fix hot water in Flat 2", detail: "Plumber booked for 12:00", status: "open", assignedTo: "u-pemba", due: "2026-12-14T12:00" },
  { id: "t6", unitId: "flat-1", type: "check_out", title: "Check out Tom R.", detail: "Leaves tomorrow by 11:00", status: "open", assignedTo: "u-pemba", due: "2026-12-15T11:00", bookingId: "b1" },
];

export const problems: Problem[] = [
  { id: "pr1", unitId: "flat-2", title: "No hot water in Flat 2", detail: "Geyser not heating since the morning.", reportedBy: "Pemba", reportedAt: "2026-12-14T08:10", status: "open", flatBlocked: true },
  { id: "pr2", unitId: "flat-1", title: "Loose bathroom tap", detail: "Fixed with a new washer.", reportedBy: "Maya", reportedAt: "2026-12-09T16:00", status: "fixed", flatBlocked: false },
];

/** Six months of sample report numbers (income in NPR, occupancy in %). */
export const monthlyReport = [
  { month: "Jul", income: 118000, occupancy: 61 },
  { month: "Aug", income: 126000, occupancy: 66 },
  { month: "Sep", income: 139000, occupancy: 70 },
  { month: "Oct", income: 171000, occupancy: 84 },
  { month: "Nov", income: 164000, occupancy: 80 },
  { month: "Dec", income: 98500, occupancy: 72 },
];

export const incomePerFlat = [
  { unitId: "flat-1", income: 36000, nights: 22, occupancy: 71 },
  { unitId: "flat-2", income: 25000, nights: 31, occupancy: 100 },
  { unitId: "flat-3", income: 41000, nights: 16, occupancy: 52 },
  { unitId: "flat-4", income: 62000, nights: 20, occupancy: 65 },
];
