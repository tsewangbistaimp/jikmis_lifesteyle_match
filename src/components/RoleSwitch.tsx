"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

/** Demo only: jump between the guest, staff and owner areas. Real sign-in decides this later. */
export function RoleSwitch() {
  const t = useTranslations("nav");
  const path = usePathname();
  const area = path.startsWith("/staff") ? "staff" : path.startsWith("/admin") ? "owner" : "guest";
  const links = [
    ["guest", "/"],
    ["staff", "/staff"],
    ["owner", "/admin"],
  ] as const;
  return (
    <div className="seg-switch" role="group" aria-label={t("viewAs")}>
      {links.map(([key, href]) => (
        <Link key={key} href={href} aria-current={area === key ? "page" : undefined}>{t(key)}</Link>
      ))}
    </div>
  );
}
