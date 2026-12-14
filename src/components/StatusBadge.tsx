import { useTranslations } from "next-intl";

const tone: Record<string, string> = {
  held: "warn",
  confirmed: "good",
  checked_in: "good",
  completed: "",
  cancelled: "bad",
  paid: "good",
  unpaid: "warn",
  refunded: "",
  open: "warn",
  done: "good",
  fixed: "good",
};

type Status = "held" | "confirmed" | "checked_in" | "completed" | "cancelled" | "paid" | "unpaid" | "refunded" | "open" | "done" | "fixed";

/** Coloured pill for booking, payment, task and problem statuses. */
export function StatusBadge({ status }: { status: Status }) {
  const t = useTranslations("status");
  return <span className={`status${tone[status] ? ` status--${tone[status]}` : ""}`}>{t(status)}</span>;
}
