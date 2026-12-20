<p align="center"><img src="shots/icon.png" width="108" alt="Megabonk app icon"></p>

<h1 align="center">OpenBonkDS</h1>

<p align="center">Play Megabonk natively on the AYN Thor. Keep combat above and use the touchscreen for the map, upgrades and run history.</p>

<p align="center">
  <a href="https://github.com/Maddex712/OpenBonkDS/stargazers"><img src="https://img.shields.io/github/stars/Maddex712/OpenBonkDS?label=Stars&amp;logo=github" alt="Stars"></a>
  <a href="https://github.com/Maddex712/OpenBonkDS/releases"><img src="https://img.shields.io/github/downloads/Maddex712/OpenBonkDS/total?label=Downloads&amp;color=brightgreen" alt="Downloads"></a>
  <a href="https://github.com/Maddex712/OpenBonkDS/releases/latest"><img src="https://img.shields.io/github/v/release/Maddex712/OpenBonkDS?include_prereleases&amp;label=Release" alt="Release"></a>
</p>
<p align="center">
  <a href="https://github.com/Maddex712/OpenBonkDS/releases/download/v0.1.45-ds.1/OpenBonkDS.apk"><img src="https://img.shields.io/badge/Download-OpenBonkDS_APK-008CFF?style=for-the-badge" alt="Download signed OpenBonkDS APK"></a>
  <a href="https://maddex712.github.io/OpenBonkDS/"><img src="https://img.shields.io/badge/Explore-Both_Screens-14745c?style=for-the-badge" alt="Interactive screenshot tour"></a>
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> · <a href="#game-screenshots">Game screenshots</a> · <a href="#controls">Controls</a> · <a href="GUIDE.md">Player guide</a> · <a href="https://github.com/Maddex712/OpenBonkDS/releases/tag/v0.1.45-ds.1">Release notes</a>
</p>

## OpenBonkDS v0.1.45-ds.1

<p align="center">
  <a href="shots/quick.png"><img src="shots/quick.png" width="385" alt="Battery selected on the lower screen during a paused Forest run"></a>
  <a href="shots/eco.png"><img src="shots/eco.png" width="385" alt="Full boss portal objective after switching to 720p above the live touchscreen map"></a>
</p>
<p align="center"><em>Press Start, then Y to switch power modes during a run. The full objective stays visible at 720p.</em></p>

The first public Thor build adds **Eco 60** for players who prefer smooth movement at 720p. **Battery** caps gameplay at 30 FPS and reduced measured device power by **31%** in a short Green Forest comparison. You can switch back to **Balanced** without restarting the run.

### Choose a power mode

| Mode | Upper display | Moving map | Measured draw |
| --- | --- | --- | ---: |
| Quality | Original settings | Original rate | — |
| Balanced | Adaptive resolution, 59.92 FPS in testing | Up to 30 Hz | 6.61 W |
| Eco 60 | 720p, 59.91 FPS in testing | Up to 20 Hz | Unmeasured |
| Battery | 720p, 30 FPS cap | Up to 15 Hz | 4.77 W |

