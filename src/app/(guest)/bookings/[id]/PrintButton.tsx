"use client";

export function PrintButton() {
  return <button type="button" className="lm-btn lm-btn--secondary lm-btn--sm" onClick={() => window.print()}>Print or save as PDF</button>;
}
