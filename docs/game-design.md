# Game Design — Làng Lươn

## Vision
A small, replayable Vietnamese folklore 8-bit pixel strategy game. Players are invited to Bá Hộ Lộc's mansion in the fictional village Đông Phúc. They must negotiate and choose whether to keep promises or betray an opponent.

## Sprint 1 game rules (locked)
- Six players: one human Mèo Mun and five independent bots. Solo gameplay is the initial deliverable.
- Exactly ten simultaneous rounds. Three pairings each round. Every pair meets twice; the second set of five rounds repeats the first.
- The **payoff matrix is always public** before the human locks an action. Every cell shows human payoff first, opponent payoff second.
- Fixed H for each full match, H integer 1 to 6, selected before entering the banquet.
- Original stage payoff from The Trust Garden: for actions C/D and x=1 for D, y=1 for opponent D, player payoff is round(H*(8+2*x-y)^2/9 - 10*x). Both sides use symmetric payoff.
- Exact 5 approved Sprint 5.1 bot rules; local-only adaptation from completed public history, including other guests' history and completed promises.
- Bot choices and nonbinding promises are committed before the human's turn. Current hidden bot actions are never displayed before reveal.
- Player locks one nonbinding promise (C/D/none), then an action (C/D). All three pairs resolve simultaneously. Current totals and revealed history are public afterward.
- Winner = largest cumulative payoff after ten rounds, ties retained as equal ranks.
- Preserve the semantics of C/D rather than silently changing underlying economic payoff or bot policy.

## UI labels
C = Giữ chữ tín; D = Lật kèo. H = Thời vận làm ăn. Payoff = Bảng lợi tức. Currency uses **đồng** as a narrative game point, not actual money.

## Characters
0 Mèo Mun = user; 1 Cô Thỏ = Luna; 2 Thầy Ếch = Pip; 3 Cáo Chín = Nori; 4 Ông Gấu = Rex; 5 Chú Trúc = Kiko. Bá Hộ Lộc is narrator (not a sixth AI opponent, not a strategy participant).

## Limitations
Sprint 1 is local/solo in the browser. No backend account, multiplayer, persistent economy, timer, or commissioned pixel art. UI staging uses Phaser 3 procedural pixel graphics. Environments H=1..6 do **not** all have strict Prisoner's Dilemma incentives; UI must not claim otherwise.

## Source
Game economy and bot policy ported from https://github.com/PhuocTri1603/trust-game:
- backend/app/game_engine.py
- backend/app/party_engine.py
- backend/app/party_bots.py
