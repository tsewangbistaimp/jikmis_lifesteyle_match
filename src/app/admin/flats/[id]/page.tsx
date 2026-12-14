import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { BlockDatesForm } from "@/components/BlockDatesForm";
import { getBlockedDates, getFeatures, getPrice, getUnit } from "@/lib/data";
import { formatDateRange } from "@/lib/format";
import { FactsEditor } from "./FactsEditor";
import { PriceEditor } from "./PriceEditor";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  return { title: getUnit((await params).id)?.name ?? "Flat" };
}

export default async function AdminFlatPage({ params }: Props) {
  const unit = getUnit((await params).id);
  if (!unit) notFound();
  const t = await getTranslations("admin");
  const nightly = getPrice(unit.id, "nightly")!;
  const monthly = getPrice(unit.id, "monthly")!;

  return (
    <div className="stack-lg">
      <div>
        <Link href="/admin/flats" className="lm-btn lm-btn--ghost">← {t("flats")}</Link>
        <h1>{unit.name}, {unit.tagline}</h1>
        <p className="muted">Sleeps {unit.maxGuests} · {unit.sizeSqFt} sq ft · {unit.floor}</p>
      </div>
      <div className="grid-2">
        <section className="lm-card card">
          <PriceEditor nightly={nightly.amount} monthly={monthly.amount} deposit={monthly.deposit ?? 0} />
        </section>
        <section className="lm-card card stack">
          <BlockDatesForm unitId={unit.id} />
          <div>
            <h3 style={{ marginBottom: 8 }}>Blocked now</h3>
            {getBlockedDates(unit.id).length === 0 && <p className="small muted">No blocked dates.</p>}
            {getBlockedDates(unit.id).map((b) => (
              <div className="kv" key={b.from}><span>{formatDateRange(b.from, b.to)}</span><span>{b.reason}</span></div>
            ))}
          </div>
        </section>
      </div>
      <section className="lm-card card">
        <FactsEditor facts={getFeatures(unit.id)} />
      </section>
    </div>
  );
}
