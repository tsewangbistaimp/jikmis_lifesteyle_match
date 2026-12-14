import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { Logo } from "@/components/Logo";
import { NavLink } from "@/components/NavLink";
import { RoleSwitch } from "@/components/RoleSwitch";

export const metadata: Metadata = { title: { default: "Staff", template: "%s · Staff · LifeMatch" } };

// Staff pages are built for a phone: one column, big buttons, three tabs at the bottom.
// Staff can save the site to the home screen (public/manifest.webmanifest) so it opens like an app.
export default function StaffLayout({ children }: { children: React.ReactNode }) {
  const t = useTranslations("staff");
  return (
    <>
      <div className="staff-shell">
        <div className="staff-top">
          <Logo href="/staff" />
          <LanguageSwitch />
        </div>
        <div style={{ marginBottom: 16 }}><RoleSwitch /></div>
        {children}
      </div>
      <nav className="staff-nav" aria-label="Staff">
        <NavLink href="/staff" exact>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M3 9h18M8 2v4M16 2v4" /></svg>
          {t("today")}
        </NavLink>
        <NavLink href="/staff/tasks">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 11l3 3 8-8" /><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" /></svg>
          {t("tasks")}
        </NavLink>
        <NavLink href="/staff/report">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 9v4M12 17h.01" /><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /></svg>
          {t("report")}
        </NavLink>
      </nav>
    </>
  );
}
