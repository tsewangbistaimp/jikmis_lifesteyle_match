import Link from "next/link";

export default function NotFound() {
  return (
    <div className="auth">
      <div className="lm-card stack" style={{ textAlign: "center" }}>
        <h1>Page not found</h1>
        <p className="muted">This page does not exist.</p>
        <Link href="/" className="lm-btn lm-btn--primary">Go home</Link>
      </div>
    </div>
  );
}
