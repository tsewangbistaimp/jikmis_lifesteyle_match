import { useTranslations } from "next-intl";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { NavLink } from "./NavLink";
import { RoleSwitch } from "./RoleSwitch";

export function SiteHeader() {
  const t = useTranslations("nav");
  return (
    <header className="site-header">
      <div className="container bar">
        <Logo />
        <nav aria-label="Main">
          <NavLink href="/search" className="nav-link">{t("search")}</NavLink>
          <NavLink href="/bookings" className="nav-link">{t("myBookings")}</NavLink>
        </nav>
        <div className="header-tools">
          <RoleSwitch />
          <LanguageSwitch />
          <NavLink href="/sign-in" className="lm-btn lm-btn--secondary lm-btn--sm">{t("signIn")}</NavLink>
        </div>
      </div>
    </header>
  );
}
