# Security Notes

## Scope

GierkoClicker is a static client-side game. The browser receives `index.html`, `src/script.js`, and `src/style.css`, so players can inspect and modify the code with normal browser tools. It is not possible to provide server-grade anti-cheat protection without moving authoritative game state to a backend.

## Protections Included

- a restrictive Content Security Policy in `index.html`;
- no third-party scripts or remote runtime dependencies;
- validation and clamping of numbers, flags, enum values, event keys, and region data when loading saves;
- a versioned local save envelope with an integrity checksum;
- graceful rejection of malformed or corrupted saves instead of executing their contents.

## Limitations

The local checksum is deliberately described as an integrity check. Because its algorithm ships to the browser, a determined player can reproduce it after changing a save. It prevents accidental corruption, not deliberate cheating.

For leaderboards, shared progression, purchases, or competitive play, keep authoritative values on a server and validate every reward and transaction there. Never trust a client-provided score.

## Reporting

Please report reproducible security problems privately to the repository maintainer before publishing exploit details.
