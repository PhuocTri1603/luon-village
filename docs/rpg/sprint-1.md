# RPG Sprint 1 — World & Movement
Implemented on rpg-development only. Separate rpg.html entry, 40×30 tiles, 32 px tile, procedural houses, pond, trees, paths, landmark labels, reused Mèo Mun sprite, keyboard and touch movement, camera follow, solid obstacles and map boundary. No NPC interaction, quests, scene transitions or save yet. Existing game remains at index.html. CI runs on RPG branch; production Pages stays main. Local preview: npm install; npm run dev; open /rpg.html. Build preview: npm run build; npm run preview; open /rpg.html. Acceptance: CI green, desktop/mobile movement, camera, collisions, legacy game unchanged. Manual playtest pending. Map layout and speed provisional.

2026-12-23: owner confirmed all eight manual checks. CI 51311534685 failed TS2488/TS7006 in touch input; tests/build skipped. Fixed via Array.from in Sprint 2 commit; technical acceptance pending green CI.

Accepted 2026-12-23: owner manual 8/8; corrected implementation CI 51311879513 success at e2876f7. Sprint 2 manual acceptance remains pending.
