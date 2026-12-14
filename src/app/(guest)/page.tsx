import Link from "next/link";
import { useTranslations } from "next-intl";
import { FlatPhoto } from "@/components/FlatPhoto";
import { SearchForm } from "@/components/SearchForm";
import { getPrice, getUnits } from "@/lib/data";
import { npr } from "@/lib/format";

// Guest journey step 1: open the website, choose a language, start a search.
export default function HomePage() {
  const t = useTranslations();
  const units = getUnits();

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="lm-kicker">{t("home.kicker")}</p>
            <h1>{t("home.title")}</h1>
            <p>{t("home.subtitle")}</p>
          </div>
          <div className="lm-card search-card">
            <h2>{t("home.searchTitle")}</h2>
            <SearchForm compact />
          </div>
        </div>
      </section>

      <section className="container page stack-lg">
        <div>
          <h2 className="section-title">{t("home.flatsTitle")}</h2>
          <div className="grid-4">
            {units.map((u) => (
              <Link key={u.id} href={`/flats/${u.id}`} className="lm-card flat-card">
                <FlatPhoto hue={u.photoHue} label={`${u.name}, ${u.tagline}`} />
                <div className="body">
                  <h3>{u.name}</h3>
                  <span className="muted small">{u.tagline} · sleeps {u.maxGuests}</span>
                  <span className="price">
                    {npr(getPrice(u.id, "nightly")!.amount)} {t("common.perNight")}
                  </span>
                  <span className="muted small">
                    or {npr(getPrice(u.id, "monthly")!.amount)} {t("common.perMonth")}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="micro muted" style={{ marginTop: 12 }}>Sample prices until the real prices are confirmed.</p>
        </div>

        <div className="grid-3">
          <div className="lm-card card stack">
            <p className="lm-kicker">{t("home.tourists")}</p>
            <p>Book by the night, a short walk from the stupa. Pay now with eSewa or pay on arrival in cash or by bank transfer.</p>
          </div>
          <div className="lm-card card stack">
            <p className="lm-kicker">{t("home.workers")}</p>
            <p>Rent by the month. Add your office and see the estimated travel time, Wi-Fi and the full monthly cost before you book.</p>
          </div>
          <div className="lm-card card stack">
            <p className="lm-kicker">{t("home.families")}</p>
            <p>Two-bedroom flat with a full kitchen and parking. See the nearest school, clinic and market on the map.</p>
          </div>
        </div>

        <div className="panel">
          <h2 className="section-title">{t("home.howTitle")}</h2>
          <ol className="grid-4" style={{ paddingLeft: 20, margin: 0, columnGap: 40 }}>
            <li>Choose nightly or monthly, your dates and budget.</li>
            <li>See each free flat with a match score and the reasons for it.</li>
            <li>Sign in with your phone or email and book.</li>
            <li>Get an SMS and email confirmation, and a reminder the day before.</li>
          </ol>
        </div>
      </section>
    </>
  );
}
