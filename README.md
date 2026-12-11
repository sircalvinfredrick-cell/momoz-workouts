# GlowFit Home Workouts

A mobile-first, offline-capable home workout app. No frameworks, no build step, no accounts.

## Features
- 5 body-zone programs: Full-Body Fat Burn, Flat Tummy & Core, Hips/Glutes & Booty, Upper Body & Chest, 7-Minute Morning Burn
- 3 levels per zone (20/20, 30/15, 40/10 work/rest). Finish 3 workouts to unlock the next level
- Full-screen guided player with countdown ring, form cues, audio beeps, pause/skip/previous and +15s rest
- Streaks, total minutes, estimated calories and a weekly check-in (saved on the device only)
- Custom workout builder
- Installable and works offline (PWA)

## Files
| File | Purpose |
|---|---|
| `index.html` | The whole app |
| `anim.js` | Animated stick-figure demos in the player |
| `manifest.json` | Install info and icons |
| `sw.js` | Offline caching |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | App icons |

## Run locally
    npx serve .

## Deploy
Repo Settings → Pages → Deploy from branch → `main` / root.

## Updating
After changing any file, bump `CACHE` in `sw.js` (e.g. `glowfit-cache-v3`) so phones pick up the new version.

## Disclaimer
Calorie numbers are rough estimates. Check with a doctor before starting a new exercise program.
