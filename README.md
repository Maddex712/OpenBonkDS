# OpenBonkDS

**December 20, 2026 · Private work in progress for AYN Thor**

OpenBonkDS keeps combat on the upper display and puts a live map and inventory tools on the touchscreen. The latest build lets you plan a route through **six stops**, save **three favorite builds** and compare your **last 20 runs**.

| Route planner | Item guide |
| :---: | :---: |
| [![Fox in Green Forest above a route with two chests at 52 and 55 metres](shots/route.png)](shots/route.png) | [![Megabonk title screen above the weapon list and Aegis stats](shots/items.png)](shots/items.png) |
| Both chests cost 30 gold. The first is 52 m away. | Inspect Aegis and add it to a favorite build. |

These paired screenshots come from offline tests on an AYN Thor. [Browse the captures](NOTES.md#paired-captures) or open [index.html](index.html) locally for the interactive tour.

## What to try

| Goal | Controls |
| --- | --- |
| Plan a route | Pin a location, then choose **Add stop**. **Shortest route** orders the stops by straight-line distance. Terrain can change the best path. |
| Explore the map | Drag to pan, pinch to zoom and double-tap to follow your character again. The blue arrow tracks the character’s facing. |
| Save a build | From **Items**, browse weapons, tomes and items. Choose **Add to plan** and check what’s missing from the current build. |
| Use the controller | Press **Select** to move focus to the lower controls. While paused, press **Y** for **Quality**, **Balanced** or **Battery**, plus brightness and touch vibration. |
| Compare runs | Open **Runs** for damage and comparisons by hero, stage and tier. **Timeline** shows when you picked up upgrades and encountered bosses. |

## Run history and availability

The 20 local run snapshots are read-only. **Suspend** can resume a paused game while Android keeps its process alive. A snapshot cannot reload a world after a restart.

This project documents a private Android build based on OpenBonk 0.1.45-beta. It includes a static site and screenshots. Game files, extracted artwork, installers, profiles and backups stay outside the repository.

## Past update additions

- Touchscreen map with landmark distances and enemy warnings.
- Six-button pause menu, quest tracking and upgrade comparisons.
- Adaptive rendering in crowded fights and damage totals by weapon.

[Full private build notes and paired captures](NOTES.md)
