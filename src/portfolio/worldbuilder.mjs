import {
  frame,
  esc,
  asset,
  img,
  out,
  email,
  contact,
  project,
  caseLink,
  homeProjectKeys,
  secondaryProjectKeys,
} from './shared.mjs';
import { career, education, toolkit } from '../data/career.ts';
import { notableProfile, notableSystems, notableSupporting } from '../data/notable.ts';
import { previewAlts } from '../data/portfolio-motion.mjs';

const scenes = [
  {
    key: 'murmuration',
    image: 'murmuration-lead-ribbon',
    title: 'Murmuration',
    subtitle: 'WebGPU ribbons',
    caption: 'Murmuration · WebGPU particle ribbons',
    palette: 0,
    alt: 'Violet and white particles form a luminous ribbon in Murmuration.',
  },
  {
    key: 'vaelen',
    image: 'portfolio-vaelen-dawn',
    title: 'Vaelen',
    subtitle: 'FFT dawn sea',
    caption: 'Vaelen · GPU FFT ocean at dawn',
    palette: 1,
    alt: 'A brigantine under full sail crossing golden morning light on Vaelen’s ocean.',
  },
  {
    key: 'emberwilds',
    image: 'portfolio-emberwilds-combat',
    title: 'Emberwilds',
    subtitle: 'SDF bullet-hell',
    caption: 'Emberwilds · instanced SDF bullet patterns',
    palette: 2,
    alt: 'Heroes weaving through glowing ember and gold bullet patterns around a Warden in Emberwilds.',
  },
];

const cards = [
  {
    key: 'vaelen',
    accent: '#e0b86b',
    span: 'wide',
    previewFile: 'vaelen',
    posterKey: 'portfolio-vaelen-dawn',
    note: 'Start in a leaking skiff. Earn a hundred-gun man-o’-war.',
    role: 'Ocean renderer · sailing & gunnery physics · 64-island world',
    decision:
      'One wave spectrum drives both the GPU FFT sea and CPU hull buoyancy; sails run a position-based cloth solver and hulls cut Kelvin wakes.',
    evidence:
      '7 ship classes, 64 islands over 21.6 km of sea, 12 harbors and first-person deck walk.',
    stats: [
      ['64', 'Islands across 21.6 km'],
      ['FFT', 'Shared GPU + CPU ocean'],
      ['7', 'Hulls from skiff to flagship'],
    ],
    playLabel: 'Set sail',
  },
  {
    key: 'murmuration',
    accent: '#b9a6ff',
    span: 'narrow',
    previewFile: 'murmuration',
    posterKey: 'preview-murmuration',
    note: 'Music mapped to a million compute-shader particles.',
    role: 'Audio analysis · WebGPU compute renderer · interaction',
    decision:
      'Chroma key detection, spectral flux tempo, per-band attack and center-vs-sides stereo separation drive real-time GPU ribbons.',
    evidence: '620k particles in 8.07 ms GPU time (1.2M in 11.85 ms) at 1800 × 3043.',
    stats: [
      ['620k', 'Particles in 8.07 ms GPU'],
      ['3.5×', 'Center vs. sides separation'],
      ['5', 'Real-time render styles'],
    ],
    playLabel: 'Open visualizer',
  },
  {
    key: 'eyeshot',
    accent: '#f08c7a',
    span: 'narrow',
    previewFile: 'eyeshot',
    posterKey: 'preview-eyeshot',
    note: 'Five daily tests of your eye. One shot each.',
    role: 'Interaction design · shared scoring core · server & mobile apps',
    decision:
      'A daily seed generates identical challenges for everyone; the server rescores every submission from raw input using the exact same rules.',
    evidence:
      'Live at eyeshot.app with head-to-head duels, daily midnight sets and iOS/Android builds.',
    stats: [
      ['5', 'Daily geometric trials'],
      ['100%', 'Server-rescored raw input'],
      ['Web + iOS', 'Daily seeds & duels'],
    ],
    playLabel: 'Play today’s five',
  },
  {
    key: 'seventide',
    accent: '#6ee2d5',
    span: 'wide',
    previewFile: 'seventide-island',
    posterKey: 'preview-seventide-island',
    note: 'Settle a 3D hex island and trade to ten points.',
    role: 'Pure rules engine · PlayCanvas renderer · online rooms & iOS',
    decision:
      'Zero 3D model files ship—every hex, harbor, hamlet and road is generated in code, backed by an authoritative room server with per-seat views.',
    evidence:
      '19 land hexes, 9 harbors, 4 bot levels, live at 7tide.app and iOS TestFlight (plus globe edition).',
    stats: [
      ['0', '3D model files shipped'],
      ['19', 'Procedural land hexes'],
      ['4', 'Offline bot tiers + online'],
    ],
    playLabel: 'Raise the island',
  },
  {
    key: 'merovia',
    accent: '#ff7d57',
    span: 'half',
    previewFile: 'emberdeep',
    posterKey: 'preview-emberdeep',
    note: 'Descend seven depths. Burn. Rise again.',
    role: 'Combat feel · Three.js renderer · buildcraft & Nemesis system',
    decision:
      'Three armaments, five Ember Arts, 43 boons and 32 relics run at smooth frame rates across desktop, phone touchscreens and gamepads.',
    evidence:
      'Playable right here at /merovia/ with a recurring Nemesis, Daily Rite and endless Abyss.',
    stats: [
      ['7', 'Depths + endless Abyss'],
      ['43 / 32', 'Boons & unique relics'],
      ['3 inputs', 'Mouse, gamepad & touch'],
    ],
    playLabel: 'Descend',
  },
  {
    key: 'emberwilds',
    accent: '#ffb561',
    span: 'half',
    previewFile: 'emberwilds',
    posterKey: 'preview-emberwilds',
    note: 'Co-op 3D bullet-hell MMORPG with permadeath glory.',
    role: 'Three.js engine · instanced SDF bullets · 20 Hz shard server',
    decision:
      'Closed-form volleys pack 200 bullets into one 38-byte message; server combat lag-compensates dodging at playerTime − renderDelay.',
    evidence:
      'Benchmarked at 300 concurrent players, 5 realms & ~4,500 enemies at 3.5 ms avg tick (0.6 KiB/s).',
    stats: [
      ['35 B', 'Per 200-bullet volley'],
      ['300', 'Concurrent players / shard'],
      ['3.5 ms', 'Average 20 Hz server tick'],
    ],
    playLabel: 'Inside the build',
  },
  {
    key: 'deepvein',
    accent: '#ffd24d',
    span: 'narrow',
    previewFile: 'deepvein',
    posterKey: 'preview-deepvein',
    note: 'Shatter voxel pillars, crack the Core, descend deeper.',
    role: 'DOM-free simulation · 2.5D pixel renderer · chiptune synth',
    decision:
      'Sprites, 5×7 bitmap lettering and pentatonic music are generated in code with zero dependencies; a headless bot tests upgrade pacing.',
    evidence:
      '32 coin upgrades across 6 branches, endless biome layers and permanent Rebirth stars.',
    stats: [
      ['0 deps', 'Code-generated art & synth'],
      ['32', 'Upgrades in 6 branches'],
      ['Bot', 'Headless pacing verifier'],
    ],
    playLabel: 'Start digging',
  },
  {
    key: 'wickward',
    accent: '#f2b966',
    span: 'wide',
    previewFile: 'lantern-roads',
    posterKey: 'preview-lantern-roads',
    note: 'Relight rain-soaked canal lanterns in 8-bit pixel art.',
    role: 'Phaser 4 client · 60 Hz authoritative Node server · Web Worker host',
    decision:
      'Built as an online co-op world on an authoritative 60 Hz server; for instant solo play, that exact same server runs inside your browser Web Worker.',
    evidence:
      '5 road lanterns, 37 Chapter 1 enemies (3 bosses), keyboard & gamepad controls at /lantern-roads/.',
    stats: [
      ['60 Hz', 'Server in a Web Worker'],
      ['37', 'Chapter 1 enemies & bosses'],
      ['5', 'Canal lanterns to relight'],
    ],
    playLabel: 'Take the lantern',
  },
];

