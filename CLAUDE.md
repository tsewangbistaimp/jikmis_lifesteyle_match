# Notes for Claude working on this repo

- Next.js 16 App Router, TypeScript, plain CSS. No Tailwind. Page params and searchParams are Promises (`await params`).
- Styles: colours, fonts and `.lm-*` components come from `src/app/tokens.css` (the prototype's design tokens). Add layout classes to `src/app/globals.css`; do not hard-code colours.
- Data: pages read only through `src/lib/data.ts` and `src/lib/search.ts`. Sample rows live in `src/lib/mock-data.ts`. Keep it that way so Supabase can replace `data.ts` alone.
- Never hard-code "Boudha", "4 flats" or "Jikmis" in logic: every property belongs to an organization (project document rule).
- Match score rules are in `src/lib/match-score.ts` and must follow section 7 of the project document (unknown facts = 50, top 2 reasons for, 1 to 2 against, no scoring on religion, caste, ethnicity or gender).
- Translations: every heading, menu item and button text goes in both `messages/en.json` and `messages/ne.json`.
- Check with `npm run build` (it also type-checks).
