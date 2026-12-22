# TANGAN

**Horror escape rooms you play with your real hands, and your real eyes.**

![The shop: reach for a box and it opens](docs/shop.jpg)

TANGAN (Indonesian for "hands") runs in a browser and is played with a webcam. No controller, no mouse. The camera reads your hands and puts them inside each room, and it reads your face: some things only move when you blink, and the only way to hide is to shut your eyes.

A shop that is only open at night. A shopkeeper who wants to shake your hand before he lets you near the shelf. Three boxes, each with a different room inside it. Then a fourth, that he says is not his.

| | |
|---|---|
| ![Omah Dalang](docs/dalang.jpg) | ![Depth 300](docs/depth300.jpg) |
| ![The Ashgrove Séance](docs/seance.jpg) | **?** |

## The boxes

| Box | Setting | Look | What your hands do there |
|---|---|---|---|
| **Omah Dalang** | A Javanese shadow theatre, voiced in Javanese with English subtitles. Eerie, never loud. | Lamplit ordered dither | They cast shadows. One hand is enough: wave it for a bird, two fingers for a mouse-deer, open and shut for a crocodile. |
| **Depth 300** | A sinking submarine, 1962 | Green phosphor and red flare light | They are the torch, and later they throw flares, because what is in the passage goes to light. |
| **The Ashgrove Séance** | A Victorian parlour, and what is upstairs | Scratchboard engraving | They move the planchette, and part the coats in the wardrobe you are hiding in. |
| **The fourth box** | Opens when the other three have | | |

Between one room and the next there are no cuts. You lift the lid and go down into the box. You go through the cloth of the shadow screen, through the mirror, out through the hatch.

## Play it

You need a webcam, a desktop browser (Chrome, Edge or Safari), and enough light on your face and hands to see them by. Sit an arm's length from the screen.

`facetest.html` is a two-minute check that tells you what the camera can read where you are sitting: blinks, shut eyes, leaning, looking away.

Run it locally:

```
python3 -m http.server
```

then open http://localhost:8000. Cameras only work over HTTPS or on localhost.

### What the camera is used for

The picture is processed in your browser and is never uploaded. When something frightens you the game may keep one still of your face in the open tab, to show you afterwards and put on your result card. It is not saved anywhere else and is gone when the tab closes, unless you save the card yourself.

## How it is built

- Plain HTML, CSS and JavaScript modules. No build step, no server code.
- [three.js](https://threejs.org) for the rooms (vendored in `vendor/`).
- [MediaPipe](https://ai.google.dev/edge/mediapipe/solutions/guide) for hands, face and, in the fourth box, for telling you apart from your own room. The library and the hand model load from a CDN when the camera is turned on; the face and person models are in `models/` (Apache 2.0).
- What lives in the submarine is built in code too (`js/hale.js`).
- One full-screen shader pass gives every box its look (`js/engine.js`).
- One file per room in `js/rooms/`.
- Voices, music and sound effects were generated with ElevenLabs.

Made by Dimas Aryo.

---

# Notes

## Your hand

The hand in the room is your own as you would see it from where you sit, not a mirror. Hold your palm to the camera and you see the back of your hand; make a fist and the fingers fold away behind it. Every bone has a fixed length, so the hand can bend and turn but never stretch. Nothing in the game ever takes it away from you or makes it lag.

The first time a room needs a new movement, a pale hand shows it once in the right place and leaves as soon as you do it yourself.

## Your eyes

Hiding means not looking. Any honest way of not looking counts: eyes shut, hands over your eyes, a palm over the camera, head turned away. Sound tells you when it is safe. The shopkeeper learns what your shut eyes look like the first time he asks you to close them, so it also works for people whose eyes read as half shut.

If the camera cannot find your face, covering the lens or taking your hand out of view hides you, and where a blink would matter the light in the room flickers instead. A hand held up in front of your face is not read as shut eyes.

Leaning moves the view, so you can look round things.

## Difficulty

Most mistakes are near misses: the first one costs you a fright, the second one kills you. After two deaths in a row a box quietly gives you more time. "From where you fell" starts again at the room that killed you. What hunts you reacts to what you do (light, noise, being looked at), and where things are changes every time.

## Development

- `?mouse` plays without a camera: hold to grab, up and down arrows to reach, 1 to 5 for fingers, Space for a second hand, B / F / C for bird, frame and cup, E to shut your eyes, N to blink, H to cover the camera, J / L to lean. `?noflick` turns off the flickers that stand in for blinks.
- `?cpu` runs the trackers without the graphics card.
- `T3.start('sub')`, `T3.skip()` and `T3.R.jump('crawl')` in the console move around a box in either mode.

## Putting it online

A static site: upload the folder, with `index.html` at the top level, to any host that serves over HTTPS.