const BLUEPRINT_WIRES = {
  voice: ['TLS / SRTP', 'FHIR R4 + OTP', 'DTMF / SIP Token'],
  'flow-testing': ['Flow Graph', 'Type-System Gate', 'Temporal History'],
  'browser-agents': ['Session Tools', 'CDP + Blind Fill', 'Lease + Squid'],
};

const BLUEPRINT_ZONES = {
  voice: [
    { label: 'CARRIER & HEALTH SYSTEM', x: 12, w: 228, tone: 'neutral' },
    { label: 'CODE-ENFORCED IDENTITY BOUNDARY', x: 276, w: 492, tone: 'trust' },
    { label: 'VERIFIED HANDOFF', x: 804, w: 228, tone: 'gate' },
  ],
  'flow-testing': [
    { label: 'UNTRUSTED LLM GENERATION', x: 12, w: 492, tone: 'neutral' },
    { label: 'ZERO-SIDE-EFFECT GATE', x: 540, w: 228, tone: 'trust' },
    { label: 'DETERMINISTIC VERDICT', x: 804, w: 228, tone: 'gate' },
  ],
  'browser-agents': [
    { label: 'UNTRUSTED MODEL', x: 12, w: 228, tone: 'neutral' },
    { label: 'CDP SECURITY BOUNDARY', x: 276, w: 228, tone: 'trust' },
    { label: 'DISPOSABLE gVISOR + SQUID SANDBOX', x: 540, w: 492, tone: 'sandbox' },
  ],
};

