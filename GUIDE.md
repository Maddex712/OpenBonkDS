# OpenBonkDS player guide

[Project home](README.md) · [Download](https://github.com/Maddex712/OpenBonkDS/releases/tag/v0.1.45-ds.5) · [Interactive tour](https://maddex712.github.io/OpenBonkDS/) · [Screenshots](NOTES.md)

## Installation

Download [OpenBonkDS.apk](https://github.com/Maddex712/OpenBonkDS/releases/download/v0.1.45-ds.5/OpenBonkDS.apk) from the release. Open it on the Thor using the package installer. The DS build has its own app icon and package. Look for **OpenBonkDS** if you also use the original OpenBonk.

### Option 1 — Import from a computer

1. In your Steam library, open Megabonk's **Manage → Browse local files**. Locate the folder called <code>Megabonk_Data</code>.
2. Compress that folder as a ZIP. Check that opening the archive shows <code>Megabonk_Data/</code> at the top level. Keep this archive private.
3. The launcher accepts up to **1 GiB**. If the ZIP is larger, use [OpenBonk's smaller ZIP instructions](https://github.com/martin2844/OpenBonk/blob/main/docs/install/en.md#create-the-game-data-zip) and the matching [upstream tools](https://github.com/martin2844/OpenBonk/tree/main/tools). Keep using the DS APK for the app.
4. Copy the ZIP to Downloads on the Thor. Select **Megabonk game files ZIP** in the launcher. **Import prepared Android data** expects a previously prepared bundle.
5. Leave the launcher open until you see **Data ready**. Choose **Controller** or **Touch** and press **Play**. Initial preparation can take a few minutes.

### Option 2 — Use Steam on the Thor

Open **Steam** in the launcher and select **Sign in with Steam**. Use the owning account and confirm on your own device with Steam Guard. Complete the launcher's game download and preparation. Before enabling sync, read [Saves and recovery](#saves-and-recovery). Keep codes and account information off public issue reports.

### Updating

From the title screen, tap **Updates** on the lower panel. In the launcher, open **Updates** or **Game → Save profile → DS updates**. When a newer release is available, choose **Download**, then **Install** and confirm in Android. If Android asks for permission, allow installs from OpenBonkDS and return to **Updates**.

The title screen also shows a reminder when a new release is available. Choose **Later** to dismiss it and open **Updates** whenever you’re ready. You can turn reminders off in the launcher’s **Settings → Check for updates automatically**.

If you’re updating from DS.4 or earlier, [download OpenBonkDS.apk](https://github.com/Maddex712/OpenBonkDS/releases/download/v0.1.45-ds.5/OpenBonkDS.apk) and open it on the Thor. Finish your current run first and install over the existing app to keep your saves and settings. **Game → Save profile → Export profile** lets you keep a separate copy of your progress.

## Using the lower screen

Choose a character, stage and unlocked tier below, then tap **Start run**. Chest rewards, shrine choices and merchant purchases appear on the touchscreen. Check the price before tapping a merchant item.

### Map and route planner

Tap a visible chest and check the distance. Open **Route → Add stop**. Repeat for a second chest, then use **Shortest route**. **Next stop** changes your current target and **Remove** drops the selected entry. A route can have six stops. Changing stages clears the map pins.

The blue arrow points in the direction your character faces, even when you turn the camera. Drag the map to see farther away, pinch or tap **+ / −** to change scale, and double-tap to return to follow mode. During boss encounters automatic zoom can pull back two steps. The map respects discovered landmarks.

Open **Route → Markers** to adjust pin size or target the nearest known landmark. Follow the gold arrow when the target is offscreen. **Auto-clear** drops visited chests, shrines and altars after their markers disappear nearby. You can turn it off to keep those stops.

With **Select** focused on the map, pan using the right stick. Press **X** to mark the crosshair, **Y** to open the route, **L3** to recenter or **R3** to move to the next stop.

[See the route planner](shots/route.png) · [Boss map](shots/boss.png) · [Marker filters](shots/markers-lower.png)

### Upgrade comparison

Wait for the offers to settle, then tap **Compare**. Select two offers to see their effects alongside equipped levels and matching stats. Tap **Take** under a card to choose it or **Back to offers** for the full list. The game determines which tools are available. Check whether a card says **Take**, **Buy** or **Banish** before tapping it.

### Inspect and plan equipment

Press **Start → X** to inspect a weapon, tome or item. Inspecting leaves the build untouched. At the title open **Items**, choose a plan and use **Add to plan**. You have three lists. Check the plan during a run to see which pieces you’re missing.

### Live stats and run history

Open **Run** from the map for **Gear**, **Damage** and **Buffs**. Open **Quests** to review progress and tracked goals. In-game quest status and Steam achievement history are separate. The Android quest log does not submit Steam unlocks.

After play, **Runs** lists the most recent 20 local snapshots, including unfinished runs. Select a run and open **Compare** or **Timeline**. Choose **Pin run** to keep up to eight favorites after they leave that list. **Records** tracks bests for the same hero, map, tier and challenge, plus totals across runs tracked on this device. Older runs that had already dropped out of the list before this update cannot be counted.

[Upgrade comparison](shots/compare.png) · [Item guide](shots/items.png) · [Run timeline](shots/timeline.png)

## Controls and display

Pause and reward menus take controller focus automatically. Move with the D-pad or stick and press **A** to confirm. **B** backs out of most menus. On upgrade offers it cancels Banish or highlights Skip for you to confirm. Press **Select** during play to switch to the lower map controls. **L / R** adjusts a slider or zoom. Use **Controls → Remap** to swap button pairs. Use **Game UI** for the game's full settings.

Press **Start → Y** for Thor controls. Tap the light readout to return to system brightness. App brightness affects the game windows. Touch vibration follows Android feedback settings. **Lower screen** adjusts tool placement, orientation and auto-dim.

Auto-dim is off by default. If you’ve already set a preference, updates keep it. To enable dimming, open **Start → Y → Lower screen** and tap **Auto-dim off**. The button changes to **Dim after 60s**. After a minute without input, only the lower screen darkens. A tap or button press brightens it again.

| If you prefer… | Choose | What changes |
| --- | --- | --- |
| Your selected resolution | Quality | Preserves the game's rendering settings |
| Adaptive resolution | Balanced | Reduces upper resolution in sustained slowdowns and limits map motion to 30 Hz |
| Smooth motion at 720p | Eco 60 | Targets 60 FPS with a 20 Hz map |
| Lower power use | Battery | Limits gameplay to 720p and 30 FPS, with a 15 Hz map |

Your own lower frame rate or resolution settings still apply.

## Saves and recovery

| Feature | What it keeps | Limit |
| --- | --- | --- |
| Profile export | Progress for later import | Keep an independent copy outside the app |
| Local backups | Up to 12 recent backup sets in app storage | Uninstalling or clearing storage can remove them |
| Runs | Equipment, damage and timeline snapshots | Read-only history |
| Suspend | A paused game in the current Android process | Restarting, updating or Android reclaiming memory ends the run |

### Restoring a local backup

1. Tap the launch cover and export your current profile to a safe location. Turn off Steam Cloud in the launcher.
2. Under **Game → Save profile → Thor backups**, choose a snapshot by date and time. Confirm **Queue restore**. The app checks the archive and backs up your current profile before queuing it.
3. Choose **Play** offline. The selected snapshot replaces your local progress on this launch. Check your progress before turning sync back on.

### Steam Cloud

Before using Steam Cloud, back up progress on both devices. If the launcher presents a conflict, check both timestamps and choose the copy you actually want. A more recent save can contain less progress. A download can replace local progress.

The launcher can pause uploads when the Android profile keeps some claims separately. If you see that warning, keep the local profile and its companion data together. Avoid overwriting your PC save with a partial profile. Export before making changes and keep the original backups until you have checked the result.

## Troubleshooting

| What happened | What to check |
| --- | --- |
| The game starts before I can change settings | Tap the cover as soon as it appears to enter the launcher. |
| Import rejects my ZIP | Check the root folder, the 1 GiB limit and the game version. See the [upstream import errors](https://github.com/martin2844/OpenBonk/blob/main/docs/INSTALL_ERRORS.md). |
| The upper minimap returned | This is the single-screen fallback. Check that the lower display is active, then reopen the map. |
| I cannot move the lower selection | Center the stick if you held it while a menu opened. During play, press **Select** to switch to the map controls. |
| An upgrade tap does nothing | Wait for the offer animation to finish, then choose it once. Use **Game controls** for the original interface. |
| Only the lower screen gets dim | Open **Start → Y → Lower screen**. If the button reads **Dim after 60s**, tap it once so it reads **Auto-dim off**. |
| The title drops to 30 FPS | Balanced and Eco 60 reduce idle rendering. Touch or use the pad to wake it. Battery also limits active play. |
| Large waves slow down | Try Balanced or Eco 60. Dense combat can still fall below 60 FPS. |
| A run is missing after an update | Check **Runs** for a summary. A terminated process cannot resume its world. |

[Report a problem](https://github.com/Maddex712/OpenBonkDS/issues/new) with your device, power mode and what happened as you played. Check screenshots for personal information first. Keep game archives, profiles and sign-in details private.
