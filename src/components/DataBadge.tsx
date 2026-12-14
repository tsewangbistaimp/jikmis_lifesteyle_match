import { useTranslations } from "next-intl";
import type { DataStatus } from "@/lib/types";

/** Verified / estimated / unknown: every listing fact shows where it came from. */
export function DataBadge({ status }: { status: DataStatus }) {
  const t = useTranslations("common");
  return <span className={`lm-badge lm-badge--${status}`}>{t(status)}</span>;
}