function blueprintSvg(sys) {
  const wires = BLUEPRINT_WIRES[sys.key] || ['', '', ''];
  const zones = BLUEPRINT_ZONES[sys.key] || [];
  const xs = [24, 288, 552, 816];
  const nodeW = 204;
  const tag = (b) =>
    b === 'trust' ? 'TRUST' : b === 'sandbox' ? 'gVISOR' : b === 'deterministic' ? 'GATE' : '';
  return `<svg class="at-svg" viewBox="0 0 1044 214" role="img" aria-label="${esc(sys.shortTitle)} architecture schematic">
    ${zones
      .map(
        (z) =>
          `<rect class="at-zone is-${z.tone}" x="${z.x}" y="8" width="${z.w}" height="150" rx="6" />
           <text class="at-zone-label is-${z.tone}" x="${z.x + 12}" y="26">${esc(z.label)}</text>`,
      )
      .join('')}
    ${wires
      .map((label, i) => {
        const x1 = xs[i] + nodeW;
        const x2 = xs[i + 1];
        const mid = (x1 + x2) / 2;
        const pillW = Math.max(106, label.length * 7.2 + 24);
        return `<line class="at-wire" x1="${x1}" y1="96" x2="${x2}" y2="96" />
          <circle class="at-packet" cx="${x1}" cy="96" r="3.5" style="--dx:${x2 - x1}px;--delay:${i * 0.55}s" />
          <polygon class="at-arrow" points="${x2 - 6},92 ${x2},96 ${x2 - 6},100" />
          <line class="at-callout-stem" x1="${mid}" y1="99" x2="${mid}" y2="176" />
          <circle class="at-callout-dot" cx="${mid}" cy="96" r="2.2" />
          <rect class="at-wire-pill" x="${mid - pillW / 2}" y="176" width="${pillW}" height="26" rx="13" />
          <text class="at-wire-label" x="${mid}" y="193" text-anchor="middle">${esc(label)}</text>`;
      })
      .join('')}
    ${sys.nodes
      .map((node, i) => {
        const x = xs[i];
        const bTag = tag(node.boundary);
        return `<g class="at-svg-node${i === 0 ? ' is-active' : ''}${node.boundary ? ` is-${node.boundary}` : ''}" data-svg-node="${i}">
          <rect x="${x}" y="44" width="${nodeW}" height="102" rx="5" />
          <text class="at-svg-step" x="${x + 14}" y="66">0${i + 1}</text>
          ${bTag ? `<text class="at-svg-tag is-${node.boundary}" x="${x + nodeW - 14}" y="66" text-anchor="end">${bTag}</text>` : ''}
          <text class="at-svg-title" x="${x + 14}" y="97">${esc(node.label)}</text>
          <text class="at-svg-sub" x="${x + 14}" y="121">${esc(node.sub)}</text>
        </g>`;
      })
      .join('')}
  </svg>`;
}

function screeningRoom() {
  const ordered = cards
    .filter((c) => homeProjectKeys.includes(c.key))
    .sort((a, b) => homeProjectKeys.indexOf(a.key) - homeProjectKeys.indexOf(b.key));
  const first = ordered[0];
  const firstProject = project(first.key);
  const reelData = ordered.map((c, idx) => {
    const p = project(c.key);
    return {
      key: p.key,
      index: String(idx + 1).padStart(2, '0'),
      name: p.name,
      kind: p.kind,
      status: p.local ? 'Prototype' : p.key === 'vaelen' ? 'Playtest' : 'Live',
      accent: c.accent,
      poster: asset(c.posterKey),
      alt: previewAlts[p.key] || p.alt,
      video: `/media/previews/${c.previewFile}.mp4`,
      note: c.note,
      decision: c.decision,
      stats: c.stats,
      href: p.href,
      playLabel: c.playLabel,
      caseHref: `/portfolio/work/${p.key}/`,
    };
  });

  return `<div class="at-reel" data-reel style="--reel-accent:${first.accent}">
    <div class="at-reel-stage">
      <div class="at-reel-screen" data-reel-screen>
        ${img(first.posterKey, previewAlts[first.key] || firstProject.alt, 'class="at-reel-poster" data-reel-poster decoding="sync"')}
        <video data-reel-video width="1280" height="720" muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1"></video>
        <div class="at-reel-overlay-top">
          <span class="at-reel-badge" data-reel-kind>01 / ${esc(firstProject.kind)}</span>
          <span class="at-reel-live" data-reel-status>Playtest</span>
        </div>
        <div class="at-reel-overlay-bot">
          <button type="button" class="at-reel-play" data-reel-play aria-label="Play ${esc(firstProject.name)} preview">
            <span data-reel-play-icon aria-hidden="true">▶</span>
            <span data-reel-play-label>Play footage</span>
          </button>
          <div class="at-reel-nav">
            <button type="button" data-reel-prev aria-label="Previous world">←</button>
            <span data-reel-counter>01 / 0${ordered.length}</span>
            <button type="button" data-reel-next aria-label="Next world">→</button>
          </div>
        </div>
      </div>

      <div class="at-reel-info">
        <p class="at-reel-eyebrow">Screening room · Featured world</p>
        <h3 class="at-reel-title" data-reel-title>${esc(firstProject.name)}</h3>
        <p class="at-reel-hook" data-reel-hook>${esc(first.note)}</p>
        <p class="at-reel-desc" data-reel-desc>${esc(first.decision)}</p>
        <dl class="at-reel-stats" data-reel-stats>
          ${first.stats.map(([v, l]) => `<div><dt>${esc(v)}</dt><dd>${esc(l)}</dd></div>`).join('')}
        </dl>
        <div class="at-reel-actions">
          <a class="at-btn-primary" data-reel-launch href="${esc(firstProject.href || `/portfolio/work/${first.key}/`)}">
            <span data-reel-launch-label>${esc(first.playLabel)}</span> <span aria-hidden="true">↗</span>
          </a>
          <a class="at-btn-ghost" data-reel-case href="/portfolio/work/${first.key}/">
            Inside the build <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>

    <div class="at-filmstrip" role="tablist" aria-label="Select a world in the screening room">
      ${ordered
        .map((c, idx) => {
          const p = project(c.key);
          return `<button type="button" role="tab" class="at-thumb" data-reel-select="${idx}" aria-selected="${idx === 0}" style="--thumb-accent:${c.accent}">
            ${img(c.posterKey, '', 'loading="lazy"')}
            <span><small>${String(idx + 1).padStart(2, '0')}</small><strong>${esc(p.name)}</strong></span>
          </button>`;
        })
        .join('')}
    </div>
    <script type="application/json" data-reel-data>${JSON.stringify(reelData).replace(/</g, '\\u003c')}</script>
  </div>`;
}

