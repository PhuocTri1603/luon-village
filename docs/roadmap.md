# Roadmap — Làng Lươn

| Sprint | Scope | Gate |
|---|---|---|
| 1 | Independent repo; public payoff; 10-round solo game; approved 5 bot policies; procedurally drawn 8-bit scene; basic story; build/test/deploy | **Accepted — 2026-12-05** |
| 2 | Original sprites, animation, improved village pixel art | Implemented; CI and live acceptance pending |
| 2.2 | Living Village: layered courtyard, balanced seats, animation, feedback | **Accepted — 2026-12-05** |
| 3 | Dialogue depth, introductory story scenes | **Accepted — 2026-12-05** |
| 4 | Reveal effects, reactions, celebration art | **Accepted — 2026-12-05** |
| 5 | Story Mode and replay endings | **Accepted — excellent — 2026-12-05** |
| 6 | Reuse Trust Garden FastAPI/WebSocket for multiplayer | Deferred by user; initial code retained |
| 7 | Sound and UX polish | **Accepted — 2026-12-05** |
| 8 | Alpha release and playtesting | Release candidate; CI and browser acceptance pending |

Canonical files only; revise the existing document and use Git history for versions.

Sprint 1 design reference: trust-game approved Party 5.1 strategies and economy; **do not retune** without a specific gameplay decision. New project repo is separate from trust-game. Track CI and GitHub Pages independently; successful frontend deployment does not prove future online backend acceptance.

## Sprint 1 acceptance — 2026-12-05
User explicitly accepted Sprint 1 after live gameplay testing. CI run 47504402281 passed; Pages deployment run 47504672572 succeeded for commit 8ffddeafb5369f88290f66d94a4713dc83ac1eb7. Next: Sprint 2 art and village design. No gameplay changes authorized by this acceptance.

Sprint 2: original vector pixel-grid sprites and icons, village illustration, NPC portraits and reveal expressions. No economic engine changes. Map is an illustrated intro, not a navigable world. Further animation and polish remain possible.

## Sprint 2 rendering verification — 2026-12-05
User confirmed the black guest sprite rendering defect is fixed in the deployed browser game. Rendering fix fd47b67; deployment workflow fix 152d091; CI 47505809714 and Pages run 47505809713 succeeded. This confirms the reported visual defect is resolved; full Sprint 2 acceptance is not separately recorded yet.

## Sprint 2.1 — Procedural art upgrade
User approved code-only original pixel art, no PNG assets. First pass: 64×64 layered character pixels, individual props, shaded palettes, expressions, roof and courtyard detailing. No game rule changes. CI and visual acceptance pending; multi-frame animation and full concept fidelity not yet achieved.

### Round feedback and scenery refinement
All six guests receive actual per-round score labels and opponent-addressed reactions from resolved matches. Smaller 82px characters, procedural bamboo, moonlight and banquet details. CI and browser acceptance pending.

## Sprint 2.2 — Living Village
Code-only scene rebuild with perspective table, six symmetric seats, layered manor, trees, stone tiles and animated fireflies. 96-grid coordinate conversion of existing sprites with blink and arm animation; not a complete hand-redrawn 96px art set. Score holds bright for two seconds after rising; speech tails added. No economy or bot changes. Browser visual acceptance pending.

User explicitly accepted Sprint 2.2 visual quality and authorized Sprint 3 on 2026-12-05. Preserve accepted art.

## Sprint 3
Three skippable opening story beats, character-specific dialogue based on completed encounters and current human promise, host commentary on revealed actions. No changes to economic rules or bot policies. CI and acceptance pending.

User accepted Sprint 3 and authorized Sprint 4 on 2026-12-05.

## Sprint 4
Procedural action cards and coin particles for all six seats after resolution, animated result cards, final winner portraits and festival confetti, including all tied first-place guests. Reduced-motion support; no changes to payoff, bot policies or accepted courtyard. CI and browser acceptance pending.

## Sprint 4 acceptance — 2026-12-05
User explicitly accepted Sprint 4. Game CI run 47508272994: success; Deploy Làng Lươn run 47508272981: success. Next: Sprint 5, pending user authorization. No gameplay changes.

## Sprint 5
Four deterministic narrative endings, chapter labels, relationship and promise counters from completed turns, browser-local ending collection. Narrative only: no payoff, rank or bot changes. CI and acceptance pending.

## Sprint 5 acceptance — 2026-12-05
User explicitly accepted Sprint 5 with excellent evaluation. Deploy Làng Lươn run 47508720462: success; Game CI run 47508720417: success. Alpha 0.5 is the accepted solo baseline. Sprint 6 awaits authorization; preserve economy, bots, story and visuals.

## Sprint 6 initial implementation
Copied Trust Garden party backend into independent service; added chat and mandatory promise. Separate online lobby and result UI, configurable API URL, Render blueprint. Solo baseline preserved. Online Phaser effects and narrative parity, hosting and multi-device acceptance remain pending.

## Solo-first release decision
User requested completing the single-player game before multiplayer. Hide online entry, retain backend and online code for future work. Sprint 6 is deferred, not accepted. Proceed with Sprint 7 solo sound/UX and Sprint 8 solo release/playtesting. No backend hosting required for solo release.

## Sprint 7 — solo sound and UX
Original procedural pentatonic-inspired music and click/reveal/coin/win/loss cues via Web Audio, opt-in audio and persistent volume, pause on hidden tab, tutorial and mobile decision-first ordering, focus outlines. Deferred online initializer disabled. No economy, bot, narrative or scene changes. CI and browser audio/mobile acceptance pending.

## Sprint 7 acceptance — 2026-12-05
User accepted Sprint 7. Game CI 47515275699 and Pages 47515275705 succeeded at 9d2ecc1.

## Sprint 8 — solo release candidate
Alpha 0.8: release documentation, return-to-menu from ending, expanded regression checks across all H and deterministic seeds. No gameplay changes. Multiplayer deferred. Release gate: CI, Pages and manual browser playtesting; see docs/release-checklist.md.
