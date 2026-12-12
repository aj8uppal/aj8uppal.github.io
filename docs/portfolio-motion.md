# Portfolio preview recordings

The eight selected projects use recordings from the apps, including a staged
scene in the Emberwilds renderer. The homepage and project pages use
`src/data/lake-clips.ts` to pair each project with its poster and clip.
`src/alpine/main.ts` loads the clip on hover or Play. Reduced motion and
Save-Data leave hover previews off. Clips loop silently, one at a time.
Leaving a hover preview, moving the card offscreen or hiding the tab
detaches the video source. Each project page has its own gallery.

Vaelen, Murmuration and Eyeshot also have small interactive scenes drawn
for their cards in `src/alpine/studies.ts`. Their own buttons open them in
place of the video. They share the frame and release it on close, scroll
or a layout change. With reduced motion the canvas redraws only on input.
Hover playback leaves the campsite alone. Opening an interactive scene or
pressing Play adds that project's keepsake once playback starts.

The published Merovia clip retains the `emberdeep` filename. Wickward uses
`lantern-roads` and the island edition of Seventide uses `seventide-island`.
Emberwilds is the 3D game. The former `ember` clip and trailer are retired.

## Record the eight homepage previews

Start Astro preview on 127.0.0.1 port 4321 after a production build.
`PREVIEW_BASE` overrides that origin. Use hardware-accelerated Chrome,
FFmpeg with libx264, and ffprobe. From the repo root, pass one or more clip
filenames without extensions, or omit them for the full set.

```sh
node scripts/capture-lake.mjs vaelen deepvein
node scripts/encode-lake.mjs vaelen deepvein
npm run verify:footage
```

Captures go to `../data/portfolio-videos/plays/<clip>/` outside Git, or
`PORTFOLIO_MOTION_RAW`. Use a fresh directory for partial test runs.
Vaelen uses 420 consecutive frames of AJ's `~/Documents/vaelen_11_20.mov`
starting at 00:26.65. Override the path with `VAELEN_MOV`. The original
variable-rate recording plays slightly faster at 60 fps. The camera turn
and HUD are part of the recording.

For browser captures, scripted inputs drive the apps in disposable profiles.
The recorder advances each frame by 1/60 second. Eyeshot uses the compositor
at 3× scale to retain the paper behind the angle estimate. Seventide records
the second settlement and road in a solo game with its placement controls.
Merovia uses the game's room selector before moving and dodging with the
keyboard. Deepvein uses pointer travel between stacks. Wickward follows a
character over the bridge with the local server running in real time.
Both pixel games use integer scaling. Murmuration uses the built-in song
and blends the last 24 frames into the opening.

The encoder writes silent 1920×1080 H.264 at 60 fps and extracts
the first decoded frame for the WebP poster. The verifier checks timing,
dimensions, consecutive frame hashes and poster error for every clip.
The encoder also refreshes the four 960px phone previews shared with
`/v2/`. Use `node scripts/encode-lake.mjs --orbit-only` to recreate just
those files from the committed 1080p masters.
The scored trailers have their own masters and workflow in
`docs/portfolio-trailers.md`.

Deepvein and Merovia use local builds. Eyeshot, Seventide and
Murmuration use the public apps. The Emberwilds scene uses the map, models,
motion and lighting from `~/rotmg-3d` (override with `EMBERWILDS_SRC`).
The shared catalogs are missing in this checkout, so the capture supplies
costume colors and stages movement in the client. The case study labels it.

Wickward needs a separate local character at the canal inn. Once
`npm run portfolio:local` has prepared the game, run each command in its own
terminal from `node_modules/.cache/portfolio-games/Wickward`.

```sh
HOST=127.0.0.1 PORT=4362 DATABASE_URL='' DB_PATH=:memory: DEV_AUTH=1 START_ZONE=reach.canal-inn START_SPAWN=from-mill node --import tsx src/server/main.ts
LR_SERVER=http://127.0.0.1:4362 node node_modules/vite/bin/vite.js preview --port 4363 --host 127.0.0.1 --strictPort
```

## Reproduce the September capture batch

The following recipes apply to the September raw archive, including the
twelve saltline recordings. Preparing Eyeshot or Murmuration below overwrites
the matching homepage files with historical 720p versions. Re-encode those
two from the newer sequences after reproducing the old batch.

