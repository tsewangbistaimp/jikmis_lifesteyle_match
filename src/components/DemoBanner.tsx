import { useTranslations } from "next-intl";

/** The project document asks for a clear "demo, sample data" banner until launch. */
export function DemoBanner() {
  const t = useTranslations("nav");
  return <div className="demo-banner" role="note">{t("demoBanner")}</div>;
}
