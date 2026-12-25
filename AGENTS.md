# Guide for Editing Len's Story Calendar (Humans & AI Agents)

This repository is a bilingual (English / Japanese), offline-capable PWA story calendar for Len, hosted on GitHub Pages at `https://swardle.github.io/len-story-calendar/`.

Use these notes whenever adding new months, events, family characters, or voiceovers so everything stays visually and vocally consistent.

---

## Key Files

- `index.html` — App shell and versioned script/stylesheet imports (`?v=v<N>`).
- `styles.css` — Theme colors, calendar cell styles, illustration palette (`--art-*`), and responsive mobile layout (`<= 640px`).
- `js/data.js` — Months, daily stories (3-step or 4-step), bilingual captions, and `AUDIO_CUES` narration timestamps.
- `js/art.js` — Flat geometric SVG characters (`CHARACTERS`, `svgHead`, `svgPerson`), scenes, buildings, and calendar icons.
- `js/audio.js` — MP3 playback with cue-synced step transitions and Web Audio SFX.
- `js/app.js` — Calendar & story UI rendering, month navigation, and Service Worker registration.
- `sw.js` — Offline PWA cache (`CACHE_NAME`, `ASSET_VER`, `AUDIO_CLIPS`).
- `audio/en/` & `audio/ja/` — Bilingual story narration MP3 files.

---

## 1. How to Draw People & Characters (`js/art.js`)

### Art Style Rules
- **Keep the flat geometric storybook style — never make characters realistic.**
- Faces are simple circles (`HEAD_R = 21`) with solid fill, no outline on the head or hair, two dot eyes (`r="2.8"`), a simple curved smile, and soft pink cheek circles (`opacity="0.75"`).
- Always use palette tokens from `C_PAL` (backed by `--art-*` CSS variables in `styles.css`) rather than raw hex colors.
- Keep hair simple and clean. **Watch out for neck/chin overlap on long hair:** `style: 'long'` uses two separate side hair drapes beside the shoulders with an open neck/chin — never draw a solid filled block across the chin/neck behind the head, as it looks like a hijab (especially when combined with hats like the Dec 24 chef hat).
- Whenever you change character art or add hats/scenes, preview the rendered SVG in a browser (including scenes with hats like Dec 24 and group scenes like Dec 25).

### Family Character Sheet (`CHARACTERS` in `js/art.js`)

Keep these likenesses consistent across all scenes:

