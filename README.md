# Làng Lươn — Tiệc Nhà Phú Hộ

A Vietnamese folklore-inspired, 8-bit social strategy game.

**Sprint 1:** playable solo Party prototype, 6 seats (1 human + 5 bots), 10 simultaneous rounds, transparent payoff matrix, promises and betrayals. Runs in the browser via Phaser 3, TypeScript and Vite.

## Development

```bash
npm install
npm run dev
npm run check
npm test
npm run build
```

Vite serves a local URL after `npm run dev`. GitHub Pages deploy uses `/luon-village/` as the site base.

## Rules

Actions: `C` = Giữ chữ tín, `D` = Lật kèo. H is public and fixed for ten rounds. All six players meet every other player twice. A payoff cell always shows `you / opponent`. Your opponent's current decision remains secret until all decisions are locked.

The original Trust Garden research/game prototype is unchanged. Economic rules and bot strategies are ported from `PhuocTri1603/trust-game` (approved Sprint 5.1). See `docs/game-design.md`.

**Status:** game art is original procedural pixel geometry, not final commissioned sprite assets; online multiplayer and persistent progression are later sprints.
