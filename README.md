# GierkoClicker

GierkoClicker is a desktop-first browser idle game about managing a planned economy, expanding regions, balancing public stability, and making difficult political decisions.

The project is Polish-made. The game interface supports both Polish and English, with the selected language remembered in the browser.

## Current Release

The main branch contains **version 1.5, Grand Plan**.

The playable build is the root `index.html`. The current source code lives in `src/`.

## Features

- six-region development map with villages, cities, factories, state farms, warehouses, shops, and Pewex stores;
- idle income and manual clicking with workers, farmers, tractors, mines, steelworks, cars, and housing;
- tax policy with a trade-off between income and strike risk;
- scheduled tribute payments to the Eastern bloc;
- strikes, industrial smog, social stability, queues, and time-limited decisions;
- five-year plan goals with rewards;
- diplomacy with the Western bloc, trade relations, technology treaties, and credit;
- Western currency unlocked through Pewex stores;
- prestige progression and historical leadership upgrades;
- Polish and English interface languages;
- local browser save with validation and corruption detection.

## Run Locally

The game has no build step, package manager, runtime dependency, or external service. Open `index.html` in a browser to play it.

For local development, use any static file server provided by your editor or operating system. GitHub Pages serves the same root file automatically after the workflow is enabled.

## Repository Layout

```text
index.html                 Main GitHub Pages entry point
src/script.js              Game state, mechanics, saves, and translations
src/style.css              Desktop-first interface and responsive layout
assets/screenshots/        Project screenshots and visual materials
docs/ARCHITECTURE.md       Technical structure and development notes
SECURITY.md                Security model and deployment guidance
archive/                   Historical snapshots kept for reference
.github/workflows/         GitHub Pages deployment workflow
```

The folders inside `archive/` are not active builds. New features and fixes belong in the root entry point and `src/`.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the repository as a static GitHub Pages site. In the repository settings, set Pages to use the GitHub Actions source if it is not already selected.

## Save Data and Security

Progress is stored locally under the `gierkoclickerSave` key. The current save format validates numbers, flags, region data, and an integrity checksum before loading.

This is a static client-side game, so the browser must receive the JavaScript. No client-only game can make its code impossible to inspect or prevent a determined player from changing local values. The implemented checks protect against accidental corruption and malformed saves; competitive or server-authoritative anti-cheat would require a backend. See [`SECURITY.md`](SECURITY.md).

## Historical Versions

- `archive/1.0` contains the original clicker;
- `archive/1.1betatest` contains the earlier Gemini test build;
- `archive/1.5` contains the previous standalone snapshot of the Grand Plan release.

## Contributing

Keep the game playable as a static site, preserve both interface languages, and update the changelog when a public-facing mechanic changes.
