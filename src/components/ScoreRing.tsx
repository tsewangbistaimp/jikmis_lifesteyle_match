/** The match score ring from the style guide (.lm-score in tokens.css). */
export function ScoreRing({ score, size }: { score: number; size?: "sm" | "lg" }) {
  return (
    <div
      className={`lm-score${size ? ` lm-score--${size}` : ""}`}
      style={{ "--s": score } as React.CSSProperties}
      role="img"
      aria-label={`Match score ${score}%`}
    >
      <b>{score}<small>%</small></b>
    </div>
  );
}
