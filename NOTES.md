# OpenBonkDS build notes

[Project overview](README.md)

## December 20, 2026

This preview covers the private OpenBonk 0.1.45-beta adaptation tested on the AYN Thor. The screenshots show different moments across several test runs. The results shown here come from a disposable test profile.

### Adaptive rendering

**Auto** adjusts the upper render size when frame times stay high in large crowds. In one controlled test, the game requested 1600 × 900 and then 1280 × 720. Pausing restored 1920 × 1080. **Fixed** keeps the requested size. The map uses an independent 1080 × 1080 view on the 1240 × 1080 lower panel.

The upper display averaged **58.47 FPS** over 194.5 seconds in that test, including **56.47 FPS** over 70.3 seconds sampled at 300 or more enemies. The test used a protected character and accelerated combat. These figures measure upper display presentation. Gear, enemies and combat varied between runs, so this sample cannot establish how much faster Auto is than Fixed.

### Run recap and suspend

After a test run, closing the process and relaunching preserved a read-only record with gear and damage. **Last run** opens the saved record from the title. **Suspend** can return to a paused task while Android keeps that process alive. The active world cannot be restored after a restart.

### Steam and local progress

The Steam tab reads a local snapshot of the desktop client’s unlock history. Game quests have their own completion and claim states. OpenBonkDS checks progress before a cloud upload and holds the transfer when it would omit claims stored separately on the handheld. Keep all local progress files together. Two-way compatibility is still limited.

### Earlier changes

- **Map** — Zoom, pan, recenter, measure distances and highlight nearby landmarks. The original upper minimap returns if the lower map disappears.
- **Combat** — Inspect gear, compare two upgrades and browse damage by weapon. Enemy density and nearby warnings are optional.
- **Menus** — Access the six pause actions on the lower screen. Track quests at the title or from a run.

## Paired captures

Each row links the two displays from the same scene. Open the [interactive tour](index.html) locally to switch both together.

| Scene | Upper display | Lower display |
| --- | --- | --- |
| Green Forest | [Stage entrance](shots/forest-upper.png) | [Live map](shots/forest-lower.png) |
| Map markers | [Forest path](shots/markers-upper.png) | [Distances and filters](shots/markers-lower.png) |
| Level up | [Lil Bark fight](shots/level-upper.png) | [Upgrade offers](shots/level-lower.png) |
| Pause menu | [Inventory and stats](shots/pause-upper.png) | [Pause actions](shots/pause-lower.png) |
| Run results | [Summary and quests](shots/results-upper.png) | [Firestaff details](shots/results-lower.png) |
