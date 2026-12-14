"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { DataBadge } from "@/components/DataBadge";
import type { DataStatus, UnitFeature } from "@/lib/types";

/** Admin checks each listing fact and marks it verified, estimated or unknown. */
export function FactsEditor({ facts }: { facts: UnitFeature[] }) {
  const t = useTranslations();
  const [rows, setRows] = useState(facts);
  const update = (i: number, patch: Partial<UnitFeature>) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  return (
    <div className="stack">
      <div className="row-between">
        <h3>{t("admin.listingFacts")}</h3>
        <span className="small muted">Last confirmed 2 Dec 2026 · next check by 2 Mar 2027</span>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Fact</th><th>Value</th><th>{t("common.status")}</th><th>Source</th></tr></thead>
          <tbody>
            {rows.map((f, i) => (
              <tr key={f.feature}>
                <td>{f.feature}</td>
                <td><input className="lm-input" style={{ minHeight: 38, padding: "6px 10px" }} value={f.value} onChange={(e) => update(i, { value: e.target.value })} /></td>
                <td>
                  <div className="row" style={{ gap: 8, flexWrap: "nowrap" }}>
                    <select className="lm-input" style={{ minHeight: 38, padding: "6px 10px", width: 140 }} value={f.dataStatus} onChange={(e) => update(i, { dataStatus: e.target.value as DataStatus, source: e.target.value === "verified" ? "Checked by Jikmis" : f.source })}>
                      <option value="verified">{t("common.verified")}</option>
                      <option value="estimated">{t("common.estimated")}</option>
                      <option value="unknown">{t("common.unknown")}</option>
                    </select>
                    <DataBadge status={f.dataStatus} />
                  </div>
                </td>
                <td className="small muted">{f.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="lm-btn lm-btn--primary" style={{ justifySelf: "start" }}>{t("admin.saveChanges")}</button>
    </div>
  );
}
