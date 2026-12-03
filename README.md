# Cockburn Super Clinic Pharmacy website

A new website for Cockburn Super Clinic Pharmacy, Ground Floor, Unit 2, 11 Wentworth Parade, Success WA 6164.

Built with Next.js and Tailwind CSS and exported as a static site. The build is plain HTML, CSS and images, so it can be hosted anywhere (Vercel, Netlify or ordinary web hosting).

## Pages

| Page | What's on it |
|---|---|
| `/` | Live open/closed status, booking, main services, about, reviews, map and hours |
| `/services` | Every service, grouped, with a jump list |
| `/vaccinations` | Costs, COVID-19 eligibility, pregnancy vaccines, what to bring, booking |
| `/sleep-apnoea` | Sleep testing, CPAP services and aftercare |
| `/health-checks` | Links to trusted risk calculators and symptom checkers |
| `/about` | Nick and Steph, and customer reviews |
| `/contact` | Map, directions, hours, phone, email and fax |

## Editing the content

All business details, hours, services, fees and reviews live in one file: `src/content/site.ts`. Change them there and every page updates.

The content was copied from the old site (csclinicpharmacy.com.au) in November 2026. Have the pharmacy check fees and vaccine eligibility before going live, because these change.

The open/closed status uses Perth time and the hours in `site.ts`. It doesn't know about public holidays, so the site says the pharmacy is closed on WA public holidays.

## Development

```bash
npm install
npm run dev        # http://localhost:3000
```

Checks before deploying:

```bash
npm run lint
npm run typecheck
npm run build      # writes the static site to out/
```

## Deploying

On Vercel, import the repo and keep the default Next.js settings. For other hosts, run `npm run build` and upload the contents of `out/`.

Search engines are told not to index the site (a noindex tag and a robots.txt that blocks crawling), so previews don't compete with the pharmacy's current site. When it replaces the real site, set the environment variable `NEXT_PUBLIC_ALLOW_INDEXING=true` and rebuild.
