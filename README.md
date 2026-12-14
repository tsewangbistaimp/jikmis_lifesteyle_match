# Jikmis LifeMatch · version 1 web UI

The website for booking the 4 Jikmis flats in Boudha, with a Lifestyle Match score for each flat.
This is the **front end only, with sample data**. There is no backend yet: nothing is saved and no payment is taken.
The plan it follows is the project document *Jikmis LifeMatch: Project Document v2*.

## Run it

```bash
npm install
npm run dev        # then open http://localhost:3000
npm run build      # production build, also type-checks
```

Use the **Guest / Staff / Owner** switch in the header to move between the three areas, and **EN / नेपाली** to change language.
The demo runs as if today were **14 December 2026** (`DEMO_TODAY` in `src/lib/mock-data.ts`), so the sample bookings line up.

## What is here

| Area | Pages |
|---|---|
| Guest | `/` home and search · `/search` flats ranked by match score, sliders, map · `/flats/[id]` photos, score breakdown, facts, house rules, map · `/book/[id]` details → eSewa or pay on arrival → confirmation · `/bookings` my bookings, cancel, "was the match accurate?" survey · `/bookings/[id]` receipt · `/sign-in` phone or email code |
| Staff (phone) | `/staff` today's check-ins, check-outs and tasks, record cash or bank payment · `/staff/tasks` cleaning and repairs · `/staff/report` problem report with photo, block the flat |
| Owner and admin | `/admin` dashboard · `/admin/calendar` one calendar for all channels, block dates · `/admin/bookings` + `/admin/bookings/new` add phone or walk-in bookings · `/admin/flats/[id]` prices, blocked dates, verify listing facts · `/admin/payments` paid, unpaid, refunded · `/admin/reports` monthly report, CSV · `/admin/users` staff and roles |

Left out on purpose (version 1 scope): AI assistant, "what if" scenarios, compare screen, Buy, card/Khalti payments, landlord role.

## How the code is organised

```
src/
  app/
    (guest)/      guest website (header + footer layout)
    staff/        phone-first staff pages (bottom tab bar)
    admin/        owner and admin dashboard (sidebar)
    tokens.css    design tokens copied from the prototype (do not edit colours here)
    globals.css   page layout on top of the tokens
  components/     shared pieces: ScoreRing, DataBadge, StatusBadge, FlatPhoto, MapView, SearchForm ...
  lib/
    types.ts      one type per database table (section 10 of the document)
    mock-data.ts  the sample rows; prices are placeholders (NPR 1,500 to 4,000 a night)
    data.ts       read helpers + availability rule; the ONLY file to change for Supabase
    match-score.ts  the Lifestyle Match score (pure function, matches section 7 exactly)
    search.ts     search filters in the URL, hard limits, scoring each flat
  i18n/request.ts language from a cookie (next-intl)
messages/en.json, ne.json  translations; Nepali covers menus, headings and buttons and is a draft
```

## Next steps toward the real app

1. Create the Supabase project and the tables in `src/lib/types.ts`, with RLS on every table.
2. Replace the functions in `src/lib/data.ts` with Supabase queries; pages do not need to change.
3. Move `matchScore()` into an Edge Function, unchanged.
4. Wire actions that now only change local state (check-in, record payment, block dates, add booking, save prices) to Supabase.
5. Add eSewa ePay v2, the SMS gateway (sender JIKMIS) and email behind small backend functions.
6. Replace `FlatPhoto` placeholders with real photos from Supabase Storage.
7. Have a native speaker check `messages/ne.json`.

## Screenshots

See `docs/screenshots/`.
