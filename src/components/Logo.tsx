import Link from "next/link";

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="lm-logo" aria-label="Jikmis LifeMatch home">
      <span className="mark" aria-hidden="true">J</span>
      <span>Life<em>Match</em></span>
    </Link>
  );
}