function bentoCard(item, index) {
  const p = project(item.key);
  const badge = p.local ? 'Prototype' : p.key === 'vaelen' ? 'Playtest' : 'Live';
  return `<article class="wb-project at-tile is-${item.span} wb-project-${p.key}" data-primary-project="${p.key}" style="--card-accent:${item.accent}">
    <div class="wb-project-visual" data-preview="${p.key}" data-preview-name="${esc(p.name)}" data-preview-src="/media/previews/${item.previewFile}.mp4" role="group" aria-label="${esc(p.name)} preview">
      <div class="wb-preview-surface">
        ${img(item.posterKey, previewAlts[p.key] || p.alt, `class="wb-preview-poster" data-preview-poster${index >= 4 ? ' loading="lazy"' : ''}`)}
        <video data-preview-video width="1280" height="720" muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1"></video>
        <div class="at-tile-scrim" aria-hidden="true"></div>
        <span class="wb-image-label">${String(index + 1).padStart(2, '0')} / ${esc(p.kind)}</span>
        <div class="wb-preview-tools" data-preview-tools hidden>
          <button type="button" class="wb-preview-play" data-preview-play aria-label="Play ${esc(p.name)} preview"><span class="wb-play-icon" aria-hidden="true">▶</span><span data-preview-label>Play</span></button>
        </div>
        <a class="wb-image-open" href="/portfolio/work/${p.key}/" aria-label="Read about ${esc(p.name)}">↗</a>
        <p class="wb-preview-feedback" data-preview-feedback role="status" hidden></p>
      </div>
    </div>
    <div class="wb-project-copy">
      <div class="wb-project-title">
        <h3><a href="/portfolio/work/${p.key}/">${esc(p.name)}</a></h3>
        <span class="wb-live">${badge}</span>
      </div>
      <p class="wb-project-note">${esc(item.note)}</p>
      <p class="wb-project-decision">${esc(item.decision)}</p>
      <p class="wb-project-evidence">${esc(item.evidence)}</p>
      <div class="wb-project-links">
        ${caseLink(p.key, 'Inside the build')}
        ${p.href ? out(p.href, item.playLabel) : ''}
      </div>
    </div>
  </article>`;
}

