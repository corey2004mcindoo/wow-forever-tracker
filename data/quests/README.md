# Quest data

One file per zone, made from [forever-db](https://github.com/foreverfraddons/forever-db) (build 2026-12-23), which merges
[QuestieDB](https://github.com/Questie/QuestieDB), [AllTheThings](https://github.com/ATTWoWAddon/AllTheThings),
[VMaNGOS](https://github.com/vmangos/core), [cMaNGOS](https://github.com/cmangos/classic-db) and
[pfQuest](https://github.com/shagu/pfQuest). Objective numbers also come from QuestieDB.
Quest types (Elite, Dungeon, Raid, PvP) come from [Questie](https://github.com/Questie/Questie).

**The files in this folder are licensed under the GNU GPL v3** (`LICENSE-GPL.txt`). `LICENSE-DATA.txt` lists the sources.

Changed from the source: only quest facts are kept (names, levels, places, targets, order). The game's own quest text is
not included. Repeatable, seasonal, profession and Season of Discovery quests are left out.
