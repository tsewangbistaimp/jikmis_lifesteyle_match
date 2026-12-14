import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { FlatPhoto } from "@/components/FlatPhoto";
import { getFeatures, getPrice, getProblems, getUnits } from "@/lib/data";
import { npr } from "@/lib/format";

export const metadata: Metadata = { title: "Flats" };

export default async function AdminFlatsPage() {
  const t = await getTranslations();
  return (
    <div className="stack-lg">
      <div className="page-head" style={{ marginBottom: 0 }}>
        <div>
          <h1>{t("admin.flats")}</h1>
          <p>Prices, blocked dates and listing facts for each flat.</p>
        </div>
      </div>
      <div className="grid-4">
        {getUnits().map((u) => {
          const unknown = getFeatures(u.id).filter((f) => f.dataStatus === "unknown").length;
          const problem = getProblems().find((p) => p.unitId === u.id && p.status === "open");
          return (
            <Link key={u.id} href={`/admin/flats/${u.id}`} className="lm-card flat-card">
              <FlatPhoto hue={u.photoHue} label={u.name} />
              <div className="body">
                <h3>{u.name}</h3>
                <span className="small muted">{u.tagline}</span>
                <span className="small">{npr(getPrice(u.id, "nightly")!.amount)} {t("common.perNight")} · {npr(getPrice(u.id, "monthly")!.amount)} {t("common.perMonth")}</span>
                <div className="row" style={{ gap: 6 }}>
                  {unknown > 0 ? <span className="status status--warn">{unknown} unknown fact{unknown > 1 ? "s" : ""}</span> : <span className="status status--good">All facts checked</span>}
                  {problem && <span className="status status--bad">Problem open</span>}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
      <p className="micro muted">Every 90 days you confirm price and availability. Facts you do not confirm drop to &quot;unknown&quot;.</p>
    </div>
  );
}