function notableMonograph() {
  const boundaryLabel = (b) =>
    b === 'trust'
      ? 'Trust boundary'
      : b === 'sandbox'
        ? 'gVisor sandbox'
        : b === 'deterministic'
          ? 'Deterministic gate'
          : '';

  return `<section id="work" class="wb-professional at-vellum" aria-labelledby="wb-professional-title">
    <div class="wb-shell wb-professional-inner">
      <div class="wb-professional-top">
        <div class="wb-professional-heading">
          <p class="wb-kicker">02 · Engineering Monograph / ${esc(notableProfile.company)}</p>
          <h2 id="wb-professional-title">Safety rails<br><em>outside the model.</em></h2>
          <p class="wb-role-meta">${esc(notableProfile.title)} · ${esc(notableProfile.tenure)}</p>
          ${caseLink('notable', 'Read the complete Notable dossier')}
        </div>
        <div class="wb-professional-story">
          <p class="wb-professional-intro">${esc(notableProfile.heroLine)}</p>
          <p>${esc(notableProfile.intro)}</p>
        </div>
      </div>

      <dl class="wb-impact-strip" aria-label="Verified impact at Notable Health">
        ${notableProfile.stats
          .map((s) => `<div><dt>${esc(s.value)}</dt><dd>${esc(s.label)}</dd></div>`)
          .join('')}
      </dl>

      <div class="wb-arch at-blueprint" data-arch>
        <div class="wb-arch-bar">
          <div class="wb-arch-tabs" role="tablist" aria-label="Notable Health flagship systems">
            ${notableSystems
              .map(
                (sys, idx) =>
                  `<button type="button" role="tab" id="arch-tab-${sys.key}" aria-selected="${idx === 0}" aria-controls="arch-panel-${sys.key}" data-arch-tab="${sys.key}" tabindex="${idx === 0 ? '0' : '-1'}"><small>${sys.index}</small><span>${esc(sys.shortTitle)}</span><em>${esc(sys.status)}</em></button>`,
              )
              .join('')}
          </div>
          <p class="wb-arch-hint">Select a blueprint plate, then click any stage to inspect its security or determinism boundary.</p>
        </div>

        ${notableSystems
          .map(
            (
              sys,
              sIdx,
            ) => `<div class="wb-arch-panel" role="tabpanel" id="arch-panel-${sys.key}" aria-labelledby="arch-tab-${sys.key}" data-arch-panel="${sys.key}"${sIdx === 0 ? '' : ' hidden'}>
              <div class="wb-arch-head">
                <div>
                  <h3>${esc(sys.title)}</h3>
                  <p>${esc(sys.oneLiner)}</p>
                </div>
                <div class="wb-arch-metrics">
                  <div><strong>${esc(sys.metric.value)}</strong><span>${esc(sys.metric.label)}</span></div>
                  <div><strong>${esc(sys.secondaryMetric.value)}</strong><span>${esc(sys.secondaryMetric.label)}</span></div>
                </div>
              </div>

              <div class="at-svg-wrap">${blueprintSvg(sys)}</div>

              <div class="wb-topology" role="group" aria-label="${esc(sys.shortTitle)} system stages">
                ${sys.nodes
                  .map(
                    (
                      node,
                      nIdx,
                    ) => `<button type="button" class="wb-node${node.boundary ? ` is-${node.boundary}` : ''}" data-arch-node="${nIdx}" aria-pressed="${nIdx === 0}">
                      <span class="wb-node-step">0${nIdx + 1}</span>
                      ${node.boundary ? `<span class="wb-node-badge">${boundaryLabel(node.boundary)}</span>` : ''}
                      <strong>${esc(node.label)}</strong>
                      <small>${esc(node.sub)}</small>
                    </button>`,
                  )
                  .join('')}
              </div>

              <div class="wb-inspector" data-arch-inspector aria-live="polite">
                <span class="wb-inspector-label" data-inspector-title>${esc(sys.nodes[0].label)}</span>
                <p data-inspector-body>${esc(sys.nodes[0].detail)}</p>
              </div>
              <script type="application/json" data-arch-nodes>${JSON.stringify(sys.nodes).replace(/</g, '\\u003c')}</script>

              <p class="wb-arch-stack">${esc(sys.stack)}</p>
            </div>`,
          )
          .join('')}
      </div>

      <div class="at-vellum-split">
        <div class="at-vellum-col">
          <p class="wb-kicker">Supporting 2026 systems</p>
          <ul class="at-support-ledger">
            ${notableSupporting
              .slice(0, 2)
              .map(
                (item) =>
                  `<li><div class="at-ledger-head"><h3>${esc(item.title)}</h3><span>${esc(item.badge)}</span></div><p>${esc(item.summary)}</p></li>`,
              )
              .join('')}
          </ul>
        </div>
        <div class="at-vellum-col wb-career">
          <p class="wb-kicker">Before Notable · 2019–2022</p>
          <ol class="wb-career-grid">
            ${career
              .map(
                (role) =>
                  `<li><p class="wb-career-years">${esc(role.years)}</p><div><h3>${esc(role.company)}</h3><p class="wb-career-role">${esc(role.title)}</p><p>${esc(role.note)}</p></div></li>`,
              )
              .join('')}
          </ol>
        </div>
      </div>
    </div>
  </section>`;
}

