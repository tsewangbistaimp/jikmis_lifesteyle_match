import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { BarList } from "@/components/BarList";
import { StatusBadge } from "@/components/StatusBadge";
import { getProblems, getUnit } from "@/lib/data";
import { formatDate, npr } from "@/lib/format";
import { incomePerFlat, monthlyReport } from "@/lib/mock-data";
import { DownloadButton } from "./DownloadButton";

export const metadata: Metadata = { title: "Reports" };

// Owner journey: monthly report with occupancy, income per flat and open problems. Also emailed monthly.
export default async function ReportsPage() {
  const t = await getTranslations();
  const total = incomePerFlat.reduce((s, f) => s + f.income, 0);
  const maxIncome = Math.max(...incomePerFlat.map((f) => f.income));

  return (
    <div className="stack-lg">
      <div className="page-head" style={{ marginBottom: 0 }}>
        <div>
          <h1>{t("admin.monthlyReport")}</h1>
          <p>December 2026, to date. Sample numbers.</p>
        </div>
        <div className="row">
          <select className="lm-input" style={{ width: 180 }} defaultValue="2026-12" aria-label="Month">
            <option value="2026-12">December 2026</option>
            <option value="2026-11">November 2026</option>
            <option value="2026-10">October 2026</option>
          </select>
          <DownloadButton />
        </div>
      </div>

      <div className="grid-2">
        <section className="lm-card card">
          <h2 className="section-title">{t("admin.occupancy")}</h2>
          <p className="small muted" style={{ marginBottom: 8 }}>Share of nights booked across all 4 flats, last 6 months.</p>
          <BarList rows={monthlyReport.map((m) => ({ label: m.month, value: m.occupancy }))} max={100} format={(n) => `${n}%`} />
        </section>
        <section className="lm-card card">
          <h2 className="section-title">{t("admin.incomePerFlat")}</h2>
          <p className="small muted" style={{ marginBottom: 8 }}>December to date, total {npr(total)}.</p>
          <BarList rows={incomePerFlat.map((f) => ({ label: getUnit(f.unitId)!.name, value: f.income }))} max={maxIncome} format={npr} />
        </section>
      </div>

      <section className="lm-card card table-wrap">
        <h2 className="section-title">By flat</h2>
        <table>
          <thead><tr><th>{t("common.flat")}</th><th className="num">Nights booked</th><th className="num">Occupancy</th><th className="num">Income</th></tr></thead>
          <tbody>
            {incomePerFlat.map((f) => (
              <tr key={f.unitId}><td>{getUnit(f.unitId)!.name}</td><td className="num">{f.nights}</td><td className="num">{f.occupancy}%</td><td className="num">{npr(f.income)}</td></tr>
            ))}
            <tr><th>{t("common.total")}</th><th className="num">{incomePerFlat.reduce((s, f) => s + f.nights, 0)}</th><th className="num">{monthlyReport.at(-1)!.occupancy}%</th><th className="num">{npr(total)}</th></tr>
          </tbody>
        </table>
      </section>

      <section className="lm-card card">
        <h2 className="section-title">Problems this month</h2>
        {getProblems().map((p) => (
          <div className="kv" key={p.id}>
            <span>{p.title} · {formatDate(p.reportedAt, false)}</span>
            <StatusBadge status={p.status} />
          </div>
        ))}
      </section>
    </div>
  );
}