| Key | Person | Hair & Style | Skin & Shirt | Extra Details |
|---|---|---|---|---|
| `len` | Len | `hairBlack`, `style: 'bangs'` (neat rounded hair with straight bangs) | `skinA`, `red` shirt, `blue` pants | `kid: true` |
| `mom` | Mom (Seiko) | `hairBlack`, `style: 'bob'` (chin-length center-parted bob) | `skinA`, `green` shirt | — |
| `dad` | Dad | `hairAuburn`, `style: 'wavyPart'` (wavy warm auburn parted hair) | `skinB`, `blue` shirt | `glasses: 'square'`, `stubble: true` |
| `grandma` | Canadian Grandma (Joanne) | `hairGray`, `style: 'wavyBob'` (wavy silver-gray chin-length bob) | `skinB`, `purple` shirt | `glasses: 'square'` |
| `grandpa` | Canadian Grandad (Ray) | `hairWhite`, `style: 'smoothBald'` (smooth bald head) | `skinB`, `teal` shirt | `glasses: 'square'`, `beard: true` |
| `lynne` | Auntie Lynne | `hairBrown`, `style: 'long'` (sleek long dark-brown hair, open neck) | `skinB`, `gold` shirt | — |
| `uncle` | Uncle Troy | `hairGray`, `style: 'spiky'` (short spiky silver-gray hair) | `skinB`, `greenDark` shirt | `goatee: true` |
| `connor` | Connor (Lynne & Troy's son) | `hairBrown`, `style: 'short'` (short neat brown hair) | `skinB`, `orange` shirt | — |
| `megan` | Megan (Connor's partner) | `hairBlond`, `style: 'long'` (long blonde hair, open neck) | `skinB`, `pink` shirt | — |
| `devin` | Devin (Lynne & Troy's son) | `hairBlack`, `style: 'short'` (short dark hair) | `skinB`, `redDark` shirt | `stubble: true` |
| `faith` | Faith (Devin's partner) | `hairBrown`, `style: 'long'` (long dark-brown hair, open neck) | `skinB`, `lavender` shirt | — |
| `otto` | Oto-chan (オトちゃん) | `hairBlack`, `style: 'short'` | `skinA`, `teal` shirt | Spelling is **Oto-chan / オトちゃん** (not オット) |
| `riona` | Riona (リオナ) | `hairBlack`, `style: 'pony'` | `skinA`, `pink` shirt | `kid: true` |
| `ikki` | Ikki (イッキ) | `hairBlack`, `style: 'short'` | `skinA`, `orange` shirt | `kid: true` |
| `sensei` | Teacher (先生) | `hairBlack`, `style: 'bun'` | `skinA`, `lavender` shirt | `glasses: true` |

### Supported Character Options in `svgHead()` & `svgPerson()`
- **`style`:** `'bangs'`, `'bob'`, `'wavyBob'`, `'long'`, `'pony'`, `'bun'`, `'curly'`, `'wavyPart'`, `'spiky'`, `'smoothBald'`, `'bald'`, `'tuft'`, `'short'` (default).
- **`glasses`:** `'square'` (rounded rectangular frames) or `true` (round frames).
- **Facial hair:** `beard: true` (full white/silver beard), `goatee: true` (neat gray goatee), `stubble: true` (subtle light chin stubble).
- **Size & height:** `kid: true` draws a shorter child body (`bodyH = 36`), and `build` supports `'tallest'` (`dad`, `bodyH = 75`), `'tall'` (`grandpa`, `uncle`, `connor`, `devin`, `bodyH = 70`), `'petite'` (`grandma`, `lynne`, `megan`, `bodyH = 54`), or default (`bodyH = 58`).
- **`svgPerson()` pose props:** `{ look, wave, cheer, hat, backpack }` (e.g., `hat: 'santa'`, `hat: 'chef'`, `hat: 'winter'`).

---

## 2. How to Generate Voiceovers (`audio/en/` & `audio/ja/`)

Each day's story uses **one MP3 file per language** containing all steps (3 steps or 4 steps) separated by short silences. `AUDIO_CUES` in `js/data.js` tells `js/audio.js` the exact timestamp (in seconds) when each next step begins.

### Recommended Voices & Encoding

#### English (`audio/en/*.mp3`) — Kokoro-82M (`af_bella`)
- **Engine:** `kokoro-onnx` (Kokoro-82M local neural TTS, using `kokoro-v1.0.int8.onnx` + `voices-v1.0.bin`).
- **Voice settings:** `voice="af_bella"`, `speed=0.92`, `lang="en-us"`. Warm, gentle, natural storybook tone.
- **Stitching & encoding:**
  - Kokoro outputs native `24000 Hz` mono `float32` audio per step.
  - Trim leading/trailing silence, apply a short `~10 ms` fade-in and fade-out to each step, insert `0.65 s` of silence between steps (recording each step's start time for `AUDIO_CUES`), and add `~0.35 s` trailing silence.
  - Encode **once** (single-pass) to MP3 at `24000 Hz`, mono, `96 kbps`, `fltp` format via PyAV (`libmp3lame`) or `ffmpeg`.
- *(Note: The original December clips `home.mp3` and `dec-17`..`dec-30` were generated earlier with a warm cloud TTS voice; `af_bella` is the closest warm local voice without needing a paid API key.)*

#### Japanese (`audio/ja/*.mp3`) — `edge-tts` (`ja-JP-NanamiNeural`)
- **Engine:** `edge-tts`
- **Voice settings:** `voice="ja-JP-NanamiNeural"`, `rate="-4%"`, **`pitch="+0Hz"`**.
- **Stitching & encoding (CRITICAL — lossless frame concat):**
  - `edge-tts` outputs `24000 Hz`, `48 kbps`, mono MPEG-2 Layer III (`144 bytes` per `0.024 s` frame).
  - **Do NOT decode and re-encode `edge-tts` MP3s** — double-lossy re-encoding creates audible crackling!
  - Instead, extract the raw 144-byte MP3 frames from each step (trimming silent edge frames with 2 leading / 4 trailing pad frames for bit-reservoir safety) and concatenate them directly with ~25 silent 144-byte frames (`0.60 s`) between steps and ~14 silent frames (`0.34 s`) at the end.

### What to Avoid (Lessons Learned)
- **Never apply pitch shifts (`+3Hz`, `+12Hz`, etc.) in `edge-tts`:** Pitch shifting sounds robotic or warbly on phone speakers.
- **Avoid these English `edge-tts` voices:** `en-US-AnaNeural` (too squeaky/cartoonish), `en-US-AvaMultilingualNeural` (too firm/formal), `en-US-JennyNeural` with pitch shift (robotic).
- **Avoid harsh white-noise bursts in Web Audio SFX (`js/audio.js`):** Use gentle triangle/sine chimes instead so audio never sounds crackly on mobile speakers.

### Updating Cue Timings & Offline Cache
1. Add/update `AUDIO_CUES['en/<clip>']` and `AUDIO_CUES['ja/<clip>']` in `js/data.js`:
   ```js
   'en/feb-01': { cues: [2.98, 7.12], duration: 10.35 },       // 3-step story (2 cues)
   'en/feb-02': { cues: [2.98, 7.12, 12.72], duration: 15.76 }, // 4-step story (3 cues)
   ```
2. Add any new clip name (without `.mp3`) to `AUDIO_CLIPS` in `sw.js`.
3. Listen to at least one generated clip to verify there is no crackle, cutoff, or mispronunciation (especially Japanese names like `オトちゃん`, `リオナ`, `イッキ`).

---

## 3. Calendar Visual Conventions (`js/data.js` & `styles.css`)

To make weekday routines and weekends easy for Len to tell apart at a glance:
- **Tue–Fri (Daycare):** Warm yellow cards (`--plan`).
- **Mondays (Daycare + Canadian Grandma/Grandad call):** Soft lavender cards (`--day-mon-bg`) with backpack + Canadian maple-leaf phone icon.
- **Saturdays (日本語学校 + Mommy teaching English):** Soft sky-blue cards (`--day-sat-bg`), blue date numbers, `あ` + `ABC` icons, separated from weekdays by a bold divider after Friday.
- **Sundays (Home days):** Soft blush-pink cards (`--day-sun-bg`), coral-red date numbers, home badge.
- **Special party days (e.g., Jan 2 Oshogatsu):** Festive red-to-gold gradient (`--party-bg`) with gold inner border.
- **Active routine days** omit the redundant home sleep badge in the calendar cell so activity icons stay large and centered on phone screens.

---

## 4. Cache-Busting & Deploying to GitHub Pages (Important!)

Because this app is an offline PWA with a Service Worker, mobile phones can get stuck on old versions unless you bump the version consistently:

1. **Bump the version number (`v16` -> `v17`, etc.) in ALL THREE files in the same commit:**
   - `index.html` — `?v=v<N>` on `styles.css` and every `js/*.js` script tag.
   - `js/audio.js` — `?v=v<N>` on the MP3 `nextSrc` URL.
   - `sw.js` — `CACHE_NAME = 'len-calendar-v<N>'` and `ASSET_VER = 'v<N>'`.
2. **Never break the Service Worker navigation fetch:** In `sw.js`, always fetch `request.url` (a string), NOT `fetch(request, { cache: 'no-cache' })` on a `mode: 'navigate'` `Request` object (Chrome throws a `TypeError` and falls back to stale cached `index.html`).
3. **Syntax-check before pushing:**
   ```bash
   node --check js/data.js && node --check js/art.js && node --check js/audio.js && node --check js/app.js && node --check sw.js
   ```
4. **Wait ~60 seconds after `git push origin main`** for GitHub Pages (`pages-build-deployment`) to finish, then share a cache-busted link like `https://swardle.github.io/len-story-calendar/?v=<N>#2027-01`.
