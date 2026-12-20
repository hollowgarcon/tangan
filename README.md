# TANGAN — five rooms, two hands, no controller

A browser escape-room anthology controlled by your hands through the webcam (MediaPipe hand tracking). Every gesture also works with a mouse.

## Run it locally

```
cd tangan
python3 -m http.server 8000
```

Open http://localhost:8000. Browsers only allow the camera on `https://` or `localhost`, so opening `index.html` straight from disk will not work.

## Put it online (free, about 5 minutes)

**GitHub Pages**
1. Create a new public repo, e.g. `tangan`.
2. Upload everything in this folder (keep the `js/` structure).
3. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/root`.
4. The game goes live at `https://<you>.github.io/tangan/`.

**Netlify Drop**: drag the folder onto https://app.netlify.com/drop.

For your own domain, both services let you add a custom domain such as `tangan.yourname.com`.

## Voice lines (ElevenLabs)

`voice-script.csv` lists every line: ID, room, voice, text, subtitle and target file path. Casting prompts are in the design doc.
1. Generate each line in ElevenLabs and export it as MP3.
2. Save it at the path in the `file` column, e.g. `audio/vault/DV-01.mp3`.
3. Any missing file falls back to the browser's built-in voice automatically, so you can add lines a few at a time.

Have a fluent speaker check the Javanese lines (Omah Dalang) before you generate them.

## Controls

| Gesture | Hand | Mouse |
| --- | --- | --- |
| Grab / pinch | Make a fist or pinch | Hold the button |
| Twist | While grabbing, turn your wrist (two hands = steering wheel) | Hold and drag in a circle |
| Pull | Grab and move your hand down | Hold and drag down |
| Swipe | Open hand, fast sideways move | Fast drag, or ← → |
| Push | Open palm, move it quickly toward the camera | Double-click |
| Fingers | Hold up 1–10 fingers for a second | Number keys |
| Hand distance | Move your hand closer to or farther from the camera | Scroll wheel |
| Buttons | Hover your hand over them until the bar fills | Click |

## Structure

```
index.html, style.css
js/input.js     hand tracking + mouse fallback -> one shared input object
js/widgets.js   reusable mechanisms: rotator, draggable, puller, hoverHold, striker, pager, fingerEntry, tracer, stillness, tapper
js/audio.js     synthesized SFX and ambience, voice playback with TTS fallback, subtitles
js/core.js      boot, calibration, lobby, room runner, timer, hints, deaths, checkpoints, result card
js/rooms/*.js   the five rooms; each is data plus six puzzle builders
```

To skip a puzzle while testing, open the browser console and run `TANGAN.skip()`.