Use installed Chrome with hardware acceleration and FFmpeg with libx264 and
libvpx-vp9. No capture dependencies are added to the site's lockfile.

```sh
# Start the relevant local app servers separately. Both must serve source via Vite.
# Saltline: client on 5175, offline mode; Blockhold: Vite on 5344.
FFMPEG=/path/to/ffmpeg npm run portfolio:motion:capture
FFMPEG=/path/to/ffmpeg npm run portfolio:motion:prepare
```

Both commands accept project keys. `capture saltline` records all twelve styles;
`prepare saltline-painted` encodes just that recording. `SALTLINE_CAPTURE_URL` and
`BLOCKHOLD_CAPTURE_URL` override those local server addresses.
`PORTFOLIO_MOTION_RAW` overrides the external raw directory, whose default is
`../data/portfolio-videos/2026-09-06` relative to the repository.

The capture script opens disposable browser profiles. It does not modify app
source or existing personal saves. The public game recipes use fresh guest
pilots; the Bring Something Home guest is deleted afterward, while the Voidborne
guest follows the normal server pilot lifecycle. Saltline and Blockhold require the source
servers because their capture recipes use the apps' own development handles.
The other seven are captured over HTTPS from their public apps.

| Project              | Actual scene and input                                                                                                                                                                                                                                                                    |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Saltline             | Offline seed 4193, fair sea at time of day 0.735, full sail. The same capture view is reset for each of twelve actual visual styles. Physics and water continue during recording.                                                                                                         |
| Murmuration          | Built-in track at 55%, ribbon style, zoom 1.15. Audio drives the particles; audio is excluded from the recording.                                                                                                                                                                         |
| Blockhold            | Prepared level-40 account and 2,800 gold in a disposable profile; ten basic towers placed through the real build function. Tidereach's authored wave 27 runs normally. Enemy introductions are marked seen to keep their tutorial dialogs from pausing the battle. No score is submitted. |
| Cubit                | A fresh game played with 49 keyboard moves, then real slides, a mouse orbit and the Space layer fan. No leaderboard submission.                                                                                                                                                           |
| Eyeshot              | Actual Angle playground challenge, seed 4193, with a 64-degree target. Pointer input adjusts the arm, then Enter locks it in. The compositor is recorded because the grid is CSS behind a transparent canvas; frames are cropped to the challenge and retain their capture timestamps.    |
| Boundary             | Public 5.0.1 free-nets delivery: begin recording at the “Hit now” cue, bat 130ms later, then call the run 300ms after live play begins. The existing case photograph remains a separate historic 3.1 capture.                                                                             |
| Voidreach            | Public solo launch and undock in the Sparrow, then throttle and roll (W and D) toward an icy planet in Sol Ascendant. `debugLookAt` establishes the reviewed station-to-planet starting composition in the disposable solo scene.                                                         |
| Bring Something Home | Fresh public Arcanist account in Cindermeadow. Ordinary movement, autofire, dodge, nova and tonic inputs are recorded with the compositor: 531 frames across 9.96 seconds, including the held tail. No equipment interaction is recorded.                                                 |
| Voidborne            | Fresh public pilot in Orion Fringe with pilot combat at its default off state. The 10-second canvas clip records ordinary thrust, targeting, cannon, missile, phase-pulse input, lasers, hostiles, station and starfield; the flight HUD belongs to the separate 2.0 still capture.       |

Opaque canvas apps are recorded with `captureStream(60)`. Cubit and Eyeshot use
the browser compositor to retain their CSS backgrounds. Eyeshot's compositor delivered
about 49 changing frames per second, plus held frames. Deliverables are silent
1280 × 720 H.264 MP4 at 60 fps, with metadata at the front for streaming. The
poster is extracted from the **first decoded frame of the final encoded MP4**,
then passed through the site's responsive image pipeline. No invented frames,
color filters or generated gameplay are used.

`scripts/prepare-portfolio-motion.mjs` writes source hashes, sizes and frame
counts to `src/data/portfolio-motion-captures.json`. `--manifest-only` verifies
existing encodes without regenerating them. Raw video stays outside Git; final
clips live in `public/media/previews/` and posters in `src/assets/`.

`npm run verify` includes the media interaction checks in
`scripts/portfolio-motion-checks.mjs`: playback, pause, first-click behavior,
rapid changes, touch, keyboard, reduced motion, network failures,
no-JavaScript fallbacks and no eager video requests.
