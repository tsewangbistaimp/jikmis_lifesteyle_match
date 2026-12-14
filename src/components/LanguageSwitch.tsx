"use client";

import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";

/** Sets the "locale" cookie read by src/i18n/request.ts, then re-renders the page. */
export function LanguageSwitch() {
  const locale = useLocale();
  const router = useRouter();

  function choose(next: "en" | "ne") {
    document.cookie = `locale=${next}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }

  return (
    <div className="seg-switch" role="group" aria-label="Language">
      <button type="button" aria-pressed={locale === "en"} onClick={() => choose("en")}>EN</button>
      <button type="button" aria-pressed={locale === "ne"} onClick={() => choose("ne")} lang="ne">नेपाली</button>
    </div>
  );
}
