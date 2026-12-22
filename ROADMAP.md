# Roadmap

This file records current project direction only. It does not reconstruct missing historical plans.

## December 21, 2026 status

**Public:** Floors 1–3 are playable. Floor 4 is not unlocked for public play.

**Floor 4 QA only.** The new-game crash, quest return credit, and Wrong Map recovery are fixed ([#1](https://github.com/mirpkered/why-is-there-a-hole-in-the-middle-of-town/pull/1), [#2](https://github.com/mirpkered/why-is-there-a-hole-in-the-middle-of-town/pull/2), [#3](https://github.com/mirpkered/why-is-there-a-hole-in-the-middle-of-town/pull/3)). Survey leads help players discover quests ([#4](https://github.com/mirpkered/why-is-there-a-hole-in-the-middle-of-town/pull/4)), and one optional tonic alcove is available ([#5](https://github.com/mirpkered/why-is-there-a-hole-in-the-middle-of-town/pull/5)).

**Before unlock.** Run a natural Floor 4 expedition on a physical iPhone and review quest discovery, survivability, and how much the tonic helps. Floors 5–7 are not authored.

## Currently playable

- Static GitHub Pages game with four classes and three playable procedural dungeon floors.
- Exploration, separated battle scenes, twelve monsters, level-based attack pools, status effects, loot, equipment, quests, merchants, market cycles, Inn events, achievements, and local saves.
- Compact town services, paired hand-drawn enemy/Town/prop art, player-performed dungeon and battle music, QA mode, and automated preflight.
- Separate, data-driven exploration/battle background registries with deterministic room variant selection and CSS fallback.
- Shared art resolution, screen presentation metadata, and generated art/audio inventories.

## Next

- Add user-drawn NPC, item, landmark, and room-prop art through the existing art registries.
- Add authored exploration and battle background variants independently as images become available.
- Add authored content to the existing quests, events, room, and monster systems while keeping mobile readability and deterministic QA.
- Continue device checks for iOS audio session behavior, safe-area layouts, and touch interactions as content changes.
- Floors 4–7 have a QA-only Old Foundations readiness configuration; normal play remains capped at Floor 3. See [Floor 4–7 Readiness](docs/FLOOR_4_7_READINESS.md) for release gates and current simulation results.
- Floor 4 preparation now includes its own 12-monster encounter weighting, six depth-limited events, two depth-gated quest chains, Old Foundations room descriptions, Nell follow-ups, and a one-time Town return reaction. It remains locked pending a full expedition/economy/mobile playtest.

## Later

- Additional location-music recordings supplied by the user; some service pools remain intentionally empty.

## Intentionally deferred

- Public Floors 4–7 release until each floor has authored content and passes its staged release checks; backend/cloud saves, multiplayer, crafting, durability, pets, bosses, procedural live quests, and framework migration.
- Final town/NPC/item/landmark art not yet supplied by the user.
