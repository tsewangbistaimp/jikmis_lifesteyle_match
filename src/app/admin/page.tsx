import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { StatusBadge } from "@/components/StatusBadge";
import { getBookings, getPaymentForBooking, getPayments, getProblems, getUnit, getUnits, today } from "@/lib/data";
import { formatDate, formatDateRange, npr } from "@/lib/format";
import { monthlyReport } from "@/lib/mock-data";

export default async function AdminDashboard() {
  const t = await getTranslations();
  const day = today();
  const bookings = getBookings().filter((b) => b.status !== "cancelled");
  const thisMonth = monthlyReport[monthlyReport.length - 1];
  const unpaid = getPayments().filter((p) => p.status === "unpaid");
  const openProblems = getProblems().filter((p) => p.status === "open");

  const inHouse = bookings.filter((b) => b.checkIn <= day && b.checkOut > day);
  const arriving = bookings.filter((b) => b.checkIn === day);
  const leaving = bookings.filter((b) => b.checkOut === day);
  const next = bookings.filter((b) => b.checkIn > day).slice(0, 5);

  return (
    <div className="stack-lg">
      <div className="page-head" style={{ marginBottom: 0 }}>
        <div>
          <h1>{t("admin.title")}</h1>
          <p>{formatDate(day)} · Jikmis Apartment, Boudha</p>
        </div>
        <Link href="/admin/bookings/new" className="lm-btn lm-btn--primary">+ {t("admin.addBooking")}</Link>
      </div>

      <div className="kpis" style={{ marginBottom: 0 }}>
        <div className="lm-card kpi"><b>{thisMonth.occupancy}%</b><span>{t("admin.occupancy")}</span></div>
        <div className="lm-card kpi"><b>{npr(thisMonth.income)}</b><span>{t("admin.incomeMonth")}</span></div>
        <div className="lm-card kpi"><b>{npr(unpaid.reduce((s, p) => s + p.amount, 0))}</b><span>{t("admin.unpaid")} · {unpaid.length} bookings</span></div>
        <div className="lm-card kpi"><b>{openProblems.length}</b><span>{t("admin.openProblems")}</span></div>
      </div>

      <div className="grid-2">
        <section className="lm-card card">
          <h2 className="section-title">{t("admin.todayAtProperty")}</h2>
          {getUnits().map((u) => {
            const guest = inHouse.find((b) => b.unitId === u.id);
            const arrive = arriving.find((b) => b.unitId === u.id);
            const leave = leaving.find((b) => b.unitId === u.id);
            const problem = openProblems.find((p) => p.unitId === u.id);
            return (
              <div className="kv" key={u.id}>
                <span><b style={{ color: "var(--heading)" }}>{u.name}</b></span>
                <span className="small" style={{ textAlign: "right" }}>
                  {leave && <>Out: {leave.guestName} · </>}
                  {arrive ? <>In: {arrive.guestName}</> : guest ? <>Staying: {guest.guestName}</> : "Empty"}
                  {problem && <span style={{ color: "var(--neg)" }}> · {problem.title}</span>}
                </span>
              </div>
            );
          })}
        </section>

        <section className="lm-card card">
          <h2 className="section-title">{t("admin.openProblems")}</h2>
          {openProblems.length === 0 && <p className="muted">No open problems.</p>}
          {openProblems.map((p) => (
            <div key={p.id} className="stack" style={{ gap: 4, paddingBlock: 8 }}>
              <div className="row-between"><b>{p.title}</b>{p.flatBlocked && <span className="status status--bad">Flat blocked</span>}</div>
              <span className="small muted">Reported by {p.reportedBy}, {formatDate(p.reportedAt, false)} · {p.detail}</span>
            </div>
          ))}
          <h3 style={{ marginTop: 16, marginBottom: 8 }}>{t("admin.unpaid")}</h3>
          {unpaid.map((p) => {
            const b = bookings.find((x) => x.id === p.bookingId);
            return b ? (
              <div className="kv" key={p.id}>
                <span>{b.guestName} · {getUnit(b.unitId)!.name} · {formatDate(b.checkIn, false)}</span>
                <span>{npr(p.amount)}</span>
              </div>
            ) : null;
          })}
        </section>
      </div>

      <section className="lm-card card">
        <div className="row-between" style={{ marginBottom: 12 }}>
          <h2>{t("admin.upcoming")}</h2>
          <Link href="/admin/bookings" className="lm-btn lm-btn--ghost">{t("common.viewAll")} →</Link>
        </div>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Guest</th><th>{t("common.flat")}</th><th>Dates</th><th>Channel</th><th>{t("common.status")}</th><th className="num">{t("common.total")}</th></tr></thead>
            <tbody>
              {next.map((b) => {
                const pay = getPaymentForBooking(b.id);
                return (
                  <tr key={b.id}>
                    <td>{b.guestName}</td>
                    <td>{getUnit(b.unitId)!.name}</td>
                    <td>{formatDateRange(b.checkIn, b.checkOut)}</td>
                    <td className="small">{b.channel.replace("_", "-")}</td>
                    <td>{pay && <StatusBadge status={pay.status} />}</td>
                    <td className="num">{npr(b.total)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