The previous settings averaged 6.94 W. We measured whole-device draw during short, stationary Green Forest tests with both displays on and brightness at maximum. Battery life depends on the scene and your settings. [See how we tested](NOTES.md#power-test).


## Quick start

1. Download [OpenBonkDS.apk](https://github.com/Maddex712/OpenBonkDS/releases/download/v0.1.45-ds.1/OpenBonkDS.apk) under **Assets**. Use the APK for installation. The tour ZIP contains screenshots and an offline web page.
2. Open the APK on the Thor. For an update, export your profile first and install over the existing OpenBonkDS app.
3. Prepare your own game data. Use the launcher's **Steam** option or select **Megabonk game files ZIP** and choose a ZIP with your compatible Steam installation's <code>Megabonk_Data</code> folder at its root.
4. Wait for **Data ready**, choose **Controller** or **Touch** and press **Play**. When game data is already ready, tap the launch cover to return to setup before automatic play.
5. Start Green Forest. Touch a chest on the lower map, open **Route** and choose **Add stop**. Double-tap the map to follow your character again.

[Complete setup, updates and troubleshooting](GUIDE.md#installation) · [APK checksum](https://github.com/Maddex712/OpenBonkDS/releases/download/v0.1.45-ds.1/SHA256SUMS.txt) · [Offline tour](https://github.com/Maddex712/OpenBonkDS/releases/download/v0.1.45-ds.1/OpenBonkDS-tour.zip)

## Game screenshots

These are paired captures from offline testing on an AYN Thor. Tap any image to inspect both panels at full size. Some show earlier stages of development.

### Map and route planner

<p align="center">
  <a href="shots/forest.png"><img src="shots/forest.png" width="385" alt="Green Forest entrance and the live map"></a>
  <a href="shots/route.png"><img src="shots/route.png" width="385" alt="Two chests costing 30 gold at 52 and 55 metres"></a>
</p>
<p align="center"><em>Find a landmark, check its price and distance, then add it to a route.</em></p>

The blue arrow follows the character's facing as you rotate the camera. Drag to pan and pinch to zoom. **Shortest route** checks the order of up to six stops from your current position. It uses straight-line distances, so a cliff can still make the longer route faster.

### Bosses and upgrades

<p align="center">
  <a href="shots/boss.png"><img src="shots/boss.png" width="385" alt="Lil Bark at full health above the lower map"></a>
  <a href="shots/compare.png"><img src="shots/compare.png" width="385" alt="Cooldown Tome and Lightning Staff compared on the lower screen"></a>
</p>
<p align="center"><em>Watch the boss health bar above the map or compare two upgrades while the game waits.</em></p>

**Compare** lets you inspect two offers before committing. Use **Back to offers** to choose one. **Game controls** returns to the original interface for rerolls, skips and banishes.

### Items and build plans

<p align="center">
  <a href="shots/items.png"><img src="shots/items.png" width="385" alt="The Aegis weapon entry and Plan 1"></a>
  <a href="shots/plan.png"><img src="shots/plan.png" width="385" alt="Equipped Firestaff with base stats and Add to plan"></a>
</p>
<p align="center"><em>Look up equipment from the title screen or inspect what you have equipped mid-run.</em></p>

Save three favorite builds. Open **Items**, choose a weapon, tome or item and tap **Add to plan**. Check the plan during a run to see which pieces you still need. Saving a plan leaves your equipment unchanged.

### Pause and settings

<p align="center">
  <a href="shots/pause.png"><img src="shots/pause.png" width="385" alt="Six pause actions and Inventory, Thor and Suspend shortcuts"></a>
  <a href="shots/level.png"><img src="shots/level.png" width="385" alt="Three upgrade offers on the lower panel"></a>
</p>
<p align="center"><em>The pause menu and upgrade offers use separate lower-screen layouts.</em></p>

The upper screen keeps the action, inventory and stats visible. Press **X** while paused to inspect equipment or **Y** for power modes, brightness and vibration. If the lower map becomes unavailable, the original minimap returns above.

### Results and run history

<p align="center">
  <a href="shots/results.png"><img src="shots/results.png" width="385" alt="End-of-run results with Firestaff damage details"></a>
  <a href="shots/timeline.png"><img src="shots/timeline.png" width="385" alt="Fox upgrade and boss timeline for Green Forest"></a>
</p>
<p align="center"><em>Review weapon damage after a fight and see when each upgrade appeared.</em></p>

**Runs** keeps the latest 20 local snapshots. Compare runs by hero, stage and tier, or open **Timeline** to follow a build from the starting weapon to the last recorded event. A snapshot cannot reload the world after an app restart.

## Controls

| Action | Thor controls |
| --- | --- |
| Pause or resume | **Start** or the pause button on the map |
| Focus the lower controls | **Select**, then use the D-pad or stick |
| Confirm or go back | **A** or **B** while the lower panel has focus |
| Change zoom or adjust a slider | **L / R** or use the touchscreen |
| Inspect inventory | **Start → X** |
| Choose a power preset | **Start → Y** |
| Place or clear a pin | Tap a location, then tap the pin to remove it |
| Recenter the map | Double-tap to follow. Tap the player marker to reset zoom. |

[Read the player guide](GUIDE.md) for more on remapping, brightness, quests, saves and Suspend.

## What you'll need

- An AYN Thor for the tested dual-screen layout. The APK targets ARM64 Android 8 or newer. Other devices have not been verified for this layout.
- Your own compatible [Megabonk on Steam](https://store.steampowered.com/app/3405340/Megabonk/). Leave space for both the import and the prepared game data.
- For local import, a ZIP of up to 1 GiB. See the [game data instructions](GUIDE.md#installation) if your ZIP is larger.

## Saves and known limits

**Back up before updating or syncing.** Local snapshots, game saves and Steam Cloud serve different purposes. The app can hold an upload when part of your progress is stored separately. Check [saves and recovery](GUIDE.md#saves-and-recovery) before resolving a conflict.

Dense swarms can fall below the target frame rate. Suspend relies on Android keeping the game alive. See [hardware measurements](NOTES.md#power-test) and [troubleshooting](GUIDE.md#troubleshooting).

## Past update additions

- Live touch map, boss health, landmark distances and six-stop routes.
- Quest tracking, side-by-side upgrades, item guide and three build plans.
- Six-button pause menu, adaptive swarm resolution and local run comparisons.

[Full release history](https://github.com/Maddex712/OpenBonkDS/releases) · [Build notes and paired captures](NOTES.md)

## Source and build information

This repository hosts the project page, guides, paired captures and release downloads. The dual-screen Android source is not included. The signed APK uses package <code>dev.thor.openbonk</code> and reports the upstream version <code>0.1.45-beta</code>. The release tag identifies the DS revision. [Upstream OpenBonk source](https://github.com/martin2844/OpenBonk) and [build information](https://github.com/martin2844/OpenBonk/blob/main/docs/BUILD_QUICKSTART.md) describe the base project.

## Credits

- [Maddex712](https://github.com/Maddex712) — OpenBonkDS integration, lower-screen features and testing on the AYN Thor.
- [martin2844 and OpenBonk contributors](https://github.com/martin2844/OpenBonk) — native Android launcher and runtime.
- [Megabonk](https://store.steampowered.com/app/3405340/Megabonk/) — original game, artwork and interface assets.
- [WiiDS](https://github.com/Maddex712/WiiDS) — dual-screen layout and interaction conventions.

## Legal

OpenBonkDS is an unofficial fan project, independent of the original developers. The APK includes game-derived interface artwork, icons and a font. You supply your own Steam game data. No player profiles, Steam archives or signing keys are included. See the [upstream attribution notes](https://github.com/martin2844/OpenBonk#privacy-and-attribution) for component provenance and licensing limitations.
