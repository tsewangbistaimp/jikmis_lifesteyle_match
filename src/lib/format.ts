// Small display helpers shared by every page.

export const npr = (n: number) => `NPR ${Math.round(n).toLocaleString("en-IN")}`;

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-12-20" -> "20 Dec 2026" (fixed format, so server and browser render the same text). */
export function formatDate(iso: string, withYear = true) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${d} ${months[m - 1]}${withYear ? ` ${y}` : ""}`;
}

export function formatDateRange(from: string, to: string) {
  return `${formatDate(from, from.slice(0, 4) !== to.slice(0, 4))} – ${formatDate(to)}`;
}

/** "2026-12-14T14:00" -> "14:00" */
export const formatTime = (isoDateTime: string) => isoDateTime.slice(11, 16);
