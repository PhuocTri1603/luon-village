# Làng Lươn — Thiên Hạ Kỳ Cuộc
RPG Sprint 0 | 2026-12-23 | Approved D0.1–D0.8 by owner on 2026-12-23. RPG Sprint 1 authorized.
Baseline: 991059adab825fab32cb88b41db795cd4bba71d8 (Alpha 0.8 candidate; final acceptance not established). Preserve main and existing Pages.

## D0.1 Product vision
Entertainment-first original Vietnamese fantasy, top-down pixel RPG, narrative, puzzles, turn-based strategic encounters. Single-player browser, desktop/mobile. Pokémon exploration and Persona 5 social progression are inspirations only; no copied assets, characters, music or UI. Procedural code-only art/audio. Working title provisional.

## D0.2 Core loop
Explore -> talk/observe -> accept quest -> solve strategic puzzle or encounter -> reveal consequences -> unlock route. Mèo Mun protagonist. Existing banquet is prologue, preserve all six characters, ten rounds, H and five bot policies; original solo mode remains accessible. No mandatory theory lectures.

## D0.3 World and boss curriculum
Prologue Đông Phúc: repeated PD (existing). Chapter 1 Chợ Lươn: Cournot quantity competition. Later candidates Rừng Thề: Stag Hunt; Bến Đò: ultimatum/bargaining; Mỏ Vàng: public goods; Thành Cáo: signaling; Thiên Cơ: dynamic games/mechanism design. Later names and order provisional. Each encounter must specify players, actions, information, timing, payoff, solution concept, victory conditions, retry and narrative consequence. Equilibrium is not automatically victory. No arbitrary stat bonuses to economic payoff. Cournot candidate P=max(0,12-Q), marginal cost 2, integer q 0..10; simultaneous decisions; continuous equilibrium q=10/3 each, integer equilibria include (3,3),(3,4),(4,3). Exact boss policy and win gate pending.

## D0.4 RPG progression
Proposed five traits: wisdom, reputation, observation, negotiation, courage. Unlock information/dialogue/options rather than silently alter payoff. Quest flags and relationships separate from monetary scores. No grinding or real-money purchases in demo. Day/night, inventory, party companions and advanced social simulation deferred until justified. Failure allows retry from encounter checkpoint; no forced permanent loss.

## D0.5 Architecture
Reuse Phaser/TypeScript/Vite, existing economy/bots/art/audio as isolated modules. Proposed src/rpg/{world,dialogue,quests,encounters,save,ui}. World tile grid and collision; scene transitions; deterministic encounter state; per-game rules adapter with validate, legalActions, resolve, terminal, outcome. UI consumes public state only. Local versioned save schema with validation, safe fallback and checkpoint; no backend. Separate RPG entry and preserve legacy solo. No new framework unless needed.

## D0.6 Vertical slice
One village, small walkable map, three interactable NPCs, one quest, one strategic puzzle, banquet prologue, one Cournot boss, ending and local save/load. Target 15–30 minutes provisional. Keyboard and touch. No multiplayer, open world, combat inventory or full seven-boss campaign in demo.

## D0.7 Acceptance
Sprint 0: owner approves D0.1–D0.8; docs committed; main unchanged; no code. Demo: full quest path, collision, dialogue choices, save/reload, retry, accessible controls, no secret action displayed early, payoff fixtures and deterministic tests, legacy regression including 600 matches, CI/build and desktop/mobile manual playtest. No claim of browser validation from CI alone.

## D0.8 Roadmap
RPG 1 world/movement; 2 dialogue/quests; 3 encounter interface; 4 banquet prologue integration; 5 Cournot chapter; 6 progression/save; 7 puzzles/polish; 8 demo release. Each sprint needs acceptance before next. Scope changes recorded here. D0.1–D0.8 accepted; provisional content details remain subject to later sprint design. Sprint 1 implementation authorized.

## Acceptance record
Owner explicitly approved D0.1–D0.8 and authorized World & Movement. Preserve main and legacy game.


## Narrative revision — 2026-12-23
Owner confirmed Minh/Nguyệt rescue journey and dragon-child bosses. Previous Mèo Mun wealth premise, chapter order and banquet-first demo are superseded as campaign direction; retained as historical baseline and optional legacy content. See [narrative design](narrative-design.md) for proposed details. Sprint 4 paused pending narrative approval. Existing technical decisions remain unless explicitly revised.
