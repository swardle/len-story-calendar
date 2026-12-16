# Len's December Calendar

A standalone, offline-capable HTML, CSS, and JavaScript holiday story calendar for Len (English & Japanese), with custom animated SVG scenes, Web Audio sound effects, and cue-synced voiceover narration.

## Features
- **Bilingual (English / 日本語):** Switch anytime using the US / Japan flag buttons.
- **Interactive Story Scenes:** Tap any day in December 2026 to watch Morning, Daytime, and Night animated scenes with synced narration and sound effects.
- **Offline PWA:** Pre-caches the full app and all 24 voiceover MP3s via `sw.js` (including HTTP `Range` support for offline audio playback on iOS Safari and Android Chrome).
- **Touch-first:** Designed for Googlebook touchscreens, Android tablets/phones, and iPad/iPhone.

## Running Locally
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000` in Chrome.

## Installing as an App (PWA)
- **Chrome (Googlebook / Android / Desktop):** Open the site over `localhost` or HTTPS, then click the **Install** icon in the address bar (or **⋮ → Install app / Add to Home screen**).
- **iPad / iPhone (Safari):** Open the site over HTTPS, tap **Share → Add to Home Screen**.
