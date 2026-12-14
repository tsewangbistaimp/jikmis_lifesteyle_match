"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

/** Shows the refund rule before the guest cancels (cancellation policy, section 11). */
export function CancelBooking({ rule }: { rule: string }) {
  const t = useTranslations();
  const [state, setState] = useState<"idle" | "asking" | "done">("idle");

  if (state === "done") return <span className="status status--bad">{t("status.cancelled")}</span>;
  if (state === "asking")
    return (
      <div className="notice notice--warn stack" style={{ gap: 8 }}>
        <span>{rule}</span>
        <div className="row">
          <button type="button" className="lm-btn lm-btn--danger lm-btn--sm" onClick={() => setState("done")}>{t("myBookings.cancelBooking")}</button>
          <button type="button" className="lm-btn lm-btn--ghost lm-btn--sm" onClick={() => setState("idle")}>{t("common.back")}</button>
        </div>
      </div>
    );
  return (
    <button type="button" className="lm-btn lm-btn--ghost lm-btn--sm" onClick={() => setState("asking")}>{t("myBookings.cancelBooking")}</button>
  );
}
