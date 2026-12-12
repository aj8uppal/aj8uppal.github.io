/** The new portfolio's project records. Professional facts remain in content.ts;
 * app cards are derived from built.ts so curation is applied once. */
import { apps, type Built } from './built.ts';
export interface PortfolioFrame {
  image: string;
  label: string;
  alt: string;
  note: string;
  proof?: boolean;
}
export interface Project {
  key: string;
  name: string;
  status: string;
  kind: string;
  image: string | null;
  alt: string;
  summary: string;
  role: string;
  constraint: string;
  decision: string;
  evidence: string;
  href: string | null;
  stack: string;
  question: string;
  frames: PortfolioFrame[];
  proofFrames?: PortfolioFrame[];
  details?: string[][];
  local?: boolean;
}
const core: Project[] = [
  {
    key: 'notable',
    name: 'Notable Health',
    status: 'live',
    kind: 'Healthcare AI',
    image: null,
    alt: 'Voice AI and workflow testing at Notable Health.',
    summary:
      'I build the systems that identify patients on the phone and route their calls. I also led the release of automated testing for the workflows behind those calls.',
    role: 'Senior Software Engineer on the voice and conversations team since August 2022.',
    constraint:
      'A patient calling a health system needs to reach the right person without repeating the same private information at every handoff.',
    decision:
      'I built caller verification against Epic and Oracle Health, a transfer system that preserves identity, and fallback routing for provider outages.',
    evidence:
      'Our team’s platform handles about 250,000 patient calls a month. The verification system runs across five or more health systems.',
    href: null,
    stack: 'TypeScript · Python · React · PostgreSQL · Temporal · Twilio · FHIR · GCP',
    question: 'What happens when a patient calls?',
    frames: [],
  },
  {
    key: 'saltline',
    name: 'saltline',
    status: 'live',
    kind: 'Simulation / multiplayer',
    image: 'portfolio-saltline-sunrise',
    alt: 'A sailboat beneath a rising sun, with a warm path of light across the ocean in Saltline.',
    summary: 'A multiplayer sailing game with wind-driven physics and persistent cargo.',
    role: 'The sailing model, renderer, multiplayer and account persistence.',
    constraint:
      'Wind angle affects thrust, while the multiplayer service keeps players in the same sea.',
    decision:
      'Point of sail and heading determine thrust and speed toward a mark. The HUD shows relative wind, heel and velocity while you sail.',
    evidence: 'Live at saltline.app with accounts, persistent cargo and up to 20 players per sea.',
    href: 'https://saltline.app',
    stack: 'Babylon.js · Colyseus · WebSocket · Fly.io',
    question: 'Sailing physics and multiplayer.',
    proofFrames: [
      {
        image: 'saltline-proof-panel',
        label: 'The development panel',
        alt: 'The uncropped 16:46 capture, with controls for time of day, sea state, wind angle, crest sharpness and seed.',
        note: 'The uncropped 16:46 capture, with controls for time of day, sea state, wind angle, crest sharpness and seed.',
        proof: true,
      },
    ],
    frames: [
      {
        image: 'portfolio-saltline-moonlight',
        label: 'Moonlight on the water',
        alt: 'A sailboat crosses silver moonlight. Its cyan wake trails through dark water.',
        note: 'Captured in the running game by AJ. The HUD is hidden.',
      },
      {
        image: 'portfolio-saltline-sunrise',
        label: 'First light',
        alt: 'A sailboat beneath a rising sun, with a warm path of light across the ocean in Saltline.',
        note: 'Sunrise, from the same world.',
      },
      {
        image: 'portfolio-saltline-morning',
        label: 'Open water',
        alt: 'A sailboat on a clear blue morning, with bright sunlight scattered across the water.',
        note: 'Morning light on the procedural sea.',
      },
    ],
    details: [
      ['Hardening', "CSP script-src 'self' · frame-ancestors 'none' · full Permissions-Policy"],
    ],
  },
  {
    key: 'emberwilds',
    name: 'Emberwilds',
    status: 'prototype',
    kind: '3D bullet-hell MMORPG',
    image: 'portfolio-emberwilds-combat',
    alt: 'Three heroes weave through gold and violet spirals around a glowing Warden on a forest island.',
    summary:
      'A cooperative browser RPG with one life per hero. Each Warden fills the island with moving patterns of light. Your way through is the space between them.',
    role: 'I built the Three.js client, the server simulation, the network protocol and the generative soundtrack.',
    constraint:
      'A player has to be able to trust the gap they see in a moving pattern, even when the server is several frames ahead.',
    decision:
      'The server sends a recipe for an entire burst. Both sides calculate each position from the same start time, angle and motion curve. The server checks the player’s path against the pattern they actually saw.',
    evidence:
      'One burst occupies 38 bytes in the binary protocol, whether it contains one point or 200. The client renders the whole field in one instanced draw call.',
    href: null,
    local: true,
    stack: 'TypeScript · Three.js · WebGL 2 · Node.js · WebSocket · SQLite · PostgreSQL',
    question: 'How much data does a spiral need?',
    frames: [
      {
        image: 'portfolio-emberwilds-combat',
        label: 'Aurelion, the Prism Tyrant',
        alt: 'Three heroes dodge gold crescents and red diamonds circling a Warden.',
        note: 'I generate the terrain and creatures in code. The renderer draws the entire spiral in one pass.',
      },
      {
        image: 'portfolio-emberwilds-realm',
        label: 'Verdant Vale',
        alt: 'A sunlit faceted low-poly forest clearing with pine trees, glowing flora, a dungeon portal and rotating bullet volleys in Emberwilds.',
        note: 'The client rebuilds the 512 × 512 island from just two values, the map type and its seed.',
      },
    ],
    details: [
      [
        'Deterministic volleys',
        'Closed-form trajectories (straight, wave, arc, boomerang) let both client and server evaluate every bullet from one 38-byte spawn message.',
      ],
      [
        'Lag-compensated dodging',
        'The server accounts for each player’s rendering delay when it checks their path. A gap that was open on screen should still count.',
      ],
      [
        'Horizontal sharding',
        'Each server hosts a set of worlds. A spatial grid limits the updates a player receives to activity within about 21 tiles.',
      ],
    ],
  },
  {
    key: 'seventide',
    name: 'Seventide',
    status: 'live',
    kind: '3D island strategy',
    image: 'preview-seventide-island',
    alt: 'A hexagonal 3D island in a turquoise sea: fields, forests, pastures, clay pits and quarries with numbered tokens, hamlets, roads and wooden docks in Seventide.',
    summary:
      'Settle a hex island and trade your way to ten points. Play against a friend on the same screen, invite someone online or try one of four computer opponents.',
    role: 'I wrote the rules, built the island in PlayCanvas and connected web and iOS players to the same rooms.',
    constraint:
      'Everyone at the table needs to agree on who owns a road. Only you should know what’s in your hand.',
    decision:
      'One TypeScript rules engine runs both offline and on the room server. In an online match, the server checks each move and sends every seat its own view of the board.',
    evidence:
      'The board has 19 land tiles and nine harbors. I generate the hills, settlements, roads and even the dice in code, so the browser never has to download a 3D model.',
    href: 'https://7tide.app/',
    stack: 'TypeScript · PlayCanvas · Preact · Node.js · SQLite · Capacitor · Fly.io',
    question: 'How do you share a board and keep a hand private?',
    frames: [
      {
        image: 'preview-seventide-island',
        label: 'The island board',
        alt: 'The full hexagonal 3D island in Seventide surrounded by turquoise sea, harbors and coastal hamlets.',
        note: 'Every hex, road, settlement and dock is built procedurally in PlayCanvas.',
      },
      {
        image: 'preview-seventide',
        label: 'Seventide Globe edition',
        alt: 'A spherical hex planet of 162 tiles (150 hexagons, 12 pentagons) surrounded by sea and sailboats.',
        note: 'The offline edition uses 12 pentagons to close the gaps between 150 hexagons.',
      },
    ],
    details: [
      [
        'Rules & bots',
        'Choose Gentle, Steady, Shrewd or Expert. An optional variant adds buildable harbors and secret ambitions.',
      ],
      [
        'Online & iOS',
        'A five-letter code lets players in a browser and the iOS TestFlight build join the same room.',
      ],
      [
        'Globe edition',
        'In the offline edition the map wraps into a 162-tile sphere. A service worker caches the game for return visits.',
      ],
    ],
  },
  {
    key: 'merovia',
    name: 'Merovia',
    status: 'live',
    kind: '3D action roguelike',
    image: 'preview-emberdeep',
    alt: 'The Ember Knight approaches two glowing circles in a torchlit stone chamber.',
    summary:
      'Fight through seven floors to reach the Cinder King. Lose a run and the enemy who beat you can come back as your rival.',
    role: 'I built the dungeon generator, the renderer and combat controls, and the system that remembers your rivals.',
    constraint:
      'Most of the dungeon changes with every descent. I wanted a bad run to leave you with a reason to come back.',
    decision:
      'I save the history of your encounters in the browser. The Nemesis system reads that history when you start again, so an old rival can turn up in a new layout.',
    evidence:
      'Daily Rites use the UTC date as a shared seed. Two players can tackle the same challenge without connecting to a server, while each keeps a separate history.',
    href: '/merovia/',
    stack: 'Three.js · JavaScript · Vite · Web Audio · Gamepad & Touch',
    question: 'What survives a failed run?',
    frames: [
      {
        image: 'preview-emberdeep',
        label: 'Into the depths',
        alt: 'Glowing circles around the Ember Knight in a torchlit chamber in Merovia.',
        note: 'Light on the floor marks the next wave of enemies. Watch the edge of the room as the portal opens.',
      },
    ],
    details: [
      [
        'Choices on the way down',
        'Combine 43 boons and 32 relics across five biomes before taking on the endless Abyss.',
      ],
      ['Controls', 'Play with a keyboard and mouse, a gamepad or two on-screen sticks on a phone.'],
    ],
  },
  {
    key: 'wickward',
    name: 'Wickward',
    status: 'live',
    kind: '8-bit pixel-art MMO',
    image: 'preview-lantern-roads',
    alt: 'A lantern keeper on a cobbled street beside a canal bridge in Wickward.',
    summary:
      'Carry a lantern through the rain in a canal town. In the first chapter, The Lantern Roads, you’ll cross the district to relight five lanterns.',
    role: 'I built the isometric client, the game server and the tools for placing pixel art. I also scripted the quests.',
    constraint:
      'In co-op, the server decides where you can walk and which lanterns are lit. I wanted someone visiting this static site to be able to play alone without a second machine running the world.',
    decision:
      'For the solo edition I moved the server simulation into a Web Worker. Movement, combat and conversations use the same rules as the online game.',
    evidence:
      'The game advances 60 times a second in both editions. The first chapter includes 37 enemies, three of them bosses.',
    href: '/lantern-roads/',
    stack: 'TypeScript · Phaser 4 · Node.js · WebSocket · Web Worker',
    question: 'Where does the server go when you play alone?',
    frames: [
      {
        image: 'preview-lantern-roads',
        label: 'Rain in the canal ward',
        alt: 'Rain falls on the bridge between the canal houses in Wickward.',
        note: 'The rain falls on a separate layer so it can move smoothly across the pixel grid.',
      },
    ],
    details: [
      [
        'Simulation',
        'In co-op the browser exchanges messages with a Node server over WebSocket. In solo play those messages stay in the tab.',
      ],
      [
        'Chapter 1',
        'Start at the Lantern Inn. Speak to Mara at the counter before heading out into the rain.',
      ],
      [
        'Playability',
        'Press M for the map or H for the keeper guide. You can remap the controls or use a gamepad.',
      ],
    ],
  },
  {
    key: 'murmuration',
    name: 'Murmuration',
    status: 'live',
    kind: 'Audio / WebGPU',
    image: 'murmuration-lead-ribbon',
    alt: 'murmuration in ribbon style: a dense violet and white form of drawn-out particle streaks against black, filling most of the frame.',
    summary:
      'Watch a song take shape. Pitch, rhythm and the way sound moves between speakers all steer the particles.',
    role: 'I wrote the audio analysis, the WebGPU renderer and the controls for switching between visual styles.',
    constraint:
      'A sustained chord and a snare hit can be equally loud. I wanted each to make a different mark on the screen.',
    decision:
      'I measure the balance of notes, how quickly the spectrum changes and which sounds sit in the center of the stereo field. A compute shader uses those signals to move and stretch each particle.',
    evidence:
      'In a recorded run at 1800 × 3043, GPU time rose from 8.07 ms for 620,000 particles to 11.85 ms for 1.2 million. The GPU model wasn’t recorded.',
    href: 'https://aj8uppal.github.io/murmuration/',
    stack: 'WebGPU · compute shaders · Canvas · audio analysis',
    question: 'What does a snare hit look like?',
    proofFrames: [
      {
        image: 'murmuration-proof-interface',
        label: 'The live interface',
        alt: 'The full murmuration window: a sparse violet and white constellation of particles on black, and along the bottom a bar reading Pink Floyd - Shine On You Crazy Dia..., 4:21 of 13:35, a waveform, then PARTICLE, CONSTELLATION, SENS 1.6X, FULL, 106 FPS and the key hints beside them.',
        note: 'Press B to change the render mode or V to change the visual style.',
        proof: true,
      },
    ],
    frames: [
      {
        image: 'murmuration-frame-ribbon',
        label: 'Ribbon',
        alt: 'murmuration, ribbon style.',
        note: 'Ribbon style stretches the particles into trails.',
      },
      {
        image: 'murmuration-frame-constellation',
        label: 'Constellation',
        alt: 'murmuration, constellation style.',
        note: 'Constellation style draws the field as separate points.',
      },
      {
        image: 'murmuration-frame-lull',
        label: 'Quiet passage',
        alt: 'murmuration during a quiet passage.',
        note: 'A quieter passage, with a smaller, sparser particle field.',
      },
    ],
    details: [
      ['Signal', 'Chroma key detection · autocorrelated spectral flux for tempo'],
      ['Separation', 'Centre-versus-sides analysis gives 3.5× separation on the bundled track'],
      ['Styles', 'Nebula · ink · constellation · ribbon · etching'],
    ],
  },
  {
    key: 'blockhold',
    name: 'Blockhold',
    status: 'live',
    kind: 'Voxel tower defense',
    image: 'blockhold-lead-battle',
    alt: 'Blockhold in a live battle: voxel towers defend a road against an incoming wave.',
    summary: 'Voxel tower defense with ten maps, 249 authored waves and three special boards.',
    role: 'The voxel modeler, fixed-step simulation, maps, waves and balance.',
    constraint:
      'A campaign with branching towers, multiple roads, heroes and endless mode must stay small enough to load while remaining deterministic and testable.',
    decision:
      'Models use colored boxes, sounds are synthesized in Web Audio, and icons are drawn as SVG. A fixed 60Hz simulation runs independently of rendering.',
    evidence:
      'Live and installable, with ten maps, 249 authored waves, three heroes and an endless mode.',
    href: 'https://aj8uppal.github.io/blockhold/',
    stack: 'JavaScript · WebAudio · SVG · fixed-step simulation',
    question: 'Models, sound and simulation.',
    frames: [
      {
        image: 'blockhold-frame-greenhollow',
        label: 'Greenhollow',
        alt: 'Greenhollow, the first board, with one road and thirteen tower plots.',
        note: 'Greenhollow, the first board, with one road and thirteen tower plots.',
      },
      {
        image: 'blockhold-frame-veiltide',
        label: 'Veiltide surge',
        alt: 'Frostmere Pass under a surge: empowered waves, violet sky, both frozen roads engaged.',
        note: 'Frostmere Pass under a surge: empowered waves, violet sky, both frozen roads engaged.',
      },
      {
        image: 'blockhold-frame-cinderwake',
        label: 'Cinderwake',
        alt: 'Cinderwake Caldera, with three roads through dark terrain and nearby lava.',
        note: 'Cinderwake Caldera, with three roads through dark terrain and nearby lava.',
      },
      {
        image: 'blockhold-frame-tidereach',
        label: 'Tidereach',
        alt: 'Tidereach Causeway, the widest board in the game: five roads, and a tide that closes them.',
        note: 'Tidereach Causeway, the widest board in the game: five roads, and a tide that closes them.',
      },
    ],
    details: [
      ['Campaign', 'Four tower families · three tiers · two elite branches · two crowns'],
      [
        'Special boards',
        'Sunderfall has four roads at four heights; Tidereach reroutes when causeways close',
      ],
    ],
  },
  {
    key: 'cubit',
    name: 'Cubit',
    status: 'live',
    kind: 'Game / interaction',
    image: 'cubit-lead-peek',
    alt: 'Cubit: a 3 by 3 by 3 cube of colored tiles, opened to reveal its layers.',
    summary:
      '2048, cubed: slide and merge inside a 3×3×3 cube, across six directions instead of four.',
    role: 'The engine, renderer, input controls and synthesized sound.',
    constraint:
      'The cube has six slide directions and interior tiles that can be hidden from view.',
    decision:
      'Swipes are matched to the projected cube axes. Obscuring tiles turn translucent; Space spreads the layers to show the interior.',
    evidence: 'A single HTML file with local saves, keyboard controls and touch input.',
    href: 'https://aj8uppal.github.io/cubit/',
    stack: 'Vanilla JS · three.js · Web Audio · node:test',
    question: 'Six directions on a flat screen.',
    frames: [
      {
        image: 'cubit-inset-board',
        label: 'Layers apart',
        alt: 'Cubit with the layers spread apart.',
        note: 'Space reveals the inside of the board.',
      },
    ],
    details: [
      ['Board', '27 cells · 3×3×3 · six slide directions'],
      ['Input', 'Swipes match the on-screen projection of each lattice axis'],
      ['Peek', 'Space spreads layers; opt-in gyro view is capped at 12°'],
    ],
  },
  {
    key: 'hidamari',
    name: 'hidamari',
    status: 'wip',
    kind: 'Rendering / ambient',
    image: 'hidamari-spread-canopy',
    alt: 'Hidamari: an autumn canopy path rendered as layered depth plates.',
    summary: 'An interactive autumn forest scene with a sunlit path.',
    role: 'The offline bake, runtime reprojection and PWA delivery.',
    constraint:
      'The scene uses pre-rendered lighting so the browser can animate it without path tracing each frame.',
    decision:
      'Lighting is baked in Blender Cycles. The browser composites the layers and reprojects their depth to add parallax.',
    evidence: 'A playable prototype; audio is still being tuned before public release.',
    href: null,
    stack: 'Blender Cycles · depth reprojection · AVIF · PWA',
    question: 'Lighting and parallax.',
    frames: [
      {
        image: 'hidamari-depth-0-sky',
        label: 'Sky depth map',
        alt: 'Grayscale depth map for Hidamari’s sky.',
        note: 'Grayscale values describe depth in the sky layer.',
      },
      {
        image: 'hidamari-depth-1-trees',
        label: 'Trees depth map',
        alt: 'Grayscale depth map for Hidamari’s trees.',
        note: 'Depth values let the tree layer shift with the view.',
      },
      {
        image: 'hidamari-depth-2-arch',
        label: 'Arch depth map',
        alt: 'Grayscale depth map for Hidamari’s arch.',
        note: 'The arch is reprojected using this depth map.',
      },
      {
        image: 'hidamari-depth-3-canopy',
        label: 'Canopy depth map',
        alt: 'Grayscale depth map for Hidamari’s canopy.',
        note: 'Depth data for the overhead canopy.',
      },
    ],
    details: [
      ['Offline', 'Blender Cycles bakes the light into plates'],
      ['Runtime', 'Depth reprojection adds parallax while the browser composites'],
      ['Delivery', 'PWA · service worker · AVIF with PNG fallback'],
    ],
  },
  {
    key: 'elderwood',
    name: 'Elderwood Vale',
    status: 'wip',
    kind: 'Simulation / tower defense',
    image: 'elderwood-default',
    alt: 'Elderwood Vale greybox tower defense board with towers and a route.',
    summary: 'A tower-defense prototype with a separate simulation core and browser renderer.',
    role: 'The simulation core, renderer, HUD and the boundary between them.',
    constraint:
      'The simulation must remain deterministic and testable without knowing about DOM, rendering, clocks or random globals.',
    decision:
      'TypeScript and ESLint restrict imports into the simulation. A separate three.js renderer interpolates snapshots from its fixed 1/30s tick.',
    evidence: 'A playable prototype with tower placement, enemy waves and a basic economy.',
    href: null,
    stack: 'TypeScript · three.js · React · fixed tick',
    question: 'Simulation and rendering.',
    frames: [
      {
        image: 'elderwood-default',
        label: 'Default',
        alt: 'Greybox geometry, no art pass.',
        note: 'Greybox geometry, no art pass.',
      },
      {
        image: 'elderwood-coverage',
        label: 'Coverage',
        alt: 'Placement overlay, showing tower reach.',
        note: 'Placement overlay, showing tower reach.',
      },
      {
        image: 'elderwood-stress',
        label: 'Stress',
        alt: 'A stress-test scene with a burst of enemies.',
        note: 'A stress-test scene with a burst of enemies.',
      },
    ],
    details: [
      ['Tick', 'Fixed 1/30 s simulation with snapshot interpolation'],
      ['Renderer', 'three.js is free of the tick rate; React HUD subscribes at 10 Hz'],
      ['Boundary', 'DOM library removed from tsconfig; restricted paths in ESLint'],
    ],
  },
  {
    key: 'beatlayer',
    name: 'BeatLayer',
    status: 'live',
    kind: 'Audio / instrument',
    image: 'built-beatlayer',
    alt: 'BeatLayer playing a 40-second synthetic guitar take: a blue waveform aligned to a 96 BPM grid above the active drum sequencer.',
    summary: 'Drop in a guitar take and add synthesized drums in its tempo.',
    role: 'Beat detection, browser synthesis and the playable instrument.',
    constraint: 'The recording can vary in tempo, so the drum grid needs to follow its timing.',
    decision:
      'Beat detection aligns the grid to the recording. Web Audio synthesizes the drums, and stems can be exported without uploading the audio.',
    evidence: 'Live browser instrument with a straight-rock groove and local audio processing.',
    href: '/beatlayer/',
    stack: 'Vite · React · TypeScript · Web Audio',
    question: 'Can the drums follow the player?',
    frames: [],
    details: [],
  },
  {
    key: 'eyeshot',
    name: 'Eyeshot',
    status: 'live',
    kind: 'Game / daily tests',
    image: 'portfolio-eyeshot-feature',
    alt: 'A close view of Eyeshot’s Angle practice: a 117° target and coral and dark arms on graph paper.',
    summary:
      'Find a midpoint, make an angle, draw a circle. Each day everyone gets the same five visual challenges and one shot at a score.',
    role: 'I designed the interactions and built the scoring system and daily leaderboard.',
    constraint:
      'Players expect instant feedback. A shared leaderboard also needs a score the server can verify.',
    decision:
      'A daily seed gives everyone the same problems. The browser scores your answer right away and sends the raw input to the server, which runs the same calculation before recording your score.',
    evidence:
      'Everyone gets the same five challenges at midnight. Practice uses the same controls and keeps your attempts off the leaderboard.',
    href: 'https://eyeshot.app/',
    stack: 'Fastify · SQLite · Canvas · Fly.io',
    question: 'Can you trust a score from the browser?',
    frames: [
      {
        image: 'portfolio-eyeshot-feature',
        label: 'A test of your eye',
        alt: 'The live Angle practice prompt and graph, with a 117° target.',
        note: 'Drag the coral arm until you think the angle matches the target.',
      },
      {
        image: 'portfolio-eyeshot-practice',
        label: 'The complete practice shot',
        alt: 'Eyeshot’s full practice interface: header, five tests, Angle prompt, graph, timer and Lock in button.',
        note: 'A practice round at eyeshot.app. Only the daily round counts toward the leaderboard.',
      },
    ],
    details: [],
  },
];
export const projects: Project[] = [
  ...core,
  ...apps
    .filter((app) => !core.some((p) => p.key === app.key))
    .map((app) => ({
      key: app.key,
      name: app.name,
      status: 'live',
      kind: app.kind,
      image: app.key === 'vaelen' ? 'portfolio-vaelen-dawn' : 'built-' + app.key,
      alt: app.alt,
      summary: app.what,
      role: app.story?.role ?? 'Product, interaction and implementation.',
      constraint: app.story?.constraint ?? app.what,
      decision: app.story?.decision ?? app.how,
      evidence: app.story?.evidence ?? app.cap,
      href: app.local ? null : app.href,
      stack: app.k,
      question: app.story?.question ?? 'A closer look at ' + app.name + '.',
      frames: app.story?.frames ?? [],
      details: app.story?.details,
      local: app.local,
    })),
];
export function project(key: string): Project {
  const item = projects.find((p) => p.key === key);
  if (!item) throw new Error('Unknown portfolio project: ' + key);
  return item;
}
export const particleMeasurement = {
  line: '620k particles · 8.07ms GPU time at 1800 × 3043',
  note: 'Recorded run; hardware was not recorded.',
};
// Homepage space is deliberate. An app can join the collection without taking
// a lead slot from a project with stronger evidence and photography.
export const homeProjectKeys = [
  'vaelen',
  'murmuration',
  'eyeshot',
  'seventide',
  'merovia',
  'emberwilds',
  'deepvein',
  'wickward',
];
export const secondaryProjectKeys = ['saltline', 'blockhold', 'cubit', 'beatlayer', 'slipstream'];
export const collection: (Built & { image: string; caseKey: string })[] = projects
  .filter((p) => p.key !== 'notable')
  .sort((a, b) => {
    const order = [...homeProjectKeys, ...secondaryProjectKeys];
    const rank = (key: string) => (order.includes(key) ? order.indexOf(key) : order.length);
    return rank(a.key) - rank(b.key);
  })
  .map((p) => {
    const app = apps.find((a) => a.key === p.key);
    return {
      key: p.key,
      name: p.name,
      kind: p.kind,
      categories:
        app?.categories ?? (p.key === 'murmuration' ? ['sound', 'systems'] : ['games', 'systems']),
      reach: app?.reach ?? (p.status === 'wip' || p.local ? 'read' : 'open'),
      reachLabel: p.local
        ? 'Prototype'
        : (app?.reachLabel ?? (p.status === 'wip' ? 'In progress' : 'Live')),
      href: p.href || '/portfolio/work/' + p.key + '/',
      cta: p.local
        ? 'Inside the build'
        : (app?.cta ?? (p.status === 'wip' ? 'Explore the build' : 'Open project')),
      what: p.summary,
      how: p.decision,
      k: p.stack,
      accent: app?.accent ?? '#b5d8c2',
      alt: p.alt,
      cap: p.frames.find((f) => f.image === p.image)?.note ?? app?.cap ?? p.alt,
      image: p.image || '',
      caseKey: p.key,
      selected: homeProjectKeys.includes(p.key) ? true : undefined,
    };
  });
