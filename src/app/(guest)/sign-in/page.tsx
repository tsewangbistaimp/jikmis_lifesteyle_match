"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useState } from "react";

// Guest journey step 6: sign in with a phone number (SMS code) or email.
// In the real app Supabase Auth sends the code; here any 6 digits work.
export default function SignInPage() {
  const t = useTranslations("signIn");
  const router = useRouter();
  const [step, setStep] = useState<"id" | "code" | "name">("id");
  const [id, setId] = useState("");
  const [code, setCode] = useState("");

  return (
    <div className="auth">
      <div className="lm-card stack">
        <div>
          <h1>{t("title")}</h1>
          <p className="muted" style={{ marginTop: 8 }}>{t("subtitle")}</p>
        </div>

        {step === "id" && (
          <form className="stack" onSubmit={(e) => { e.preventDefault(); setStep("code"); }}>
            <label className="field">
              <span>{t("phoneOrEmail")}</span>
              <input className="lm-input" value={id} onChange={(e) => setId(e.target.value)} placeholder="98XXXXXXXX or you@example.com" autoComplete="username" required />
            </label>
            <button className="lm-btn lm-btn--primary" type="submit">{t("sendCode")}</button>
          </form>
        )}

        {step === "code" && (
          <form className="stack" onSubmit={(e) => { e.preventDefault(); setStep("name"); }}>
            <p className="notice">Code sent to {id}. In this demo any 6 digits work.</p>
            <label className="field">
              <span>{t("code")}</span>
              <input className="lm-input code-input" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} autoComplete="one-time-code" required />
            </label>
            <button className="lm-btn lm-btn--primary" type="submit">{t("verify")}</button>
            <button className="lm-btn lm-btn--ghost" type="button" onClick={() => setStep("id")}>Use a different number or email</button>
          </form>
        )}

        {step === "name" && (
          <form className="stack" onSubmit={(e) => { e.preventDefault(); router.push("/search"); }}>
            <p className="notice notice--good">You are signed in. One last thing for your bookings:</p>
            <label className="field">
              <span>{t("name")}</span>
              <input className="lm-input" defaultValue="Sonam Lama" autoComplete="name" required />
            </label>
            <button className="lm-btn lm-btn--primary" type="submit">Continue</button>
          </form>
        )}

        <p className="micro muted">
          By continuing you agree to the terms and privacy policy. We collect only your name, phone and email. You can delete your account and data at any time.
        </p>
      </div>
    </div>
  );
}
