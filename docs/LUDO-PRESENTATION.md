# Ludo presentation refresh

Released **3.17.2 / 2026-11-13-ludo-animation-1** on16November2026 after explicit push/deploy authorization. Deployment94e85647-abb9-4988-8d39-ce4be7a32597. This document supersedes the earlier CSS/sprite-only and optional-anime drafts. Future publication requires a new instruction.

## Presentation

- White paths and four player colors, centered home sockets, elevated diagonal board (45-degree desktop / 40-degree mobile tilt) and readable controls outside the perspective plane.
- Actual volumetric little-person pawns: procedural head, face, hair, limbs, clothes and pedestal meshes with lighting, highlights and cast shadows. Character variations use a stable hash of seat ID and pawn index; no anime mode, toggle or stored preference. Colors still identify the player.
- Public `lastRoll={id,playerId,value}` preserves the confirmed die even when no legal move advances the turn. New rounds reset it; older rooms fall back to active dice. The pips and number appear on the board toolbar and action panel. Dice randomness and rules are unchanged.
- Move paths hop through board cells; captures return to base; finish/victory effects are bounded. Hover/keyboard focus display the legal route and destination ghost. Safe-star badges and a gentle bob identify protected pieces. Shared-cell pieces spread and shrink inside their cell.

## Rendering and lifecycle

`browser/ludo-scene.js` uses Three.js 0.180.0 (MIT), bundled locally into `public/ludo-3d.js`. One WebGL context per page, shared geometries/materials, capped 1.75 pixel ratio and 1024 shadow map. Rendering stops while hidden; idle scenes render once unless a safe-piece bob is active. Animated frames are capped around30fps. Reduced-motion settings snap moves and stop bobbing. Resize recomputes the projection. Room/context changes and leave remove scene pawns, ghost and transient effects; repeated draws reuse bounded resources. Public effects use no private information.

The camera projection follows the CSS board matrix; feet, shadow plane and target markers use the same cell coordinates. Raycast selection redirects visible models to native labelled pawn buttons; keyboard/action-panel controls remain available. State redraws reattach the canvas and preserve ongoing motion without replaying old revisions. First attachment/recovery does not animate historical moves. Native server validation remains authoritative.

If WebGL is unavailable/lost, labelled controls and a compressed figure atlas remain usable. The fallback atlas is480×360 alpha WebP,44,958bytes, generated from the earlier approved character artwork. No cancelled anime portrait or master image ships. No runtime CDN request is needed.

## Build

Install locked dependencies with `npm ci`. `npm run build:ludo-3d` regenerates the minified bundle and includes the Three.js MIT license. `npm run build:cloudflare` also regenerates it before assembling public assets. Three.js is a build dependency; the self-contained generated bundle is served only by Ludo. Other games keep their existing renderers. No account, settlement, storage identity or game-rule change.

## Verification and limits

Changed JavaScript syntax and13-game Cloudflare build checked. A private synthetic browser fixture rendered actual WebGL models/cast shadows, different camera angles, home positions, pawn selection/target and movement/capture state changes. At320px document width stayed320px with one real canvas and no anime control. Default-size home view and earlier Dark/Light views reviewed; no browser warning/error observed in the final preview. Viewport override restored. Private preview3064 is loopback only and does not connect to game rooms/accounts/cloud.

Earlier presentation review covered dice pips, focus/safe markers, capture/finish and reduced-motion examples. Those are bounded synthetic authoring checks, not automated regression, a full played match, production-room verification, cross-device GPU/performance coverage or exhaustive timing proof. Context-loss fallback and stacked-pawn offsets have source guards, not comprehensive hardware-failure validation. Private review pages/scripts, generated masters, runtime data and screenshot evidence are excluded from canonical production assets. No cloud request/restart/push/deployment was performed.

## Release verification — 16 November2026

Canonical build/syntax/whitespace and Wrangler dry-run passed157assets/434.13KiB Worker/gzip121.10KiB. Public health confirms newbuild/13games; six changed assets match build byte-for-byte, hub/Ludo/Mahjong/Poker/account-me returned200. Source4fb10a7 pushed to personal remote and independently matched. No production gameplay or room/account changes were made. Existing bindings/migrations/secrets preserved.