function eyeshotBench() {
  return `<section class="wb-eyeshot-bench" aria-labelledby="wb-bench-title" data-eye-bench>
    <div class="wb-bench-copy">
      <p class="wb-kicker">03 · Interactive Instrument / Eyeshot</p>
      <h3 id="wb-bench-title">Test your eye,<br><em>right here.</em></h3>
      <p>Eyeshot tests geometric intuition with one shot per challenge and identical server-side scoring. Try a three-round calibration directly on the drafting sheet.</p>
      <div class="wb-bench-modes" role="group" aria-label="Choose visual test">
        <button type="button" data-eye-mode="bisect" aria-pressed="true">Bisect</button>
        <button type="button" data-eye-mode="angle" aria-pressed="false">Angle</button>
        <button type="button" data-eye-mode="radius" aria-pressed="false">Radius</button>
      </div>
      <p class="wb-bench-prompt" data-eye-prompt>Mark the exact midpoint of the segment.</p>
      <div class="wb-bench-controls">
        <label class="wb-bench-slider-wrap">
          <span data-eye-slider-label>Midpoint</span>
          <input type="range" min="5" max="95" step="0.5" value="50" data-eye-slider />
        </label>
        <div class="wb-bench-actions">
          <button type="button" class="wb-bench-lock" data-eye-lock>Lock in</button>
          <button type="button" class="wb-bench-next" data-eye-next>New round</button>
        </div>
      </div>
      <p class="wb-bench-score" data-eye-score role="status" aria-live="polite">Click or drag on the drafting sheet, then lock in.</p>
      <div class="wb-bench-foot">
        <span class="wb-bench-streak" data-eye-streak>Session · 0 rounds locked</span>
        <span class="wb-bench-cta">${out('https://eyeshot.app/', 'Play today’s five at eyeshot.app')}</span>
      </div>
    </div>
    <div class="wb-bench-stage">
      <div class="wb-bench-telemetry" aria-hidden="true">
        <span>DRAFTING PLATE · 640×400</span>
        <span data-eye-coords>X 320.0 · Y 200.0</span>
      </div>
      <canvas data-eye-canvas width="640" height="400" aria-label="Interactive Eyeshot geometric estimation canvas"></canvas>
      <noscript><p class="wb-bench-noscript">Enable JavaScript to try the live Eyeshot specimen, or open <a href="https://eyeshot.app/">eyeshot.app</a> directly.</p></noscript>
    </div>
  </section>`;
}

const moreNotes = {
  saltline:
    'Multiplayer age-of-sail world with wind-angle thrust, 12 art styles and persistent cargo.',
  blockhold:
    'Voxel tower defense across ten maps, 249 authored waves, three heroes and endless mode.',
  cubit: '2048 inside a 3×3×3 cube across six projected slide directions in a single HTML file.',
  beatlayer:
    'Add synthesized drums to a guitar recording, with beat tracking and local stem export.',
  slipstream: 'Draw shapes and explore live 2D multigrid fluid flow around them in WebGL 2.',
};

function moreWork() {
  return `<section class="wb-more" id="more-work" aria-labelledby="wb-more-title">
    <span id="playground" class="wb-anchor" aria-hidden="true"></span>
    <header class="wb-more-heading">
      <div>
        <p class="wb-kicker">04 · Workshop Archive</p>
        <h2 id="wb-more-title">More builds from the bench.</h2>
        <p>${secondaryProjectKeys.length} more games, instruments and simulations—plus the full archive and WebGL orbital edition.</p>
      </div>
      <div class="wb-gallery-controls" hidden>
        <button type="button" data-gallery-prev aria-label="Previous projects" aria-controls="wb-more-track">←</button>
        <button type="button" data-gallery-next aria-label="Next projects" aria-controls="wb-more-track">→</button>
      </div>
    </header>
    <div class="wb-more-track" id="wb-more-track" tabindex="0" aria-label="More featured projects. Scroll horizontally to explore.">
      ${secondaryProjectKeys
        .map((key) => {
          const p = project(key);
          return `<article class="wb-mini" data-secondary-project="${key}"><a class="wb-mini-image" href="/portfolio/work/${key}/" tabindex="-1" aria-hidden="true">${img(p.image, '', 'loading="lazy"')}<span aria-hidden="true">↗</span></a><p class="wb-mini-meta">${esc(p.kind)}<span>${p.local ? 'Prototype' : 'Live'}</span></p><h3>${caseLink(key, p.name)}</h3><p class="wb-mini-note">${esc(moreNotes[key])}</p></article>`;
        })
        .join('')}
    </div>
    <div class="wb-more-links">
      <a class="portfolio-collection-link" href="/portfolio/collection/">Explore the full collection <span aria-hidden="true">→</span></a>
      <a class="portfolio-collection-link wb-orbit-door" href="/v2/">Enter the 3D black-hole orbital edition (/v2/) <span aria-hidden="true">↗</span></a>
    </div>
  </section>`;
}

function foldingIndex() {
  return `<details class="wb-index"><summary>Explore<span class="wb-fold-mark" aria-hidden="true">⌄</span></summary><nav class="wb-fold-sheet" aria-label="Page index"><a href="#projects"><small>01 / Screening room</small><strong>Eight playable worlds.</strong><span aria-hidden="true">↗</span></a><a href="#work"><small>02 / Engineering monograph</small><strong>Notable Health systems.</strong><span aria-hidden="true">↗</span></a><a href="#more-work"><small>03 / Craft &amp; archive</small><strong>Eyeshot bench &amp; more.</strong><span aria-hidden="true">↗</span></a><a href="#about"><small>04 / Origin</small><strong>Background &amp; contact.</strong><span aria-hidden="true">↗</span></a></nav></details>`;
}

