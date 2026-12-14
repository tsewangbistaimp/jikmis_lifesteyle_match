"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

/** One-question survey after check-out. Answers go to match_feedback and later tune the score. */
export function MatchSurvey({ score }: { score?: number }) {
  const t = useTranslations("myBookings");
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);
  const [sent, setSent] = useState(false);

  if (sent) return <p className="notice notice--good">Thank you. Your answer helps make the match score more accurate.</p>;

  return (
    <div className="panel stack" style={{ padding: 16 }}>
      <b>{t("survey")}{score ? ` (you saw ${score}%)` : ""}</b>
      <div className="pills">
        <button type="button" className="pill" aria-pressed={answer === "yes"} onClick={() => setAnswer("yes")}>{t("yes")}</button>
        <button type="button" className="pill" aria-pressed={answer === "no"} onClick={() => setAnswer("no")}>{t("no")}</button>
      </div>
      {answer && (
        <>
          <textarea className="lm-input" placeholder={answer === "no" ? "What was different from what you expected? (optional)" : "Anything to add? (optional)"} />
          <button type="button" className="lm-btn lm-btn--primary lm-btn--sm" style={{ justifySelf: "start" }} onClick={() => setSent(true)}>{t("sendFeedback")}</button>
        </>
      )}
    </div>
  );
}
