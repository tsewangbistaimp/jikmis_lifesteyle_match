import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { BlockDatesForm } from "@/components/BlockDatesForm";
import { addDays, dayStatus, getUnits, today } from "@/lib/data";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Calendar" };

const DAYS = 21;
const WEEKDAY = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

// One calendar for every channel: web, phone, WhatsApp and walk-in bookings all show here.
export default async function CalendarPage() {
  const t = await getTranslations("admin");
  const start = addDays(today(), -3);
  const days = Array.from({ length: DAYS }, (_, i) => addDays(start, i));

  return (
    <div className="stack-lg">
      <div className="page-head" style={{ marginBottom: 0 }}>
        <div>
          <h1>{t("calendar")}</h1>
          <p>{formatDate(days[0])} to {formatDate(days[DAYS - 1])}. Hover a day to see the guest.</p>
        </div>
      </div>

      <div className="lm-card card table-wrap">
        <table className="calendar">
          <thead>
            <tr>
              <th />
              {days.map((d) => (
                <th key={d}>
                  {WEEKDAY[new Date(d + "T00:00:00Z").getUTCDay()]}
                  <br />
                  {Number(d.slice(8))}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {getUnits().map((u) => (
              <tr key={u.id}>
                <th className="flat" scope="row">{u.name}</th>
                {days.map((d) => {
                  const s = dayStatus(u.id, d);
                  const cls = `cal-${s.kind}${d === today() ? " cal-today" : ""}`;
                  const label =
                    s.kind === "booked" ? `${u.name}, ${formatDate(d)}: ${s.booking!.guestName} (${s.booking!.ref}, ${s.booking!.channel.replace("_", "-")})`
                    : s.kind === "blocked" ? `${u.name}, ${formatDate(d)}: blocked, ${s.reason}`
                    : `${u.name}, ${formatDate(d)}: free`;
                  return (
                    <td key={d}>
                      <span className={cls} title={label} aria-label={label} />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="legend" style={{ marginTop: 16 }}>
          <span><i className="cal-booked" />Booked</span>
          <span><i className="cal-blocked" />Blocked</span>
          <span><i className="cal-free" />Free</span>
          <span><i className="cal-today" style={{ background: "var(--surface-2)" }} />Today</span>
        </div>
      </div>

      <div className="lm-card card" style={{ maxWidth: 640 }}>
        <BlockDatesForm />
      </div>
    </div>
  );
}
