import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { DataBadge } from "@/components/DataBadge";
import { FlatPhoto } from "@/components/FlatPhoto";
import { MapView } from "@/components/MapView";
import { ScoreBreakdown } from "@/components/ScoreBreakdown";
import { ScoreRing } from "@/components/ScoreRing";
import { getFeatures, getPlaces, getProperty, getUnit, mapPoints, placeLabel, quote } from "@/lib/data";
import { formatDateRange, npr } from "@/lib/format";
import { parseSearch, parseWeights, scoreUnit, toQuery, weightsQuery } from "@/lib/search";

type Props = {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: Props) {
  const unit = getUnit((await params).id);
  return { title: unit ? `${unit.name}, ${unit.tagline}` : "Flat" };
}

// Guest journey step 5: photos, price breakdown, house rules, map and any "unknown" facts.
export default async function FlatPage({ params, searchParams }: Props) {
  const unit = getUnit((await params).id);
  if (!unit) notFound();
  const sp = await searchParams;
  const search = parseSearch(sp);
  const weights = parseWeights(sp);
  const t = await getTranslations();

  const { match, price, excludedBecause } = scoreUnit(unit, search, weights);
  const q = quote(unit.id, search.stay, search.from, search.to);
  const property = getProperty(unit.propertyId);
  const features = getFeatures(unit.id);
  const per = search.stay === "nightly" ? t("common.perNight") : t("common.perMonth");
  const backQuery = `${toQuery(search)}&${weightsQuery(weights)}`;

  return (
    <div className="container page">
      <Link href={`/search?${backQuery}`} className="lm-btn lm-btn--ghost" style={{ marginBottom: 12 }}>← {t("common.back")}</Link>

      <div className="gallery">
        <FlatPhoto hue={unit.photoHue} variant={0} label={`${unit.name} outside`} />
        <FlatPhoto hue={unit.photoHue} variant={1} label={`${unit.name} bedroom`} />
        <FlatPhoto hue={unit.photoHue} variant={2} label={`${unit.name} kitchen`} />
      </div>

      <div className="split">
        <div className="stack-lg">
          <div className="row" style={{ gap: 20, flexWrap: "nowrap", alignItems: "center" }}>
            <ScoreRing score={match.score} size="lg" />
            <div>
              <p className="lm-kicker" style={{ margin: 0 }}>{property.name} · Boudha</p>
              <h1>{unit.name}, {unit.tagline}</h1>
              <p className="muted">Sleeps {unit.maxGuests} · {unit.sizeSqFt} sq ft · {unit.floor}</p>
            </div>
          </div>

          <section className="lm-card card">
            <h2 className="section-title">{t("flat.why")}: {match.score}%</h2>
            <ScoreBreakdown match={match} />
          </section>

          <section className="lm-card card">
            <h2 className="section-title">{t("flat.facts")}</h2>
            {features.map((f) => (
              <div className="kv" key={f.feature}>
                <span>{f.feature}</span>
                <span className="row" style={{ gap: 8 }}>{f.value} <DataBadge status={f.dataStatus} /></span>
              </div>
            ))}
            <p className="micro muted" style={{ marginTop: 12 }}>
              Verified = checked by Jikmis. Estimated = calculated. Unknown = missing, and shown openly. The owner confirms price and availability every 90 days.
            </p>
          </section>

          <section className="grid-2">
            <div className="lm-card card">
              <h2 className="section-title">{t("flat.nearby")}</h2>
              {getPlaces().map((p) => (
                <div className="kv" key={p.id}>
                  <span>{placeLabel(p.type)}</span>
                  <span className="row" style={{ gap: 8 }}>{p.distanceM} m <DataBadge status={p.dataStatus} /></span>
                </div>
              ))}
            </div>
            <div className="lm-card card">
              <h2 className="section-title">{t("flat.houseRules")}</h2>
              <ul style={{ margin: 0, paddingLeft: 20 }} className="stack">
                {property.houseRules.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </div>
          </section>

          <section>
            <h2 className="section-title">{t("flat.map")}</h2>
            <MapView points={mapPoints(unit.name)} />
            <p className="micro muted" style={{ marginTop: 8 }}>{property.address}</p>
          </section>
        </div>

        <aside className="lm-card card stack" style={{ position: "sticky", top: 90 }}>
          <div>
            <span style={{ fontFamily: "var(--font-display)", fontSize: 32, color: "var(--heading)", fontWeight: 600 }}>{npr(price)}</span>{" "}
            <span className="muted">{per}</span>
          </div>
          <p className="small muted">{t(`common.${search.stay}`)} · {formatDateRange(search.from, search.to)} · {search.guests} {t("common.guests").toLowerCase()}</p>
          {q && (
            <div>
              {q.lines.map((l) => (
                <div className="kv" key={l.label}><span>{l.label}</span><span>{npr(l.amount)}</span></div>
              ))}
              <div className="kv total"><span>{t("booking.dueNow")}</span><span>{npr(q.dueNow)}</span></div>
              {"monthly" in q && <p className="micro muted">Next months: {npr(q.monthly!)} each, with an SMS reminder 3 days before the due date.</p>}
            </div>
          )}
          {excludedBecause ? (
            <div className="notice notice--warn">{excludedBecause}. Change your dates or search to book.</div>
          ) : (
            <Link className="lm-btn lm-btn--primary lm-btn--block" href={`/book/${unit.id}?${backQuery}&score=${match.score}`}>{t("flat.bookThis")}</Link>
          )}
          <p className="micro muted">
            {search.stay === "nightly"
              ? "Free cancellation up to 48 hours before check-in. After that, the first night is charged."
              : "The deposit is kept if you cancel less than 7 days before move-in."}
          </p>
          <p className="micro muted">Sample prices until the real prices are confirmed.</p>
        </aside>
      </div>
    </div>
  );
}
