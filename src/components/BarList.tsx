/**
 * Simple single-series horizontal bars (one colour, no legend needed).
 * Each bar has a hover title, and the value is printed at the end so colour is never the only cue.
 */
export function BarList({ rows, max, format }: { rows: { label: string; value: number }[]; max: number; format: (n: number) => string }) {
  return (
    <div role="list">
      {rows.map((r) => (
        <div className="hbar" role="listitem" key={r.label} title={`${r.label}: ${format(r.value)}`}>
          <span>{r.label}</span>
          <div className="bar-track"><i style={{ width: `${(r.value / max) * 100}%` }} /></div>
          <span className="num" style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{format(r.value)}</span>
        </div>
      ))}
    </div>
  );
}
