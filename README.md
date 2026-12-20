# OpenBonkDS

**December 20, 2026 · Private preview for AYN Thor**

OpenBonkDS puts OpenBonk’s fight on the upper display and gives the map, upgrades and run stats a touchscreen of their own. The latest tested build adds adaptive rendering for large crowds and a **Last run** recap you can open after the game closes.

| Green Forest | Run results |
| :---: | :---: |
| [![Fox entering Green Forest above the map with chests and shrines](shots/forest.png)](shots/forest.png) | [![Damage and quest results above Firestaff details on the touchscreen](shots/results.png)](shots/results.png) |
| The arrow follows your character’s facing. | Inspect your gear alongside the final damage totals. |

These are paired screenshots from test runs on an AYN Thor. Open [index.html](index.html) locally for the interactive gallery, or [browse all five captures](NOTES.md#paired-captures) here.

## Try the lower screen

| During play | What to do |
| --- | --- |
| Find a landmark | Drag to pan, pinch to zoom and double-tap to resume following. Tap a marker to check its distance. |
| Compare upgrades | Select **Compare**, highlight two choices, then return to the offers to choose one. |
| Check a build | Open **Run** to inspect gear, damage and buffs. |
| Track a quest | Open **Quest log** and tap a quest to track it. The run continues in the background. |
| Manage busy fights | Choose **Auto** or **Fixed** under **Run → Layout → Swarm resolution**. Auto can lower the upper resolution while keeping the map sharp. |

## Progress and availability

**Last run** is a read-only record. **Suspend** depends on Android keeping the game process alive. A recap cannot reload the world after the process ends.

OpenBonkDS holds Steam uploads when separate local progress would be left behind. Steam history is a local reference. The Android build does not submit Steam achievements.

This private preview documents an Android build based on OpenBonk 0.1.45-beta. It contains screenshots and a static site. Game files, extracted artwork, installers, profiles and backups stay outside this folder.

## Past update additions

- Touchscreen map with waypoint distances and enemy warnings.
- Six-button pause menu, gear inspection and upgrade comparisons.
- Quest tracking and a breakdown of damage by weapon.

[Full private build notes and paired captures](NOTES.md)
