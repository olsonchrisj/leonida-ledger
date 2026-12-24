# Maintaining Leonida Ledger

`index.html` is the whole app: styles, data and code in one file. Edit it directly.

## Where the data lives (search for these in index.html)

| Array / helper | What it holds |
|---|---|
| `CH`, `MIS` | Chapters, points of no return, story missions in order |
| `I(ch, area, kind, title, text, {m,f,n,sp})` | Chapter rows (collectibles, jobs, gear, cars, tips) |
| `G(class, title, source, where, text, stats, {...})` | Unique guns |
| `C(group, title, where, text, stats, {...})` | Cars and garages |
| `E(title, where, how, reward, {...})` | Secrets and Easter eggs |
| `L(group, title, where, how, {...})` | Looks: hair, magazines, famous outfits |
| `O(group, title, where, what, {r, m, link, sf})` | Optional tab: side jobs and random events |
| `P(group, title, where, how, {...})` | 100% item lists (meditation, magazines, underwater, etc.) |
| `B(title, stats, where, how, {...})` | Permanent stat boosts (Plan tab) |
| `TIERS`, `MONEY_STEPS`, `EARNERS` | Plan tab money data |
| `MOV` (`M()`) | Movie cars sub-tab on Cars: groups in `MOVG`; `link` = a Cars row title it shares a tick with; `MOV_NONE` and `MOV_TIPS` are the reference lists |
| `BP`, `TOUGH`, `ARMORED_NOKEEP`, `BP_TIPS` | Bulletproof filter on Cars: `BP` maps a Cars row title to what is protected; `TOUGH` lists durable cars that are not bulletproof |
| `BF`, `BTABS`, `BTPL` | Build planner (Cars > Builds): `BF` lists the mod shop fields by menu tab with low-end guide prices; `BTPL` holds the movie build templates. Saved builds are in `S.builds` and in the backup code |
| `CAR_TYPE` | Vehicle type for the Cars type filter, keyed by row title (Cars, story vehicles and Movie cars). Give every new vehicle row a type |
| `PARTS` | Steps of multi-part side quests and builds, keyed by row title |
| `SAME` | Pairs of row ids that are the same thing in two lists, so one tick checks both. Add a pair whenever you add a row that repeats one in another tab under a different title |
| `PCT`, `SNF` | 100% checklist counters, Strangers & Freaks |
| `DISAGREE`, `SOURCES` | Notes tab |

Flags in the options object: `m` = missable (last chance text), `f:'s'` = one source, `f:'d'` = sources differ, `f:'b'` = my own build, `n` = note, `sp` = spoiler text, `link` = title of a row elsewhere so both share one tick.

## Rules

- **Never rename or delete an existing row's title.** Ticks are stored by an id made from the title; renaming loses the user's progress. Fix text, add notes, or add a new row instead.
- Write every line in your own words. Short, plain sentences. No copied guide text.
- Flag anything from a single guide with `f:'s'`, and conflicts with `f:'d'` plus a note saying how they differ. Add each guide used to `SOURCES`.
- Put story spoilers in `sp`.
- No Rockstar logos or images.

## Before pushing

1. Bump the cache version on the first line of `sw.js` (`const CACHE='ledger-<new>';`) so phones pick up the update.
2. Update the "Last checked" date in the Notes footer (search for `Last checked`).
3. Run `node tools/check.mjs`. It must print OK.
4. Commit to `main` and push. GitHub Pages redeploys in a minute or two.
