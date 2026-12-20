# OpenBonkDS player guide

[Project home](README.md) · [Download](https://github.com/Maddex712/OpenBonkDS/releases/tag/v0.1.45-ds.1) · [Interactive tour](https://maddex712.github.io/OpenBonkDS/) · [Hardware tests](NOTES.md#power-test)

## Installation

Download [OpenBonkDS.apk](https://github.com/Maddex712/OpenBonkDS/releases/download/v0.1.45-ds.1/OpenBonkDS.apk) from the release. Open it on the Thor using the package installer. The DS build has its own app icon and package. Look for **OpenBonkDS** if you also use the original OpenBonk.

### Option 1 — Import from a computer

1. In your Steam library, open Megabonk's **Manage → Browse local files**. Locate the folder called <code>Megabonk_Data</code>.
2. Compress that folder as a ZIP. Check that opening the archive shows <code>Megabonk_Data/</code> at the top level. Keep this archive private.
3. The launcher accepts up to **1 GiB**. If the ZIP is larger, use [OpenBonk's smaller ZIP instructions](https://github.com/martin2844/OpenBonk/blob/main/docs/install/en.md#create-the-game-data-zip) and the matching [upstream tools](https://github.com/martin2844/OpenBonk/tree/main/tools). Keep using the DS APK for the app.
4. Copy the ZIP to Downloads on the Thor. Select **Megabonk game files ZIP** in the launcher. **Import prepared Android data** expects a previously prepared bundle.
5. Leave the launcher open until you see **Data ready**. Choose **Controller** or **Touch** and press **Play**. Initial preparation can take a few minutes.

### Option 2 — Use Steam on the Thor

Open **Steam** in the launcher and select **Sign in with Steam**. Use the owning account and confirm on your own device with Steam Guard. Complete the launcher's game download and preparation. Before enabling sync, read [Saves and recovery](#saves-and-recovery). Keep codes and account information off public issue reports.

### Updating

End the current run first. Open the launcher by tapping the cover immediately after launch. Use **Export profile** and keep a copy outside the app. Install the new OpenBonkDS APK over the existing app. Open the launcher again before playing. If an update fails, keep the installed app and its data until you've checked the package and signature.

The DS release tag is **v0.1.45-ds.1**. Android shows the base version **0.1.45-beta**, code **47**. Use [SHA256SUMS.txt](https://github.com/Maddex712/OpenBonkDS/releases/download/v0.1.45-ds.1/SHA256SUMS.txt) to identify the exact download. In Windows PowerShell run <code>Get-FileHash .\OpenBonkDS.apk -Algorithm SHA256</code> from the download folder.

## Your first run

### Navigate Green Forest

Tap a visible chest and check the distance. Open **Route → Add stop**. Repeat for a second chest, then use **Shortest route**. **Next stop** changes your current target and **Remove** drops the selected entry. A route can have six stops. Changing stages clears the map pins.

The blue arrow follows your character. Rotate the camera independently to look around. Drag the map to see farther away, pinch or tap **+ / −** to change scale, and double-tap to return to follow mode. During boss encounters automatic zoom can pull back two steps. The map respects discovered landmarks.

[See the route planner](shots/route.png) · [Boss map](shots/boss.png) · [Marker filters](shots/markers-lower.png)

### Choose an upgrade

When the offers appear, wait through the game's opening input delay. Tap **Compare**, choose two offers and read the changes. Select **Back to offers** and tap the upgrade you want. Open **Game controls** for original tooltips, rerolls, banishes and skips. Chests and shrines can continue to use the original controls on the upper screen.

### Inspect and plan equipment

Press **Start → X** to inspect a weapon, tome or item. Inspecting leaves the build untouched. At the title open **Items**, choose a plan and use **Add to plan**. You have three lists. A shared stat means the weapon has a matching upgrade modifier. Actual damage also depends on the rest of the build and the encounter.

### Follow your run

Open **Run** from the map for **Gear**, **Damage** and **Buffs**. Open **Quests** to review progress and tracked goals. In-game quest status and Steam achievement history are separate. The Android quest log does not submit Steam unlocks.

After play, **Runs** lists the most recent 20 local snapshots, including unfinished runs. Select a run and open **Compare** or **Timeline**. Personal bests use retained records for the same hero, map, tier and challenge. A boss in the timeline shows that it was present. The record cannot identify which enemy landed the final hit.

[Upgrade comparison](shots/compare.png) · [Item guide](shots/items.png) · [Run timeline](shots/timeline.png)

## Controls and display

Press **Select** to focus the lower screen. Move with the D-pad or stick, press **A** to confirm and **B** to back out. **L / R** adjusts a slider or zoom. Use **Controls → Remap** to swap button pairs. Use **Game UI** for the game's full settings.

Press **Start → Y** for Thor controls. Tap the light readout to return to system brightness. App brightness affects the game windows. Touch vibration follows Android feedback settings. **Lower screen** adjusts tool placement, orientation and the idle dimmer.

| If you prefer… | Choose | What changes |
| --- | --- | --- |
| Your selected resolution | Quality | Preserves the game's rendering settings |
| Adaptive resolution | Balanced | Reduces upper resolution in sustained slowdowns and limits map motion to 30 Hz |
| Smooth motion at 720p | Eco 60 | Targets 60 FPS with a 20 Hz map |
| Lower measured power | Battery | Limits gameplay to 720p and 30 FPS, with a 15 Hz map |

These are upper limits. A lower game setting still applies. The map reuses stationary frames to avoid extra work. See [measurements and test limits](NOTES.md#power-test) before comparing devices.

## Saves and recovery

| Feature | What it keeps | Limit |
| --- | --- | --- |
| Profile export | Progress for later import | Keep an independent copy outside the app |
| Local backups | Up to 12 recent backup sets in app storage | Uninstalling or clearing storage can remove them |
| Runs | Equipment, damage and timeline snapshots | Read-only history |
| Suspend | A paused game in the current Android process | Restarting, updating or Android reclaiming memory ends the run |

Before using Steam Cloud, back up progress on both devices. If the launcher presents a conflict, check both timestamps and choose the copy you actually want. A more recent save can contain less progress. A download can replace local progress.

The launcher can pause uploads when the Android profile keeps some claims separately. If you see that warning, keep the local profile and its companion data together. Avoid overwriting your PC save with a partial profile. Export before making changes and keep the original backups until you have checked the result.

## Troubleshooting

| What happened | What to check |
| --- | --- |
| The game starts before I can change settings | Tap the cover as soon as it appears to enter the launcher. |
| Import rejects my ZIP | Check the root folder, the 1 GiB limit and the game version. See the [upstream import errors](https://github.com/martin2844/OpenBonk/blob/main/docs/INSTALL_ERRORS.md). |
| The upper minimap returned | This is the single-screen fallback. Check that the lower display is active, then reopen the map. |
| I cannot move the lower selection | Press **Select** to move focus. Press **B** to return. |
| An upgrade tap does nothing | Wait for the offer animation to finish, then choose it once. Use **Game controls** for the original interface. |
| The title drops to 30 FPS | Balanced and Eco 60 reduce idle rendering. Touch or use the pad to wake it. Battery also limits active play. |
| Large waves slow down | Try Balanced or Eco 60. Dense combat can still fall below 60 FPS. |
| A run is missing after an update | Check **Runs** for a summary. A terminated process cannot resume its world. |

[Report a problem](https://github.com/Maddex712/OpenBonkDS/issues/new) with the DS release tag, device, preset, and steps to reproduce. Check screenshots for personal information first. Keep game archives, profiles and sign-in details private.
