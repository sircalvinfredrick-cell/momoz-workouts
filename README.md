# GlowFit Home Workouts

A mobile-first, offline-capable home workout app for fat loss and toning. No equipment, no frameworks, no build step, no accounts.

## Features
- 4 zones: Fat Melt Circuit, Booty Sculpt & Tone, Flat Core Lab, Upper Tone & Posture
- 3 levels per zone (Beginner 5 moves x 2 sets, Intermediate 7 x 3, Advanced 9 x 3)
- Warm-up and cool-down sessions
- Rep mode or Timer mode, guided player with animated demos, form cues and beeps
- Easier/harder swap on any move (e.g. wall -> knee -> full push-ups)
- Streaks, minutes and estimated calories (zone-weighted, rough estimate), saved on the device only
- Daily wins checklist (walk, water, protein, sleep) on the Progress tab
- Custom workout builder
- Installable and works offline (PWA)

## Files
| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `manifest.json` | Install info and icons |
| `sw.js` | Offline caching |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App icons |

## Run locally
    npx serve .

## Deploy
Repo Settings -> Pages -> Deploy from branch -> `main` / root.

## Updating
After changing any file, bump `CACHE` in `sw.js` (e.g. `glowfit-cache-v9`) so phones pick up the new version.

## Disclaimer
Calorie numbers are rough estimates. Check with a doctor before starting a new exercise program.
