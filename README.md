# TANGAN

**Six locked boxes. You open them with your hands.**

TANGAN (Indonesian for "hands") is an escape-room anthology that runs in a browser and is played with a webcam. There is no controller and no mouse: the game tracks your hands and puts them inside each room.

A shop that is only open at night. A shopkeeper who wants to shake your hand before he lets you near the shelf. Five boxes, each one a different room with a different look and a different rule about what hands can do, and a sixth that only appears when the others are open.

## The boxes

| Box | Setting | Look | What your hand is |
|---|---|---|---|
| **Omah Dalang** | A Javanese shadow-puppet stage, voiced in Javanese with English subtitles | Lamplit dither, after *Return of the Obra Dinn* | A shadow. Two hands make a bird. |
| **Depth 300** | A sinking submarine, 1962 | Green phosphor line-screen | The only light. To hide, you cover your real camera with your palm and the screen goes black with you. |
| **The Ashgrove Séance** | A Victorian parlour, seven candles | Scratchboard engraving | A window: frame the table with your fingers to see what is hidden. |
| **The Deepforge Vault** | A dwarven forge | Flat colour and ink line, after *Sable* | Fire in the right hand, frost in the left. An open hand pours it out. |
| **Halcyon Station** | An orbital station with one visitor at the airlock | White room, black tools, red threat, after *SUPERHOT* | Proof that you are alive. The thing outside has a recording of your hand, taken from your own camera. |
| **The Sixth Box** | The shop counter | All five, one after another | Everything above. |

## Play it

You need a webcam and a desktop browser (Chrome, Edge or Safari). The camera picture is processed in your browser and never leaves it.

Run it locally:

```
python3 -m http.server
```

then open http://localhost:8000. The camera only works over HTTPS or on localhost.

## How it is built

- Plain HTML, CSS and JavaScript modules. No build step, no server code.
- [three.js](https://threejs.org) for the 3D rooms (vendored in `vendor/`).
- [MediaPipe Hand Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) for hand tracking, loaded from a CDN when the camera is turned on.
- One full-screen shader pass per room gives each box its look (`js/engine.js`).
- Each room is one file in `js/rooms/`.
- Voices, music and sound effects were generated with ElevenLabs.

Made by Dimas Aryo, built with Claude.

The rest of this file is design and development notes.

## Your hand on screen

The hand in the room is your own hand as you would see it from where you sit, not a mirror. Hold your palm to the camera and you see the back of your hand; make a fist and your fingers fold away behind it; turn it on its side and it turns on its side. The camera's 3D hand points are rotated into your point of view, so whatever points at the camera points into the room.


## What happens when you lose

- **Depth 300**: three deaths. The thing at the glass sees you (light on or moving, after one warning), two wrong ballast orders implode the hull, or the water reaches the lamp. The knock code is different every run.
- **The Ashgrove Séance**: each candle that dies brings her closer. At four and two candles she shows in the room; at none she crosses the table.
- **The Deepforge Vault**: seen three times by the sentinels, overheating the forge three times, or the Warden waking.
- **Halcyon Station**: pulling the airlock lever, or running out of oxygen.
- **Omah Dalang**: no deaths. If dawn comes first, the story waits.

The shelf remembers which boxes you have opened and your best time (stored in the browser).

## One rule about hands per box

- **Omah Dalang**: your shadow is real.
- **Depth 300**: your open hand is the only light. A closed hand is dark, so you cannot work and see at once. The last lock is knocked on the hull, a different order every run, and you may only use light while its eye is shut.
- **The Ashgrove Séance**: something else moves your hand.
- **The Deepforge Vault**: what you hold too long burns you. The ladle and the key must be let go before your hand glows white.
- **Halcyon Station**: your hand is the proof that you are human.

## The sixth box

When all five are open, a sixth appears on the shelf. It has five seals, one for each rule, and the whole picture changes to that room's look as each seal breaks. The shop's mark, an open hand in a square, is hidden once in every room and sits on the lid of the sixth.

## Two hands

A second hand in view is a second hand in the game. In the developer mouse mode, hold Space to leave a hand where yours is.

- **Depth 300**: the second hand can hold the light while the first one works.
- **Omah Dalang**: the ogre comes back too big for one shadow.
- **Halcyon Station**: the escape pod is interlocked and needs one hand on ARM while the other pulls LAUNCH. The airlock lever needs only one.

## Leaving a box

The X in the top-left corner, or Esc, pauses the room and asks whether to leave. Esc again resumes. Esc also skips the hands lesson.

## Camera required, and how to test without one

The game only starts once the camera is on; there is no mouse mode for players. For development, add `?mouse` to the address to drive the hand with the mouse (hold to grab, arrow keys to reach in, keys 1 to 5 for fingers, Space for a second hand). `?test` does the same and also lets you open the sixth box early: on the shelf, press 6, or click the locked slot three times.

## Putting it online

This is a plain static site: no build step and no server code. Upload the contents of this folder (with `index.html` at the top level) to any static host that serves over HTTPS. The camera only works over HTTPS or on localhost.

- **Netlify:** drag the unzipped folder onto app.netlify.com/drop.
- **Vercel:** `npx vercel` inside the folder, accepting the defaults.
- **GitHub Pages:** push the folder's contents to a repository and turn on Pages for the main branch.

Hand tracking is downloaded from a public CDN the first time someone turns the camera on, so players need to be online.

## Hand shapes

Some locks want a shape made with both hands.

- **Cup** (two curved hands side by side): feeds the lamp in Omah Dalang about four times faster than sheltering it with one hand.
- **Bird** (two open hands together): in Omah Dalang the lost song is five loose notes, and only a bird's shadow can catch them. Let the shape fall apart and the last note escapes.
- **Frame** (thumb and first finger of each hand, held apart like a photograph): in the séance, what she scratched into the table only shows through it.

In developer mouse mode these are the C, B and F keys.

## Other things the hands do

- **The handshake.** The first time you pick a box, the shopkeeper wants to see your hand, have you reach in and take his, shake it, and then see the other one. This replaces the old lesson.
- **Telemetry in Halcyon.** Hold your hand in the ring and the station draws its tremor. A hand resting on a desk reads as too steady and is rejected. The visitor at the airlock draws a flat line.
- **The mirror in the séance.** In the last stage it shows your own camera, and something behind you that gets closer. The picture never leaves your browser.
- **A different hand in each box.** A thick glove with a cuff in the submarine, thin pale bones at the séance, heavy and soot-black in the vault.
