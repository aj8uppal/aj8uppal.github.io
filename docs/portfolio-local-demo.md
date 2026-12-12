# Local portfolio review

Use Node.js 24.15 or newer on macOS or Linux.

## Live local review

Run `npm run portfolio:local` and open <http://127.0.0.1:4340/>. This starts
Astro dev with the current sources. Ctrl+C stops the processes together.
The compiled review below uses the same port, so run one launcher at a time.

The launcher prepares named copies of the multiplayer games in
`node_modules/.cache/portfolio-games/`. The source checkouts stay untouched.

- Wickward uses `~/kagari-lantern-oath/8bit-mmo` or `WICKWARD_SRC`. Ports
  4352 and 4353 serve the game server and client on loopback. Play enters as
  Traveler using the game's local sign-in. The static site links to the solo
  chapter at `/lantern-roads/`.
- Emberwilds uses `~/rotmg-3d` or `EMBERWILDS_SRC` on port 4351 when the
  checkout includes `classes.ts`, `enemies.ts`, `items.ts` and `projectiles.ts`
  in `src/shared/data/`. Git ignores this directory in the original project.
  Without those files, the portfolio shows a staged scene from the renderer
  and a live pattern demo at `/portfolio/work/emberwilds/`.

## Exploring the campsite

Open the homepage in a fresh browser profile to start with an empty campsite.
Try **Catch the wind** on Vaelen, then select the star beside its genre.
A sailboat appears on the lake and the campfire sends a ship into the sky.
Select the fire again to cycle through the other projects. Escape clears
the constellation. The browser keeps only the explored project keys in
`aj.camp.v1` on that origin. Hovering over a recording leaves the camp alone.

The scene follows the device clock. Select the moon to pin night, or the
clock to follow local time again. To see the aurora, select night just after
opening the page and leave the scene visible for about 20 seconds. A lone
shooting star can appear after 50–88 seconds at dawn, dusk or night. Later
streaks are 85–150 seconds apart. Tap the sky to send one through that spot.
The timer stops when the scene is offscreen or paused.
Reduced motion starts paused and shows a complete constellation
when you select the fire. Sound starts off on every visit.

## Compiled review

```sh
npm run build
npm run portfolio:review
```

The default launcher serves the production build at the portfolio root. It does not advertise comparison routes that are absent from an ordinary build. After editing source or assets, rebuild before reviewing:

```sh
npm run build
npm run portfolio:review
```

The comparison directions are review-only routes. Build and launch them with:

```sh
npm run build:lab
PORTFOLIO_REVIEW_MODE=lab npm run portfolio:review
```

`build:lab` injects `/portfolio/editorial/`, `/portfolio/studio/`, `/portfolio/field-notes/`, `/portfolio/observatory/`, `/directions/`, and `/alternate/`. Dev mode resolves those routes too. They are not expected to exist in a plain production build. The launcher checks the requested mode when reusing port 4340: a lab review will not reuse a production-only server, and a production review never advertises comparison routes.

| Destination                           | URL                                        | Availability                          |
| ------------------------------------- | ------------------------------------------ | ------------------------------------- |
| Worldbuilder portfolio                | http://127.0.0.1:4340/                     | production and lab                    |
| Five-direction comparison             | http://127.0.0.1:4340/directions/          | dev or lab                            |
| Alternative directions                | http://127.0.0.1:4340/portfolio/editorial/ | dev or lab                            |
| Collection                            | http://127.0.0.1:4340/built/               | production and lab                    |
| Archived previous portfolio           | http://127.0.0.1:4340/previous/            | production and lab                    |
| Boundary                              | http://127.0.0.1:4340/boundary/            | when `public/boundary/` is staged     |
| Driftfall                             | http://127.0.0.1:5301/                     | when its frozen snapshot is available |
| Bring Something Home (1.4.0 snapshot) | http://127.0.0.1:5303/                     | when its frozen snapshot is available |

The launcher reuses a server only when its title and app-specific health response identify the expected app. Reused processes remain owned by whoever started them; Ctrl+C stops only processes created by this launcher. It never changes a review port or kills an unrelated listener.

The portfolio’s Bring Something Home card opens the newer [public 1.4.1 release](https://bring-something-home.fly.dev/). The local snapshot below is retained for isolated review.

## Frozen game builds

By default the launcher reads:

```text
../data/portfolio-builds/2026-09-05/
├── driftfall/
│   ├── package.json
│   ├── node_modules/
│   ├── dist/index.html
│   └── server/index.js
├── bring-something-home/
│   ├── package.json
│   ├── node_modules/
│   ├── dist/index.html
│   └── dist-server/server/main.js
└── state/                         # created by the launcher
```

These are complete production snapshots with installed dependencies. The launcher runs them with disposable `DATA_DIR` or `DATA_PATH` values; it does not build, install, copy project checkouts, or open saved player data.

To use another snapshot set:

```sh
PORTFOLIO_BUILD_DIR='/absolute/path/to/frozen-builds' npm run portfolio:review
```

The override names the parent containing both game directories. Each launch that starts a process creates a fresh `state/review-*` directory. A reused server keeps its existing state unchanged.

## Checks and troubleshooting

```sh
node scripts/start-portfolio-review.mjs --check
```

`--check` inspects fixed ports, the compiled root page, and required snapshot files without creating state or starting processes. Set `PORTFOLIO_REVIEW_MODE=lab` when checking a comparison build.

The verification commands have separate scopes:

- `npm run verify` is the production gate for the root Worldbuilder page.
- `npm run verify:portfolio:lab` checks the injected comparison directions and their cases against a `build:lab` output.
- `CAPTURE_CHANNEL=chrome npm run verify:legacy -- http://127.0.0.1:4340/` checks the archived `/previous/` page. Its canopy tests require dev or a lab build.

If a fixed port answers as another app, an unhealthy app, or a non-HTTP listener, the launcher fails before starting anything. Inspect and resolve that listener yourself. A newly started service has 60 seconds to answer its expected page and health response. Ctrl+C gracefully stops only this launch's process groups.

The launcher serves compiled output with Astro preview. This matters because Astro development mode and the published static server do not resolve every `public/` directory index in the same way. Loopback URLs are local review destinations, not deployment claims.
