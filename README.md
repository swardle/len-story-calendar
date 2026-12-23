# Len's Story Calendar

A standalone, offline-capable HTML, CSS, and JavaScript story calendar for Len (English & Japanese), with custom animated SVG scenes, Web Audio sound effects, and cue-synced voiceover narration.

## Features
- **Bilingual (English / 日本語):** Switch anytime using the US / Japan flag buttons.
- **Interactive Story Scenes:** Browse months (December 2026, January 2027, and beyond) and tap any day to watch Morning, Daytime/Evening, and Night animated scenes with synced narration and sound effects.
- **Offline PWA:** Pre-caches the full app and all voiceover MP3s via `sw.js` (including HTTP `Range` support for offline audio playback on iOS Safari and Android Chrome).
- **Touch-first:** Designed for Chromebook touchscreens, Android tablets/phones, and iPad/iPhone.

## Running Locally
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000` in Chrome.

## Installing as an App (PWA)
- **Chrome (Chromebook / Android / Desktop):** Open the site over `localhost` or HTTPS, then click the **Install** icon in the address bar (or **⋮ → Install app / Add to Home screen**).
- **iPad / iPhone (Safari):** Open the site over HTTPS, tap **Share → Add to Home Screen**.

## Editing Guide (Characters, Voices & New Months)
See **[AGENTS.md](./AGENTS.md)** for notes on:
- Drawing family members and keeping the flat geometric storybook SVG style consistent.
- Generating English (`Kokoro-82M af_bella`) and Japanese (`edge-tts ja-JP-NanamiNeural`) voiceovers without crackling or robotic artifacts.
- Bumping PWA cache versions cleanly before pushing to GitHub Pages.
