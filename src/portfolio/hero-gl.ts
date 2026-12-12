import * as THREE from 'three';

export type HeroMode = 'flow' | 'orbit' | 'lens';

export interface HeroFieldHandle {
  setMode: (mode: HeroMode) => void;
  setPalette: (index: number) => void;
  destroy: () => void;
}

const MODE_INDEX: Record<HeroMode, number> = {
  flow: 0,
  orbit: 1,
  lens: 2,
};

const VERT = /* glsl */ `
  uniform float uTime;
  uniform float uModeFlow;
  uniform float uModeOrbit;
  uniform float uModeLens;
  uniform vec2 uPointer;
  uniform float uPointerActive;
  uniform float uHold;
  uniform float uPulse;
  uniform float uPixelRatio;
  uniform float uPalette;
  uniform float uSkyLift;
  uniform float uFloorCut;

  attribute vec3 aSeed;
  attribute float aRibbon;

  varying float vAlpha;
  varying float vEnergy;
  varying float vRibbon;
  varying float vPalette;

  // Compact trig-based curl-like displacement (fast, artifact-free)
  vec3 flowField(vec3 p, float t) {
    float x = sin(p.y * 0.9 + t * 0.42) + cos(p.z * 0.7 - t * 0.31);
    float y = sin(p.z * 0.85 + t * 0.36) + cos(p.x * 0.65 + t * 0.28);
    float z = cos(p.x * 0.75 - t * 0.34) + sin(p.y * 0.6 + t * 0.25);
    return vec3(x, y, z);
  }

  void main() {
    float id = aSeed.x;
    float lane = aSeed.y;
    float jitter = aSeed.z;
    float t = uTime;

    // ── MODE 0: FLOWING HARMONIC RIBBONS (Murmuration-inspired) ──
    float u = fract(id + t * (0.014 + aRibbon * 0.008));
    float spanX = (u - 0.5) * 14.5;
    float ribbonOffset = (aRibbon - 0.5) * 3.4;
    float wave1 = sin(spanX * 0.52 + t * 0.48 + aRibbon * 4.2) * 1.15;
    float wave2 = cos(spanX * 0.95 - t * 0.32 + lane * 2.8) * 0.45;
    float ribbonZ = sin(spanX * 0.38 + aRibbon * 6.2831 + t * 0.24) * 2.1 + (lane - 0.5) * 1.8;
    vec3 pFlow = vec3(
      spanX,
      wave1 + wave2 + ribbonOffset * 0.42 + (lane - 0.5) * 0.65,
      ribbonZ
    );
    pFlow += flowField(pFlow * 0.45, t) * (0.28 + jitter * 0.22);

    // ── MODE 1: KEPLERIAN ORBITAL ASTROLABE ──
    float r = 1.35 + pow(aRibbon, 0.72) * 4.4 + (lane - 0.5) * 0.45;
    float omega = 0.55 / pow(r, 0.75);
    float theta = id * 6.2831853 + t * omega * 0.65;
    float tilt = 0.46;
    vec3 pOrbLocal = vec3(
      cos(theta) * r,
      (jitter - 0.5) * (0.12 + 0.14 * sin(r * 2.2 - t * 0.5)),
      sin(theta) * r
    );
    float ct = cos(tilt), st = sin(tilt);
    vec3 pOrbit = vec3(
      pOrbLocal.x * 1.18,
      pOrbLocal.y * ct - pOrbLocal.z * st + 0.25,
      pOrbLocal.y * st + pOrbLocal.z * ct
    );

    // ── MODE 2: GRAVITATIONAL LENS / OPTICAL GRATING ──
    float gx = (id - 0.5) * 12.8;
    float gy = (floor(aRibbon * 24.0) / 24.0 - 0.5) * 6.4 + (lane - 0.5) * 0.08;
    vec3 pLens = vec3(gx, gy + sin(gx * 0.6 + t * 0.4) * 0.12, (jitter - 0.5) * 0.8);
    // Einstein ring deflection around center + pointer
    vec2 lensCenter = uPointer * vec2(4.5, 2.5) * uPointerActive;
    vec2 dLens = pLens.xy - lensCenter;
    float distLens = max(0.32, length(dLens));
    float einsteinR = 1.35 + uHold * 0.65;
    float bend = (einsteinR * einsteinR) / (distLens * distLens + 0.35);
    pLens.xy += normalize(dLens + vec2(0.0001)) * bend * 0.58;
    pLens.z += bend * 0.55;

    // Blend smoothly between modes and elevate sculpture into the upper sky observatory
    vec3 pos = pFlow * uModeFlow + pOrbit * uModeOrbit + pLens * uModeLens;
    pos.y += uSkyLift;

    // ── INTERACTIVE GRAVITATIONAL POINTER & PRESS SHOCKWAVE ──
    vec2 ptrWorld = uPointer * vec2(5.6, 3.1);
    vec2 delta = pos.xy - ptrWorld;
    float dist = length(delta);
    float influence = exp(-dist * dist * 0.22) * uPointerActive;

    // Orbital swirl + subtle lensing around cursor
    vec2 tangent = vec2(-delta.y, delta.x) / max(dist, 0.12);
    vec2 radial = delta / max(dist, 0.12);
    pos.xy += tangent * influence * (0.72 + uHold * 1.35);
    pos.xy -= radial * influence * (uHold * 0.65 - 0.16);
    pos.z += influence * (0.9 + uHold * 1.4);

    // Release shockwave ring
    if (uPulse > 0.001) {
      float waveR = (1.0 - uPulse) * 8.5;
      float ring = exp(-pow(dist - waveR, 2.0) * 1.8) * uPulse;
      pos.xy += radial * ring * 0.9;
      pos.z += ring * 0.85;
    }

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    float ndcY = gl_Position.y / max(0.001, gl_Position.w);
    // Keep the lower typography deck velvety dark for guaranteed AAA contrast
    float floorMask = smoothstep(uFloorCut - 0.04, uFloorCut + 0.36, ndcY);

    float depth = clamp((-mvPos.z - 2.0) / 14.0, 0.0, 1.0);
    float edgeFade = smoothstep(0.0, 0.12, u) * smoothstep(1.0, 0.88, u);
    float modeFade = mix(1.0, edgeFade, uModeFlow);

    vEnergy = clamp(influence * 1.35 + abs(pos.z) * 0.18 + uHold * influence, 0.0, 1.0);
    vRibbon = aRibbon;
    vPalette = uPalette;
    vAlpha = (0.26 + 0.66 * (1.0 - depth)) * modeFade * (0.68 + 0.32 * jitter) * floorMask;

    float baseSize = mix(1.55, 3.7, pow(jitter, 2.5)) + vEnergy * 2.0;
    gl_PointSize = clamp(baseSize * uPixelRatio * (7.4 / max(1.0, -mvPos.z)), 1.0, 10.5);
  }
`;