function commandPalette() {
  const entries = [
    {
      group: 'Notable Health',
      title: 'Inbound Voice AI · Caller verification',
      href: '#work',
      action: 'arch:voice',
      keywords: 'sip twilio voice fhir ani auth',
    },
    {
      group: 'Notable Health',
      title: 'AI-Generated Flow Tests · Temporal judge',
      href: '#work',
      action: 'arch:flow-testing',
      keywords: 'testing llm temporal mocks ga',
    },
    {
      group: 'Notable Health',
      title: 'Browser Agent Sandbox · CDP + gVisor',
      href: '#work',
      action: 'arch:browser-agents',
      keywords: 'browser agent gvisor cdp squid sandbox',
    },
    {
      group: 'Notable Health',
      title: 'Full Notable Dossier & Chorus',
      href: '/portfolio/work/notable/',
      keywords: 'chorus calling windows incident pr',
    },
    ...cards.map((c) => {
      const p = project(c.key);
      return {
        group: 'Selected world',
        title: `${p.name} · ${p.kind}`,
        href: `/portfolio/work/${p.key}/`,
        keywords: `${p.name} ${p.kind} ${p.stack} ${c.note}`.toLowerCase(),
      };
    }),
    {
      group: 'Quick action',
      title: 'Copy email (aj8uppal@gmail.com)',
      href: `mailto:${contact.email}`,
      action: 'copy-email',
      keywords: 'contact email mail',
    },
    {
      group: 'Quick action',
      title: 'Open Résumé (PDF)',
      href: contact.resume,
      keywords: 'resume cv pdf',
    },
    {
      group: 'Quick action',
      title: 'Browse full project collection',
      href: '/portfolio/collection/',
      keywords: 'all projects built collection',
    },
    {
      group: 'Quick action',
      title: 'Enter /v2/ WebGL Orbital Edition',
      href: '/v2/',
      keywords: 'v2 webgl 3d black hole orbit',
    },
  ];
  return `<dialog class="wb-palette" data-palette aria-label="Quick navigation">
    <div class="wb-palette-head">
      <input type="search" data-palette-input placeholder="Jump to a world, Notable system, or action…" autocomplete="off" aria-label="Filter destinations" />
      <button type="button" data-palette-close aria-label="Close quick jump">Esc</button>
    </div>
    <ul class="wb-palette-list" data-palette-list>
      ${entries
        .map(
          (e) =>
            `<li data-palette-item data-keywords="${esc(e.keywords)}"><a href="${esc(e.href)}"${e.action ? ` data-palette-action="${esc(e.action)}"` : ''}><span>${esc(e.title)}</span><small>${esc(e.group)}</small></a></li>`,
        )
        .join('')}
    </ul>
  </dialog>`;
}

