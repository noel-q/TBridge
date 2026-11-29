<div align="center">
  <img src="./assets/tbridge-banner-1280x320.png" alt="TimeBridge: same moment, different cities" width="100%" />
</div>

<br>

<img src="https://img.shields.io/badge/noel--quadri-apps--tools-0F6E56?style=flat-square&labelColor=0B3D2E" alt="apps-tools" />

TimeBridge (TBridge) is a small frontend-only timezone converter for comparing one source date and time across multiple destination cities. It uses IANA timezone IDs and Luxon for DST-aware conversion, with a bundled local city index for fast search.

![TimeBridge timezone converter preview](docs/assets/tbridge-screenshot.png)

## Overview

The app is designed as a focused productivity utility: choose a source date, time, and timezone, add destination cities, then copy or share the resulting conversion. There is no backend, database, authentication, or runtime API.

## Features

- DST-aware timezone conversion using Luxon
- IANA timezone IDs as the source of truth
- Offline city search with all world capitals and selected major secondary cities
- Curated source timezone dropdown
- Multiple destination cities
- Source row plus compact result rows
- Previous/next day indicators
- 12h and 24h display modes
- Copy results as plain text
- Shareable URL state
- Notices for times that fall in a DST gap or overlap
- Responsive light, dark and system themes
- Keyboard shortcuts with visible key hints: `/` add a city, `⌫` remove the last one, `H` 12 or 24 hour, `T` theme, `C` copy results, `S` share link, arrow keys and Return in both searches
- Self-hosted fonts, no analytics, no cookies, no third-party requests

## Tech Stack

| Tool | Purpose |
| --- | --- |
| Vite | Build tool and dev server |
| React | UI framework |
| TypeScript | Strict application types |
| Quiet | Noel's design system: generated tokens in `src/styles/quiet-tokens.css`, styles in `src/styles/app.css` |
| Instrument Sans, JetBrains Mono | Self-hosted fonts via Fontsource |
| Phosphor Icons | Icons (Regular) |
| Luxon | Timezone conversion and formatting |
| Vitest | Unit tests |

## Architecture

TBridge is a static browser app.

- `src/data/timezones.ts` contains primary timezone options and search helpers.
- `src/data/sourceTimezones.ts` contains the curated source dropdown list.
- `src/data/cityIndex.ts` contains the offline city index used by destination search.
- `src/utils/conversion.ts` handles Luxon conversion and formatting.
- `src/hooks/useUrlState.ts` serializes app state into the URL.
- `src/components/` contains the UI.
- `src/styles/quiet-tokens.css` is generated from Quiet's `tokens.json` by `node tools/gen-quiet-tokens.mjs` (accent: tide). Do not edit it by hand; regenerate when Quiet changes. Design rules: the quiet-design skill.

All timezone calculations happen in the browser. The app does not manually calculate offsets.

## Offline City Index

The destination search uses a local city index rather than a runtime geocoding API. V1 includes all world capitals, selected major secondary cities, ranking metadata, aliases, and IANA timezone mappings.

Search prioritizes exact city matches, then starts-with matches, then broader matches. Capital and major city priorities help keep ambiguous results useful.

Future versions may generate the index from GeoNames or a similar open dataset.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Testing

```bash
npm test
```

The test suite covers core conversion behavior, city search resolution, source dropdown constraints, and important ranking cases.

## Production Build

```bash
npm run build
```

The static build is written to `dist/`.

## Roadmap

v1.0.0 is released and [live](https://tbridge.noel-q.dev). Post-release:

- Optional repeatable city index build pipeline
- Broader manual browser and mobile QA

## Signature

TBridge hides one small signature, as every Quiet product does. Hover, focus or click the version in the footer: a small ember square settles into place and the line "Made quietly by Noel." appears (announced politely to screen readers). The browser console prints one friendly line for developers. It uses no network or storage, respects Reduce Motion and never appears in copied results or shared links. Code: `src/components/Signature.tsx`. Keep it through rewrites.

## Case study

This project is documented with honest readiness signals (tests, docs, CI)
at [noel-q.dev](https://noel-q.dev/projects/timebridge).

## License

[MIT](./LICENSE)

---

<div align="center">
  <sub>noel-q · part of the <a href="https://www.linkedin.com/in/noelquadri2001">Noel Quadri</a> portfolio</sub>
</div>
