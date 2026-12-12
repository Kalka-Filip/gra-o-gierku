# Project Architecture

## Active Build

The repository runs the root `index.html`. It loads:

- `src/style.css` for the visual layer and responsive layout;
- `src/script.js` for game state, mechanics, interface updates, language switching, and local saves.

The project is intentionally dependency-free. It is a static HTML, CSS, and JavaScript site that can be hosted directly on GitHub Pages.

## Language System

Polish is the canonical text used by the game state. `src/script.js` translates static text nodes and runtime messages into English when the player selects `EN`. The choice is stored separately from the game save under `gierkoclickerLanguage`.

When adding a visible message:

1. keep its Polish source text as the canonical value;
2. add the English value to `TRANSLATIONS`;
3. pass runtime messages through `translateText()` before assigning them to the DOM.

## Save System

Progress is stored locally under `gierkoclickerSave`. New saves use a versioned envelope containing a payload and checksum. Loading validates numeric ranges, booleans, enum values, region data, and event keys. Older unwrapped saves remain readable for migration.

The checksum is an integrity and corruption check, not a cryptographic anti-cheat boundary. A browser game cannot keep client-side state secret from its player.

## Archive

Historical snapshots are kept under `archive/`. The archive root and each version folder have an English README describing their purpose and contents. Supporting handover material belongs in a version's `docs/` folder. These snapshots are reference material and are not linked by the active build. Current changes belong in `index.html` and `src/`.

## Development Rules

New mechanics should have:

1. a visible state in the interface;
2. a meaningful effect on the economy or player decisions;
3. save and reset handling;
4. locked, active, and completed states where appropriate;
5. Polish and English text coverage.