export default function render() {
  const ordered = cards
    .filter((c) => homeProjectKeys.includes(c.key))
    .sort((a, b) => homeProjectKeys.indexOf(a.key) - homeProjectKeys.indexOf(b.key));

  const body = `<div class="at-progress" data-scroll-progress aria-hidden="true"></div>
  <main id="main">
  <section class="wb-cover at-hero" aria-labelledby="wb-name" data-scene="murmuration">
    <div class="wb-scene-wrap">
      ${img(scenes[0].image, scenes[0].alt, 'class="wb-scene" fetchpriority="high" decoding="sync"')}
      <canvas class="at-gl-canvas" data-hero-gl aria-hidden="true"></canvas>
    </div>
    <div class="wb-wash" aria-hidden="true"></div>

    <header class="wb-nav wb-shell">
      <a class="wb-brand" href="#main" aria-label="AJ Uppal, home">AJ<span>Senior software engineer</span></a>
      <nav aria-label="Main navigation">
        ${foldingIndex()}
        <a href="/portfolio/collection/">Collection</a>
        <a href="#about">Meet AJ</a>
        ${email('Contact')}
        <button type="button" class="wb-cmd-trigger" data-palette-open hidden aria-label="Quick jump (Command K)"><kbd>⌘K</kbd></button>
      </nav>
    </header>

    <div class="at-telemetry wb-shell" aria-hidden="true">
      <span>37.56° N · 122.32° W · BAY AREA</span>
      <span data-hero-telemetry>38,000 GPU PARTICLES · MOVE OR HOLD SKY</span>
    </div>

    <div class="wb-hero at-hero-deck wb-shell">
      <div class="at-hero-left">
        <p class="wb-occupation">Senior software engineer at <strong>Notable Health</strong><span>Bay Area, California</span></p>
        <h1 id="wb-name">AJ <em>Uppal</em></h1>
      </div>
      <div class="at-hero-right">
        <p class="wb-hero-line">Healthcare AI infrastructure by day.<br>Eight playable worlds in a browser by night.</p>
        <div class="wb-hero-actions">
          <a class="wb-button" href="#projects">Enter the worlds <span aria-hidden="true">↓</span></a>
          <a class="at-link-subtle" href="#work">Notable monograph</a>
          ${out(contact.resume, 'Résumé', 'wb-text-link')}
        </div>
      </div>
    </div>

    <div class="at-hero-dock wb-shell">
      <div class="at-field-modes" data-field-modes hidden>
        <span class="at-dock-label">Field physics</span>
        <div role="group" aria-label="Live GPU field mode">
          <button type="button" data-gl-mode="flow" aria-pressed="true">Flow</button>
          <button type="button" data-gl-mode="orbit" aria-pressed="false">Orbit</button>
          <button type="button" data-gl-mode="lens" aria-pressed="false">Lens</button>
        </div>
      </div>

      <div class="wb-scene-selector" hidden>
        <p class="wb-caption">Atmosphere <span class="wb-scene-caption"><span class="wb-caption-plate"><span data-scene-caption>${esc(scenes[0].caption)}</span><small>Live capture</small></span></span></p>
        <div class="wb-scenes" role="group" aria-label="Choose the portfolio backdrop">
          ${scenes
            .map(
              (s, i) =>
                `<button type="button" data-scene-key="${s.key}" data-scene-image="${asset(s.image)}" data-scene-alt="${esc(s.alt)}" data-scene-caption="${esc(s.caption)}" data-scene-palette="${s.palette}" aria-pressed="${i === 0}">${img(s.image, '', 'loading="lazy"')}<span><small>0${i + 1}</small>${esc(s.title)}</span><b aria-hidden="true">${i === 0 ? '−' : '+'}</b></button>`,
            )
            .join('')}
        </div>
      </div>
    </div>
  </section>

  <section id="projects" class="wb-worlds wb-shell" aria-labelledby="wb-worlds-title">
    <span id="building" class="wb-anchor" aria-hidden="true"></span>
    <header class="wb-section-heading">
      <div>
        <p class="wb-kicker">01 · Selected Worlds</p>
        <h2 id="wb-worlds-title">Eight worlds<br><em>you can open.</em></h2>
      </div>
      <p>Custom engines, shaders, netcode and browser-native simulations. Scrub through the screening room below, or hover any frame in the gallery for live 720p footage.<span>${homeProjectKeys.length} selected projects</span></p>
    </header>

    ${screeningRoom()}

    <div class="wb-projects at-mosaic">
      ${ordered.map(bentoCard).join('')}
    </div>
  </section>

  ${notableMonograph()}

  <div class="wb-shell at-bench-wrap">
    ${eyeshotBench()}
    ${moreWork()}
  </div>

  <section id="about" class="wb-about">
    <div class="wb-shell wb-about-inner">
      <div>
        <p class="wb-kicker">05 · Origin</p>
        <h2>Two degrees,<br><em>one habit.</em></h2>
      </div>
      <div class="wb-about-copy">
        <p>I studied computer science and astrophysics at UMass Amherst—some weeks meant Algorithms and General Relativity in the same problem-set pile, and my research focused on simulating CO₂ cooling for particle detectors.</p>
        <p>At work I care about the parts that have to be right: who is on the phone, whether a test can send a real text, and whether a web page can talk an agent out of its rules. Away from the keyboard, I grow heirloom tomatoes, ride bikes and listen to Pink Floyd. I’ve wanted to be an astronaut since I was four.</p>
        <div class="wb-education">
          <p class="wb-kicker">Education</p>
          <h3>${esc(education.subjects)}</h3>
          <p>${esc(education.institution)}</p>
          <small>${esc(education.note)}</small>
        </div>
        <dl class="wb-toolkit" id="skills">
          ${toolkit.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}
        </dl>
        <div class="wb-about-links">
          ${email('Say hello', 'wb-text-link')}
          <button type="button" class="portfolio-copy" data-copy-email="${esc(contact.email)}" hidden>Copy email</button>
          <span class="sr" data-copy-status role="status"></span>
          ${out(contact.resume, 'Résumé', 'wb-text-link')}
          ${out(contact.github, 'GitHub', 'wb-text-link')}
          ${out(contact.linkedin, 'LinkedIn', 'wb-text-link')}
        </div>
      </div>
    </div>
  </section>

  <footer class="wb-footer wb-shell" id="contact">
    <a href="#main" class="wb-signature">AJ Uppal</a>
    <span>Bay Area, California · Notable Health</span>
    <a href="#main">Back to top ↑</a>
  </footer>
  ${commandPalette()}
  </main>`;
  return frame('worldbuilder', body, {
    scripts: ['worldbuilder.js'],
    title: 'AJ Uppal — Senior software engineer',
  });
}
