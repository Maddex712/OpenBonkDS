# OpenBonkDS build notes

[Project overview](README.md)

## December 20, 2026 · [Power modes for AYN Thor](https://github.com/Maddex712/OpenBonkDS/releases/tag/v0.1.45-ds.1)

OpenBonkDS adapts OpenBonk 0.1.45-beta for the two displays on the AYN Thor. The new images come from offline test runs. They show the interface at several points in development.

### A route for up to six stops

Mark a location and choose **Add stop**. **Shortest route** checks possible orders from your position using straight lines between stops. It does not account for cliffs or other obstacles. In the [two-chest example](shots/route.png), the highlighted chest is 52 m away and costs 30 gold. Use **Next stop** to switch targets or **Remove** to drop the selected stop.

### Three build plans

Open **Items** to browse weapons, tomes and items. Selecting a weapon shows its description and stats. In the [Aegis example](shots/items.png), the shield blocks incoming attacks and sends out shockwaves. **Add to plan** saves it to the active plan. Switch between three plans and check what’s missing as the run develops.

### Quick controls

Press **Select** for lower-screen focus. While paused, **Y** opens the Thor controls. Change the brightness, toggle touch vibration or select a preset.

| Preset | Behavior |
| --- | --- |
| Quality | Retains the original rendering settings. |
| Balanced | Adapts during swarms. The map refreshes at up to 30 Hz in motion and about 6 Hz when still. |
| Eco 60 | Targets 720p gameplay at 60 FPS and a 20 Hz map. |
| Battery | Caps gameplay at 720p and 30 FPS with a 15 Hz map. |

Lower user limits still apply. In Balanced and Eco 60, idle menus drop to 30 FPS after about two seconds. Input restores the configured rate. The [Thor controls](shots/quick.png) show all four presets. Switching to 720p at the start of Green Forest preserves the [full objective label](shots/eco.png).

### Power test

| Configuration | Average device draw | Median device draw | Upper display |
| --- | ---: | ---: | ---: |
| Previous settings | 6.94 W | 6.96 W | 59.92 FPS |
| Balanced | 6.61 W | 6.47 W | 59.92 FPS |
| Battery | 4.77 W | 4.72 W | 29.96 FPS |

We measured current and voltage on an unplugged AYN Thor at full brightness with Wi-Fi on. A stationary test character in Green Forest attacked automatically while waves changed. We measured the previous settings, Balanced and Battery, then repeated them in reverse order. We discarded the first four of 20 readings in each window, leaving 32 readings per setting. The 31% reduction compares Battery to the previous settings. These short tests cannot predict play time or the cost of dense swarms.

In a separate idle title test, power fell from 4.74 W to 4.26 W across 24 readings per setting. The power measurements preceded the final menu delay adjustment and the addition of Eco 60. We checked Eco 60 at 59.91 FPS separately without measuring power. Returning to Balanced restored 1080p and 59.91 FPS.

### Local history

**Runs** keeps up to 20 local snapshots. Compare damage and results by hero, stage and tier. **Timeline** shows upgrades and boss encounters as the game observes them. These records cannot restore a live world. **Suspend** relies on Android keeping the game process alive.

### Dense swarms

An earlier accelerated offline test measured 58.28 FPS across 174 seconds of sampled windows. A later 53.4 seconds with 253–300 enemies averaged 43.34 FPS. Equipment and wave composition changed. These numbers illustrate how heavy fights can dip below the target. The production APK uses the original gameplay speed and spawn behavior.

## Paired captures

Each row links the two displays from one scene. Open the [interactive tour](https://maddex712.github.io/OpenBonkDS/) to switch both together.

| Scene | Upper display | Lower display |
| --- | --- | --- |
| Route planner | [Swarm warning](shots/route-upper.png) | [Two chests](shots/route-lower.png) |
| Item guide | [Title screen](shots/items-upper.png) | [Aegis and Plan 1](shots/items-lower.png) |
| Pause menu | [Paused combat](shots/pause-upper.png) | [Six pause actions](shots/pause-lower.png) |
| Thor controls | [Inventory and stats](shots/quick-upper.png) | [Battery preset](shots/quick-lower.png) |
| Eco 60 | [720p objective](shots/eco-upper.png) | [Live map](shots/eco-lower.png) |

## Earlier build

The upper display measures 1920 × 1080. The 1240 × 1080 lower panel fits a square map and a strip of controls. If the lower map disappears, the original minimap returns on top.

An earlier controlled test with adaptive resolution averaged 58.47 FPS on the upper display over 194.5 seconds. During 70.3 seconds sampled at 300 or more enemies, the upper display averaged 56.47 FPS. This test used a protected character and accelerated combat. These measurements predate the new presets and cannot predict performance for every run.

| Scene | Upper display | Lower display |
| --- | --- | --- |
| [Green Forest](shots/forest.png) | [Stage entrance](shots/forest-upper.png) | [Live map](shots/forest-lower.png) |
| Map markers | [Forest path](shots/markers-upper.png) | [Distances and filters](shots/markers-lower.png) |
| Level up | [Lil Bark fight](shots/level-upper.png) | [Upgrade offers](shots/level-lower.png) |
| [Run results](shots/results.png) | [Summary and quests](shots/results-upper.png) | [Firestaff details](shots/results-lower.png) |
