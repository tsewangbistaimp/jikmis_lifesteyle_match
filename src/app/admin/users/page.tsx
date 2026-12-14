"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { staff } from "@/lib/mock-data";
import type { Role } from "@/lib/types";

const ROLE_HELP: Record<Role, string> = {
  owner: "Prices, bookings, payments, reports",
  admin: "Add properties, check listing facts, manage users",
  staff: "Today's check-ins and check-outs, tasks, problem reports",
  guest: "Own bookings only",
};

// Admin: manage who can do what at the property (the property_users table).
export default function UsersPage() {
  const t = useTranslations("admin");
  const [users, setUsers] = useState(staff);
  const [adding, setAdding] = useState(false);

  return (
    <div className="stack-lg">
      <div className="page-head" style={{ marginBottom: 0 }}>
        <div>
          <h1>{t("users")}</h1>
          <p>People who can sign in to the owner or staff pages for Jikmis Apartment, Boudha.</p>
        </div>
        <button className="lm-btn lm-btn--primary" onClick={() => setAdding(true)}>+ {t("addUser")}</button>
      </div>

      {adding && (
        <form
          className="lm-card card stack"
          style={{ maxWidth: 640 }}
          onSubmit={(e) => {
            e.preventDefault();
            const d = new FormData(e.currentTarget);
            setUsers([...users, { id: `u-${Date.now()}`, name: String(d.get("name")), phone: String(d.get("phone")), role: d.get("role") as Role, propertyId: "prop-jikmis-boudha" }]);
            setAdding(false);
          }}
        >
          <h3>{t("addUser")}</h3>
          <div className="grid-2" style={{ gap: 12 }}>
            <label className="field"><span>Name</span><input name="name" className="lm-input" required /></label>
            <label className="field"><span>Phone</span><input name="phone" className="lm-input" type="tel" required /></label>
            <label className="field"><span>Role</span>
              <select name="role" className="lm-input" defaultValue="staff">
                <option value="staff">Staff</option><option value="owner">Owner</option><option value="admin">Admin</option>
              </select>
            </label>
          </div>
          <p className="micro muted">They sign in with an SMS code sent to this phone.</p>
          <div className="row">
            <button className="lm-btn lm-btn--primary">{t("addUser")}</button>
            <button type="button" className="lm-btn lm-btn--ghost" onClick={() => setAdding(false)}>Cancel</button>
          </div>
        </form>
      )}

      <section className="lm-card card table-wrap">
        <table>
          <thead><tr><th>Name</th><th>Phone</th><th>Role</th><th>Can do</th><th /></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.phone}</td>
                <td style={{ textTransform: "capitalize" }}>{u.role}</td>
                <td className="small muted">{ROLE_HELP[u.role]}</td>
                <td>{u.role !== "owner" && <button className="lm-btn lm-btn--ghost lm-btn--sm" onClick={() => setUsers(users.filter((x) => x.id !== u.id))}>Remove</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <p className="micro muted">The Independent landlord role is ready in the database and switched on in phase 2.</p>
    </div>
  );
}
