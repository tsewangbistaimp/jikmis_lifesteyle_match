import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { NavLink } from "@/components/NavLink";
import { RoleSwitch } from "@/components/RoleSwitch";

export const metadata: Metadata = { title: { default: "Owner", template: "%s · Owner · LifeMatch" } };

// The owner and admin are the same person in version 1, so they share one dashboard.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("admin");
  const links: [string, string][] = [
    ["/admin", t("dashboard")],
    ["/admin/calendar", t("calendar")],
    ["/admin/bookings", t("bookings")],
    ["/admin/flats", t("flats")],
    ["/admin/payments", t("payments")],
    ["/admin/reports", t("reports")],
    ["/admin/users", t("users")],
  ];
  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <Logo href="/admin" />
        <nav aria-label="Owner">
          {links.map(([href, label]) => (
            <NavLink key={href} href={href} exact={href === "/admin"}>{label}</NavLink>
          ))}
        </nav>
        <div className="foot">Jikmis Apartment, Boudha · 4 flats</div>
      </aside>
      <div className="admin-main">
        <div className="row" style={{ justifyContent: "flex-end", marginBottom: 16 }}>
          <RoleSwitch />
          <LanguageSwitch />
        </div>
        {children}
      </div>
    </div>
  );
}
