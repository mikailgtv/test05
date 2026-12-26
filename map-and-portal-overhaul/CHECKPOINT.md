# Emberwatch — continuation checkpoint (Map & Rift overhaul)

Source of truth: this project. `npm install && npm run build` → `dist/index.html`
(single self-contained file). Entry: `src/main.tsx` → `src/game/emberwatch.js`.

## Done
- Two rifts only: `rift_w1` (x=-600) and `rift_e1` (x=3800). Old ids
  (`rift_w2/w3/e2/e3/abyss`) alias onto them (`riftIdFor`).
- World x range `-900…4100`; `castleX` stays 1600 (saves stay valid, version 3).
- `src/game/world/zones.js` bounds, forest/corruption gradient, `marchHaste`
- `src/game/world/portals.js` gate art; 7 growth steps, full at night 10
- `src/game/world/wilds.js` ridge, parallax forests, banks, trail, groves, foreground
- Emerging demons step out of the gate.
- Previous session's art module (old CDN loader) is now local:
  `artModule.js` + `visuals.js`. The loader's gallery / old-new toggle was dropped.

## Verified (headless Chromium)
- 7 siege types on old vs new build: all spawns within 30px of a gate, all reach
  the castle, no console errors. First arrival is ~4–6 s later than before.
- Old-build mid-siege boss save loads; new save round-trips.
- Knight and camera stop at the world edges.

## Not verified / open
- No real-device or human play-test; balance with the longer knight travel
  (~26 s centre → edge running) is untested.
- Scenery is decorative: no new colliders (the game is a single 1-D lane).
- Debug handle `window.__emberwatchGame` is left in for testing.
