"use client";

import { incomePerFlat } from "@/lib/mock-data";

/** Downloads the per-flat table as a CSV file, built in the browser. */
export function DownloadButton() {
  function download() {
    const lines = ["flat,nights,occupancy_percent,income_npr", ...incomePerFlat.map((f) => `${f.unitId},${f.nights},${f.occupancy},${f.income}`)];
    const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/csv" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "lifematch-report-2026-12.csv" });
    a.click();
    URL.revokeObjectURL(url);
  }
  return <button type="button" className="lm-btn lm-btn--secondary" onClick={download}>Download CSV</button>;
}