const FRAG = /* glsl */ `
  varying float vAlpha;
  varying float vEnergy;
  varying float vRibbon;
  varying float vPalette;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.06, d);
    float hot = smoothstep(0.24, 0.0, d);

    // Three refined editorial mineral/astrophysics palettes (zero neon slop)
    // 0: Bone Starlight + Burnished Gold + Pale Spectral Violet
    vec3 p0a = vec3(0.95, 0.92, 0.85);
    vec3 p0b = vec3(0.85, 0.66, 0.38);
    vec3 p0c = vec3(0.68, 0.62, 0.96);

    // 1: Dawn Sea (Gold + Seafoam + Warm Ivory)
    vec3 p1a = vec3(0.96, 0.87, 0.68);
    vec3 p1b = vec3(0.46, 0.78, 0.78);
    vec3 p1c = vec3(0.98, 0.95, 0.88);

    // 2: Ember & Prism (Cinder Coral + Gold + Ice Cyan)
    vec3 p2a = vec3(0.98, 0.54, 0.36);
    vec3 p2b = vec3(0.97, 0.80, 0.45);
    vec3 p2c = vec3(0.58, 0.85, 0.98);

    vec3 c0 = mix(mix(p0a, p0b, smoothstep(0.15, 0.75, vRibbon)), p0c, vEnergy * 0.7);
    vec3 c1 = mix(mix(p1a, p1b, smoothstep(0.15, 0.8, vRibbon)), p1c, vEnergy * 0.65);
    vec3 c2 = mix(mix(p2a, p2b, smoothstep(0.15, 0.8, vRibbon)), p2c, vEnergy * 0.65);

    vec3 col = vPalette < 0.5 ? c0 : (vPalette < 1.5 ? c1 : c2);
    col = mix(col, vec3(1.0, 0.98, 0.94), hot * 0.45);

    gl_FragColor = vec4(col, core * vAlpha);
  }
`;

