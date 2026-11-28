# Angka Indonesia — National Statistics of Indonesia

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/HadiSH304/best-national-statistics-site-entry/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/HadiSH304/best-national-statistics-site-entry/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

An independent national statistics site for Indonesia, built for the
[make.fun "Make the best national statistics site" competition](https://make.fun/c/best-national-statistics-site-20261126-0539).

## What it is

A working statistics portal — dashboard, population, economy, prices,
employment, trade, a 38-province explorer and a methodology page — with real
figures from **BPS — Statistics Indonesia**, each carrying its source and
reference period:

- **Population:** 284.44 million (mid-2025)
- **GDP:** Rp 22,139 trillion, growth 5.03%, GDP per capita US$ 4,960 (2024)
- **Inflation:** 1.57% year on year, December 2024
- **Unemployment:** 4.85%, August 2025; poverty 8.47%, March 2025
- **Trade:** exports US$ 264.70 billion, surplus US$ 31.04 billion (2024)
- **Provinces:** all 38, with population, area and density — searchable, filterable, sortable

Charts are drawn in code on canvas from the embedded datasets; the province
table sorts, filters and searches; the economy page switches its chart
between GDP growth and inflation. Everything runs offline from static files —
no network requests at runtime.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

## Layout

- `app/index.html` — page shell and navigation
- `app/style.css` — the whole design, one palette, no webfonts
- `app/data.js` — every dataset, with sources
- `app/charts.js` — canvas bar, line and horizontal-bar charts
- `app/views.js` — one render function per page, plus the province explorer
- `app/main.js` — hash router
- `main.ts` — the make.fun hand-in program
- `screenshots/` — renders of the site running in a browser
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## Sources

Every figure is checked against its official publisher before it is printed;
the full list is on the site's Sources page. Nothing on the site is
estimated or invented, and no figure without a verifiable source is shown.

## License

MIT — see [LICENSE](LICENSE).
