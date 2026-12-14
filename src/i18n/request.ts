// next-intl without URL prefixes: the language is kept in a "locale" cookie
// that the English / नेपाली switch in the header sets.
import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";

export const locales = ["en", "ne"] as const;
export type Locale = (typeof locales)[number];

export default getRequestConfig(async () => {
  const store = await cookies();
  const locale: Locale = store.get("locale")?.value === "ne" ? "ne" : "en";
  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