export function mountHeroField(
  canvas: HTMLCanvasElement,
  host: HTMLElement,
  opts: { onTelemetry?: (x: number, y: number, active: boolean) => void } = {},
): HeroFieldHandle | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const COUNT = window.innerWidth < 760 ? 16000 : 38000;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 60);
  camera.position.set(0, 0.25, 8.6);

  const positions = new Float32Array(COUNT * 3);
  const seeds = new Float32Array(COUNT * 3);
  const ribbons = new Float32Array(COUNT);

  // Deterministic PRNG for clean, repeatable elegance
  let s = 20261210;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };

  for (let i = 0; i < COUNT; i++) {
    positions[i * 3] = 0;
    positions[i * 3 + 1] = 0;
    positions[i * 3 + 2] = 0;
    seeds[i * 3] = rand();
    seeds[i * 3 + 1] = rand();
    seeds[i * 3 + 2] = rand();
    // Cluster into 9 distinct luminous ribbons with airy scatter between them
    const band = Math.floor(rand() * 9) / 8;
    ribbons[i] = Math.min(1, Math.max(0, band + (rand() - 0.5) * 0.08));
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
  geo.setAttribute('aRibbon', new THREE.BufferAttribute(ribbons, 1));

  const uniforms = {
    uTime: { value: 4.2 },
    uModeFlow: { value: 1 },
    uModeOrbit: { value: 0 },
    uModeLens: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uPointerActive: { value: 0 },
    uHold: { value: 0 },
    uPulse: { value: 0 },
    uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    uPalette: { value: 0 },
    uSkyLift: { value: 0.62 },
    uFloorCut: { value: -0.14 },
  };

  const mat = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geo, mat);
  scene.add(points);

  let targetMode: HeroMode = 'flow';
  let targetPtrX = 0;
  let targetPtrY = 0;
  let ptrActive = 0;
  let holding = false;
  let inView = true;
  let raf = 0;
  let last = performance.now();

  const resize = () => {
    const r = host.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width));
    const h = Math.max(1, Math.round(r.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    uniforms.uPixelRatio.value = dpr;
    const isNarrow = w < 760;
    uniforms.uSkyLift.value = isNarrow ? 1.15 : 0.68;
    uniforms.uFloorCut.value = isNarrow ? 0.36 : -0.12;
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (reduced.matches) renderer.render(scene, camera);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  const onMove = (e: PointerEvent) => {
    if (!finePointer.matches || e.pointerType !== 'mouse') return;
    const r = host.getBoundingClientRect();
    targetPtrX = ((e.clientX - r.left) / r.width) * 2 - 1;
    targetPtrY = -(((e.clientY - r.top) / r.height) * 2 - 1);
    ptrActive = 1;
    opts.onTelemetry?.(targetPtrX, targetPtrY, true);
  };

  const onLeave = () => {
    ptrActive = 0;
    holding = false;
    opts.onTelemetry?.(0, 0, false);
  };

  const onDown = (e: PointerEvent) => {
    if (e.button !== 0) return;
    const el = e.target as HTMLElement | null;
    if (el?.closest('a, button, summary, input, dialog')) return;
    holding = true;
  };

  const onUp = () => {
    if (holding) {
      holding = false;
      uniforms.uPulse.value = 1;
    }
  };

  host.addEventListener('pointermove', onMove, { passive: true });
  host.addEventListener('pointerleave', onLeave);
  host.addEventListener('pointerdown', onDown);
  window.addEventListener('pointerup', onUp);

  const tick = (now: number) => {
    raf = 0;
    if (!inView || reduced.matches) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    uniforms.uTime.value += dt;

    const k = Math.min(1, dt * 4.5);
    const desired = MODE_INDEX[targetMode];
    uniforms.uModeFlow.value += ((desired === 0 ? 1 : 0) - uniforms.uModeFlow.value) * k;
    uniforms.uModeOrbit.value += ((desired === 1 ? 1 : 0) - uniforms.uModeOrbit.value) * k;
    uniforms.uModeLens.value += ((desired === 2 ? 1 : 0) - uniforms.uModeLens.value) * k;

    uniforms.uPointer.value.x += (targetPtrX - uniforms.uPointer.value.x) * Math.min(1, dt * 7);
    uniforms.uPointer.value.y += (targetPtrY - uniforms.uPointer.value.y) * Math.min(1, dt * 7);
    uniforms.uPointerActive.value +=
      (ptrActive - uniforms.uPointerActive.value) * Math.min(1, dt * 5);
    uniforms.uHold.value += ((holding ? 1 : 0) - uniforms.uHold.value) * Math.min(1, dt * 6);
    if (uniforms.uPulse.value > 0) {
      uniforms.uPulse.value = Math.max(0, uniforms.uPulse.value - dt * 1.15);
    }

    // Subtle camera breathing tied to pointer parallax
    camera.position.x +=
      (uniforms.uPointer.value.x * 0.45 - camera.position.x) * Math.min(1, dt * 3);
    camera.position.y +=
      (0.25 + uniforms.uPointer.value.y * 0.28 - camera.position.y) * Math.min(1, dt * 3);
    camera.lookAt(0, 0.05, 0);

    renderer.render(scene, camera);
    raf = requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (!entry) return;
      inView = entry.isIntersecting;
      if (inView && !reduced.matches && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      } else if (!inView && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    },
    { threshold: 0.01 },
  );
  io.observe(host);

  const onReducedChange = () => {
    if (reduced.matches) {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      renderer.render(scene, camera);
    } else if (inView && !raf) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };
  reduced.addEventListener('change', onReducedChange);

  // Initial render immediately
  renderer.render(scene, camera);
  if (!reduced.matches) {
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }

  return {
    setMode(mode: HeroMode) {
      targetMode = mode;
      if (reduced.matches) {
        const d = MODE_INDEX[mode];
        uniforms.uModeFlow.value = d === 0 ? 1 : 0;
        uniforms.uModeOrbit.value = d === 1 ? 1 : 0;
        uniforms.uModeLens.value = d === 2 ? 1 : 0;
        renderer.render(scene, camera);
      }
    },
    setPalette(index: number) {
      uniforms.uPalette.value = index;
      if (reduced.matches) renderer.render(scene, camera);
    },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      reduced.removeEventListener('change', onReducedChange);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    },
  };
}
