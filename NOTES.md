# OpenBonkDS build notes

[Project overview](README.md)

## December 20, 2026 · Private work in progress

OpenBonkDS adapts OpenBonk 0.1.45-beta for the two displays on the AYN Thor. The new images come from offline test runs. They show the interface at several points in development.

### A route for up to six stops

Mark a location and choose **Add stop**. **Shortest route** checks possible orders from your position using straight lines between stops. It does not account for cliffs or other obstacles. In the [two-chest example](shots/route.png), the highlighted chest is 52 m away and costs 30 gold. Use **Next stop** to switch targets or **Remove** to drop the selected stop.

### Three build plans

Open **Items** to browse weapons, tomes and items. Selecting a weapon shows its description and stats. In the [Aegis example](shots/items.png), the shield blocks incoming attacks and sends out shockwaves. **Add to plan** saves it to the active plan. Switch between three plans and check what’s missing as the run develops.

### Quick controls

Press **Select** for lower-screen focus. While paused, **Y** opens the Thor controls. Change the brightness, toggle touch vibration or select a preset.

| Preset | Behavior |
| --- | --- |
| Quality | Keeps the game resolution fixed. |
| Balanced | Allows adaptive resolution during swarms. |
| Battery | Limits the upper render to 720p and halves the map update rate. |

### Local history

**Runs** keeps up to 20 local snapshots. Compare damage and results by hero, stage and tier. **Timeline** shows upgrades and boss encounters as the game observes them. These records cannot restore a live world. **Suspend** relies on Android keeping the game process alive.

## Paired captures

Each row links the two displays from one scene. Open the [interactive tour](index.html) locally to switch both together.

| Scene | Upper display | Lower display |
| --- | --- | --- |
| Route planner | [Swarm warning](shots/route-upper.png) | [Two chests](shots/route-lower.png) |
| Item guide | [Title screen](shots/items-upper.png) | [Aegis and Plan 1](shots/items-lower.png) |
| Pause menu | [Paused combat](shots/pause-upper.png) | [Six pause actions](shots/pause-lower.png) |
| Thor controls | [Inventory and stats](shots/quick-upper.png) | [Balanced preset](shots/quick-lower.png) |

## Earlier build

The upper display measures 1920 × 1080. The 1240 × 1080 lower panel fits a square map and a strip of controls. If the lower map disappears, the original minimap returns on top.

An earlier controlled test with adaptive resolution averaged 58.47 FPS on the upper display over 194.5 seconds. During 70.3 seconds sampled at 300 or more enemies, the upper display averaged 56.47 FPS. This test used a protected character and accelerated combat. These measurements predate the new presets and cannot predict performance for every run.

| Scene | Upper display | Lower display |
| --- | --- | --- |
| [Green Forest](shots/forest.png) | [Stage entrance](shots/forest-upper.png) | [Live map](shots/forest-lower.png) |
| Map markers | [Forest path](shots/markers-upper.png) | [Distances and filters](shots/markers-lower.png) |
| Level up | [Lil Bark fight](shots/level-upper.png) | [Upgrade offers](shots/level-lower.png) |
| [Run results](shots/results.png) | [Summary and quests](shots/results-upper.png) | [Firestaff details](shots/results-lower.png) |
