import './motion';
import { mountHeroField } from './hero-gl';

/* ── 1. Top Reading-Progress Hairline ──────────────────────────────────── */
(() => {
  const bar = document.querySelector('[data-scroll-progress]');
  if (!bar) return;
  let queued = false;
  const update = () => {
    queued = false;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    bar.style.setProperty('--scroll-progress', String(Math.min(1, Math.max(0, scrollY / max))));
  };
  addEventListener(
    'scroll',
    () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
})();

/* ── 2. Live WebGL Optical-Filament Hero & Atmosphere Switcher ─────────── */
(() => {
  const cover = document.querySelector('.wb-cover');
  const scene = document.querySelector('.wb-scene');
  const selector = document.querySelector('.wb-scene-selector');
  const caption = document.querySelector('[data-scene-caption]:not(button)');
  const glCanvas = document.querySelector('[data-hero-gl]');
  const modeWrap = document.querySelector('[data-field-modes]');
  const tele = document.querySelector('[data-hero-telemetry]');
  if (!cover || !scene || !selector || !caption) return;

  selector.hidden = false;
  const buttons = [...selector.querySelectorAll('button')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let revision = 0;
  let outgoing;
  let animation;

  // Mount live 38k-particle GPU shader field
  const gl =
    glCanvas &&
    mountHeroField(glCanvas, cover, {
      onTelemetry(nx, ny, active) {
        if (!tele) return;
        if (!active) {
          tele.textContent = '38,000 GPU PARTICLES · MOVE OR HOLD SKY';
          return;
        }
        const az = (nx * 45).toFixed(1);
        const el = (ny * 30).toFixed(1);
        tele.textContent = `38,000 GPU PARTICLES · AZ ${nx >= 0 ? '+' : ''}${az}° · EL ${ny >= 0 ? '+' : ''}${el}°`;
      },
    });

  if (gl && modeWrap) {
    modeWrap.hidden = false;
    const modeBtns = [...modeWrap.querySelectorAll('[data-gl-mode]')];
    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        gl.setMode(btn.dataset.glMode);
        modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      });
    });
  } else if (glCanvas && !gl) {
    glCanvas.hidden = true;
  }

  const clearTransition = () => {
    animation?.cancel();
    outgoing?.remove();
    outgoing = undefined;
  };

  const choose = async (button) => {
    const request = ++revision;
    selector.setAttribute('aria-busy', 'true');
    const next = new Image();
    next.src = button.dataset.sceneImage;
    try {
      await next.decode();
    } catch {
      if (request === revision) selector.setAttribute('aria-busy', 'false');
      return;
    }
    if (request !== revision) return;
    clearTransition();
    if (!reduced.matches && cover.dataset.scene !== button.dataset.sceneKey) {
      outgoing = scene.cloneNode();
      outgoing.className = 'wb-scene-outgoing';
      outgoing.alt = '';
      outgoing.setAttribute('aria-hidden', 'true');
      outgoing.style.objectPosition = getComputedStyle(scene).objectPosition;
      scene.parentElement.insertBefore(outgoing, glCanvas || null);
    }
    cover.dataset.scene = button.dataset.sceneKey;
    scene.src = button.dataset.sceneImage;
    scene.alt = button.dataset.sceneAlt;
    caption.textContent = button.dataset.sceneCaption;
    gl?.setPalette(Number(button.dataset.scenePalette || 0));
    buttons.forEach((item) => {
      const active = item === button;
      item.setAttribute('aria-pressed', String(active));
      const mark = item.querySelector('b');
      if (mark) mark.textContent = active ? '−' : '+';
    });
    selector.setAttribute('aria-busy', 'false');
    if (outgoing) {
      const old = outgoing;
      animation = old.animate([{ opacity: 0.45 }, { opacity: 0 }], {
        duration: 420,
        easing: 'ease-out',
      });
      animation.finished.then(() => old.remove()).catch(() => old.remove());
    }
  };

  buttons.forEach((button) => button.addEventListener('click', () => void choose(button)));
  selector.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const current = buttons.indexOf(document.activeElement);
    const index =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? buttons.length - 1
          : (current + buttons.length + (event.key === 'ArrowLeft' ? -1 : 1)) % buttons.length;
    buttons[index].focus();
    void choose(buttons[index]);
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) clearTransition();
  });
})();

/* ── 3. Interactive Full-Bleed Screening Room ──────────────────────────── */
(() => {
  const reel = document.querySelector('[data-reel]');
  if (!reel) return;
  const data = JSON.parse(reel.querySelector('[data-reel-data]')?.textContent || '[]');
  if (!data.length) return;

  const screen = reel.querySelector('[data-reel-screen]');
  const poster = reel.querySelector('[data-reel-poster]');
  const video = reel.querySelector('[data-reel-video]');
  const kindEl = reel.querySelector('[data-reel-kind]');
  const statusEl = reel.querySelector('[data-reel-status]');
  const titleEl = reel.querySelector('[data-reel-title]');
  const hookEl = reel.querySelector('[data-reel-hook]');
  const descEl = reel.querySelector('[data-reel-desc]');
  const statsEl = reel.querySelector('[data-reel-stats]');
  const launchEl = reel.querySelector('[data-reel-launch]');
  const launchLabel = reel.querySelector('[data-reel-launch-label]');
  const caseEl = reel.querySelector('[data-reel-case]');
  const counterEl = reel.querySelector('[data-reel-counter]');
  const playBtn = reel.querySelector('[data-reel-play]');
  const playIcon = reel.querySelector('[data-reel-play-icon]');
  const playLabel = reel.querySelector('[data-reel-play-label]');
  const prevBtn = reel.querySelector('[data-reel-prev]');
  const nextBtn = reel.querySelector('[data-reel-next]');
  const thumbs = [...reel.querySelectorAll('[data-reel-select]')];

  let active = 0;

  const stopVideo = (unload = true) => {
    video.pause();
    screen.dataset.playing = 'false';
    playIcon.textContent = '▶';
    playLabel.textContent = 'Play footage';
    if (unload && video.hasAttribute('src')) {
      video.removeAttribute('src');
      video.load();
    }
  };

  const select = (idx) => {
    active = (idx + data.length) % data.length;
    const item = data[active];
    stopVideo(true);
    reel.style.setProperty('--reel-accent', item.accent);
    poster.removeAttribute('srcset');
    poster.src = item.poster;
    poster.alt = item.alt;
    kindEl.textContent = `${item.index} / ${item.kind}`;
    statusEl.textContent = item.status;
    titleEl.textContent = item.name;
    hookEl.textContent = item.note;
    descEl.textContent = item.decision;
    statsEl.innerHTML = item.stats
      .map(([v, l]) => `<div><dt>${v}</dt><dd>${l}</dd></div>`)
      .join('');
    launchEl.href = item.href || item.caseHref;
    if (item.href?.startsWith('http')) {
      launchEl.target = '_blank';
      launchEl.rel = 'noopener';
    } else {
      launchEl.removeAttribute('target');
      launchEl.removeAttribute('rel');
    }
    launchLabel.textContent = item.playLabel;
    caseEl.href = item.caseHref;
    counterEl.textContent = `${item.index} / 0${data.length}`;
    playBtn.setAttribute('aria-label', `Play ${item.name} preview`);
    thumbs.forEach((btn, i) => btn.setAttribute('aria-selected', String(i === active)));
  };

  playBtn.addEventListener('click', async () => {
    if (screen.dataset.playing === 'true') {
      stopVideo(false);
      return;
    }
    const item = data[active];
    video.muted = true;
    if (video.getAttribute('src') !== item.video) {
      video.src = item.video;
      video.load();
    }
    try {
      playLabel.textContent = 'Loading…';
      await video.play();
      screen.dataset.playing = 'true';
      playIcon.textContent = 'Ⅱ';
      playLabel.textContent = 'Pause footage';
    } catch {
      stopVideo(true);
    }
  });

  prevBtn.addEventListener('click', () => select(active - 1));
  nextBtn.addEventListener('click', () => select(active + 1));
  thumbs.forEach((btn, i) => {
    btn.addEventListener('click', () => select(i));
    btn.addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      const target =
        e.key === 'Home'
          ? 0
          : e.key === 'End'
            ? data.length - 1
            : (i + data.length + (e.key === 'ArrowLeft' ? -1 : 1)) % data.length;
      select(target);
      thumbs[target]?.focus();
    });
  });

  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && screen.dataset.playing === 'true') stopVideo(true);
  }).observe(screen);
})();

/* ── 4. Folding 3D-Paper Navigation Sheet ──────────────────────────────── */
(() => {
  const index = document.querySelector('.wb-index');
  if (!index) return;
  const summary = index.querySelector('summary');
  const sheet = index.querySelector('.wb-fold-sheet');
  const items = sheet ? [...sheet.querySelectorAll('a')] : [];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let state = index.open ? 'open' : 'closed';
  let animations = [];
  let closeToken = 0;

  const setState = (next) => {
    state = next;
    index.dataset.foldState = next;
    if (sheet) sheet.inert = next === 'closing';
  };
  const stopAnimations = () => {
    animations.forEach((animation) => animation.cancel());
    animations = [];
  };
  const visualState = (item) => {
    const style = getComputedStyle(item);
    return {
      transform: style.transform === 'none' ? 'none' : style.transform,
      opacity: style.opacity,
    };
  };
  const animateItems = (opening, preserveCurrent = false) => {
    const current = new Map(items.map((item) => [item, visualState(item)]));
    stopAnimations();
    if (reduced.matches || !items.length) return Promise.resolve();
    const order = opening ? items : [...items].reverse();
    const duration = 260;
    animations = order.map((item, position) => {
      const from = preserveCurrent
        ? current.get(item)
        : opening
          ? { transform: 'rotateX(-55deg)', opacity: '0' }
          : current.get(item);
      const to = opening
        ? { transform: 'none', opacity: '1' }
        : { transform: 'rotateX(-55deg)', opacity: '0' };
      return item.animate([from, to], {
        duration,
        delay: position * 38,
        easing: 'cubic-bezier(.2,.75,.25,1)',
        fill: 'both',
      });
    });
    return Promise.all(animations.map((animation) => animation.finished.catch(() => undefined)));
  };
  const open = () => {
    const wasClosing = state === 'closing';
    const token = ++closeToken;
    index.open = true;
    setState('opening');
    if (reduced.matches) {
      setState('open');
      return;
    }
    void animateItems(true, wasClosing).then(() => {
      if (token === closeToken && state === 'opening') {
        stopAnimations();
        setState('open');
      }
    });
  };
  const close = ({ focus = false } = {}) => {
    const token = ++closeToken;
    if (!index.open && state === 'closed') return;
    setState('closing');
    if (reduced.matches) {
      index.open = false;
      setState('closed');
      if (focus) summary.focus();
      return;
    }
    void animateItems(false).then(() => {
      if (token !== closeToken || state !== 'closing') return;
      stopAnimations();
      index.open = false;
      setState('closed');
      if (focus) summary.focus();
    });
  };
  const toggle = () => (index.open && state !== 'closing' ? close() : open());

  index.dataset.foldState = index.open ? 'open' : 'closed';
  summary.addEventListener('click', (event) => {
    event.preventDefault();
    toggle();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && index.open) close({ focus: true });
  });
  document.addEventListener('pointerdown', (event) => {
    if (index.open && !index.contains(event.target)) close();
  });
  items.forEach((link) => {
    link.addEventListener('click', () => {
      close();
      const target = document.querySelector(link.hash);
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches && state === 'closing') {
      stopAnimations();
      index.open = false;
      setState('closed');
    } else if (reduced.matches && state === 'opening') {
      stopAnimations();
      index.open = true;
      setState('open');
    }
  });
})();

/* ── 5. Notable Health Interactive Blueprint + SVG Schematic Sync ──────── */
(() => {
  const root = document.querySelector('[data-arch]');
  if (!root) return;
  const tabs = [...root.querySelectorAll('[data-arch-tab]')];
  const panels = [...root.querySelectorAll('[data-arch-panel]')];

  const activateTab = (key, focus = false) => {
    tabs.forEach((tab) => {
      const active = tab.dataset.archTab === key;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.archPanel !== key;
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activateTab(tab.dataset.archTab));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const idx = tabs.indexOf(tab);
      const next =
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? tabs.length - 1
            : (idx + tabs.length + (event.key === 'ArrowLeft' ? -1 : 1)) % tabs.length;
      activateTab(tabs[next].dataset.archTab, true);
    });
  });

  panels.forEach((panel) => {
    const nodesData = JSON.parse(panel.querySelector('[data-arch-nodes]')?.textContent || '[]');
    const buttons = [...panel.querySelectorAll('[data-arch-node]')];
    const svgNodes = [...panel.querySelectorAll('[data-svg-node]')];
    const titleEl = panel.querySelector('[data-inspector-title]');
    const bodyEl = panel.querySelector('[data-inspector-body]');

    const selectNode = (i) => {
      buttons.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
      svgNodes.forEach((g, k) => g.classList.toggle('is-active', k === i));
      if (nodesData[i]) {
        titleEl.textContent = nodesData[i].label;
        bodyEl.textContent = nodesData[i].detail;
      }
    };

    buttons.forEach((btn, i) => btn.addEventListener('click', () => selectNode(i)));
    svgNodes.forEach((g, i) => g.addEventListener('click', () => selectNode(i)));
  });

  document.addEventListener('wb:select-arch', (e) => {
    if (e.detail?.key) activateTab(e.detail.key);
  });
})();

/* ── 6. Subtle Cursor-Tracked Specular Highlights on Bento Tiles ───────── */
(() => {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  for (const card of document.querySelectorAll('.wb-project')) {
    card.addEventListener(
      'pointermove',
      (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`);
        card.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`);
      },
      { passive: true },
    );
  }
})();

/* ── 7. 3-Mode Eyeshot Drafting Instrument (Bisect · Angle · Radius) ───── */
(() => {
  const bench = document.querySelector('[data-eye-bench]');
  if (!bench) return;
  const canvas = bench.querySelector('[data-eye-canvas]');
  const modeBtns = [...bench.querySelectorAll('[data-eye-mode]')];
  const promptEl = bench.querySelector('[data-eye-prompt]');
  const slider = bench.querySelector('[data-eye-slider]');
  const sliderLabel = bench.querySelector('[data-eye-slider-label]');
  const lockBtn = bench.querySelector('[data-eye-lock]');
  const nextBtn = bench.querySelector('[data-eye-next]');
  const scoreEl = bench.querySelector('[data-eye-score]');
  const streakEl = bench.querySelector('[data-eye-streak]');
  const coordsEl = bench.querySelector('[data-eye-coords]');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = 640;
  const H = 400;

  let mode = 'bisect';
  let locked = false;
  let round = {};
  let dragging = false;
  const history = [];

  const updateStreak = () => {
    if (!streakEl) return;
    if (!history.length) {
      streakEl.textContent = 'Session · 0 rounds locked';
      return;
    }
    const avg = history.reduce((a, b) => a + b, 0) / history.length;
    streakEl.textContent = `Session · ${history.length} ${history.length === 1 ? 'round' : 'rounds'} · ${avg.toFixed(1)}% avg`;
  };

  const newRound = () => {
    locked = false;
    lockBtn.disabled = false;
    if (mode === 'bisect') {
      const ang = (Math.random() * 0.9 - 0.45) * Math.PI * 0.7;
      const half = 155 + Math.random() * 60;
      const cx = W * (0.43 + Math.random() * 0.14);
      const cy = H * (0.45 + Math.random() * 0.1);
      round = {
        ax: cx - Math.cos(ang) * half,
        ay: cy - Math.sin(ang) * half,
        bx: cx + Math.cos(ang) * half,
        by: cy + Math.sin(ang) * half,
        guess: 0.34 + Math.random() * 0.32,
      };
      slider.min = '5';
      slider.max = '95';
      slider.step = '0.5';
      slider.value = (round.guess * 100).toFixed(1);
      sliderLabel.textContent = 'Midpoint';
      promptEl.textContent = 'Mark the exact midpoint of the segment.';
      scoreEl.textContent = 'Click or drag along the segment, then lock in.';
    } else if (mode === 'angle') {
      const target = Math.round(36 + Math.random() * 114);
      const base = -0.16 + Math.random() * 0.32;
      const guessDeg = Math.max(15, Math.min(165, target + (Math.random() < 0.5 ? -24 : 24)));
      round = { ox: W * 0.48, oy: H * 0.68, base, target, guessDeg };
      slider.min = '10';
      slider.max = '170';
      slider.step = '0.5';
      slider.value = String(guessDeg);
      sliderLabel.textContent = 'Angle';
      promptEl.textContent = `Match a ${target}° angle from the base arm.`;
      scoreEl.textContent = 'Drag the coral arm to the target angle, then lock in.';
    } else {
      const targetR = Math.round(62 + Math.random() * 68);
      const guessR = Math.max(24, Math.min(155, targetR + (Math.random() < 0.5 ? -26 : 26)));
      round = { cx: W * 0.62, cy: H * 0.52, refX: W * 0.19, targetR, guessR };
      slider.min = '24';
      slider.max = '155';
      slider.step = '1';
      slider.value = String(guessR);
      sliderLabel.textContent = 'Radius';
      promptEl.textContent = 'Size the circle so its radius matches the reference bar.';
      scoreEl.textContent = 'Drag outward from the circle center, then lock in.';
    }
    draw();
  };

  const drawGrid = () => {
    ctx.fillStyle = '#f4efe4';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#dfd8c7';
    ctx.lineWidth = 1;
    for (let x = 20; x < W; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, H);
      ctx.stroke();
    }
    for (let y = 20; y < H; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(W, y + 0.5);
      ctx.stroke();
    }
    // Fine brass drafting ticks along top and left edges
    ctx.strokeStyle = '#9e9581';
    for (let x = 20; x < W; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, x % 100 === 0 ? 10 : 5);
      ctx.stroke();
    }
    for (let y = 20; y < H; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(y % 100 === 0 ? 10 : 5, y + 0.5);
      ctx.stroke();
    }
  };

  const draw = () => {
    drawGrid();
    if (mode === 'bisect') {
      const { ax, ay, bx, by, guess } = round;
      const gx = ax + (bx - ax) * guess;
      const gy = ay + (by - ay) * guess;
      const mx = (ax + bx) / 2;
      const my = (ay + by) / 2;
      const len = Math.hypot(bx - ax, by - ay);
      const nx = -(by - ay) / len;
      const ny = (bx - ax) / len;

      ctx.strokeStyle = '#142228';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();

      ctx.fillStyle = '#142228';
      for (const [px, py] of [
        [ax, ay],
        [bx, by],
      ]) {
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (locked) {
        ctx.strokeStyle = '#1b6b57';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(mx - nx * 22, my - ny * 22);
        ctx.lineTo(mx + nx * 22, my + ny * 22);
        ctx.stroke();
        ctx.fillStyle = '#1b6b57';
        ctx.beginPath();
        ctx.arc(mx, my, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = '#d45542';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(gx - nx * 18, gy - ny * 18);
      ctx.lineTo(gx + nx * 18, gy + ny * 18);
      ctx.stroke();
      ctx.fillStyle = '#d45542';
      ctx.beginPath();
      ctx.arc(gx, gy, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f4efe4';
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (mode === 'angle') {
      const { ox, oy, base, target, guessDeg } = round;
      const len = 190;
      const guessRad = base - (guessDeg * Math.PI) / 180;
      const trueRad = base - (target * Math.PI) / 180;

      ctx.fillStyle = 'rgba(212, 85, 66, 0.14)';
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.arc(ox, oy, 74, guessRad, base, false);
      ctx.closePath();
      ctx.fill();

      if (locked) {
        ctx.strokeStyle = '#1b6b57';
        ctx.lineWidth = 3;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + Math.cos(trueRad) * len, oy + Math.sin(trueRad) * len);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.strokeStyle = '#142228';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + Math.cos(base) * len, oy + Math.sin(base) * len);
      ctx.stroke();

      const ux = ox + Math.cos(guessRad) * len;
      const uy = oy + Math.sin(guessRad) * len;
      ctx.strokeStyle = '#d45542';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ux, uy);
      ctx.stroke();

      ctx.fillStyle = '#142228';
      ctx.beginPath();
      ctx.arc(ox, oy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d45542';
      ctx.beginPath();
      ctx.arc(ux, uy, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f4efe4';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#142228';
      ctx.font = '600 13px "Geist Mono Variable", ui-monospace, monospace';
      ctx.fillText(`TARGET ${target}°`, 24, 34);
      if (locked) {
        ctx.fillStyle = '#1b6b57';
        ctx.fillText(`YOURS ${guessDeg.toFixed(1)}°`, 24, 54);
      }
    } else {
      const { cx, cy, refX, targetR, guessR } = round;
      // Reference vertical bar on the left = exact target radius
      const ry0 = cy - targetR / 2;
      const ry1 = cy + targetR / 2;
      ctx.strokeStyle = '#142228';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(refX, ry0);
      ctx.lineTo(refX, ry1);
      ctx.stroke();
      for (const y of [ry0, ry1]) {
        ctx.beginPath();
        ctx.moveTo(refX - 8, y);
        ctx.lineTo(refX + 8, y);
        ctx.stroke();
      }
      ctx.fillStyle = '#142228';
      ctx.font = '600 11px "Geist Mono Variable", ui-monospace, monospace';
      ctx.fillText('TARGET R', refX - 28, ry0 - 14);

      if (locked) {
        ctx.strokeStyle = '#1b6b57';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(cx, cy, targetR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.fillStyle = 'rgba(212, 85, 66, 0.1)';
      ctx.beginPath();
      ctx.arc(cx, cy, guessR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d45542';
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = '#142228';
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d45542';
      ctx.beginPath();
      ctx.arc(cx + guessR, cy, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f4efe4';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  };

  const applyPointer = (clientX, clientY, commit = true) => {
    const r = canvas.getBoundingClientRect();
    const x = ((clientX - r.left) / r.width) * W;
    const y = ((clientY - r.top) / r.height) * H;
    if (coordsEl) {
      coordsEl.textContent = `X ${Math.max(0, Math.min(W, x)).toFixed(1)} · Y ${Math.max(0, Math.min(H, y)).toFixed(1)}`;
    }
    if (!commit || locked) return;
    if (mode === 'bisect') {
      const { ax, ay, bx, by } = round;
      const dx = bx - ax;
      const dy = by - ay;
      const t = ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy);
      round.guess = Math.max(0.05, Math.min(0.95, t));
      slider.value = (round.guess * 100).toFixed(1);
    } else if (mode === 'angle') {
      const { ox, oy, base } = round;
      let deg = ((base - Math.atan2(y - oy, x - ox)) * 180) / Math.PI;
      while (deg < -90) deg += 360;
      while (deg > 270) deg -= 360;
      round.guessDeg = Math.max(10, Math.min(170, deg));
      slider.value = round.guessDeg.toFixed(1);
    } else {
      const dist = Math.hypot(x - round.cx, y - round.cy);
      round.guessR = Math.max(24, Math.min(155, dist));
      slider.value = round.guessR.toFixed(0);
    }
    draw();
  };

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    canvas.setPointerCapture(e.pointerId);
    applyPointer(e.clientX, e.clientY, true);
  });
  canvas.addEventListener('pointermove', (e) => {
    applyPointer(e.clientX, e.clientY, dragging);
  });
  canvas.addEventListener('pointerup', () => {
    dragging = false;
  });

  slider.addEventListener('input', () => {
    if (locked) return;
    if (mode === 'bisect') round.guess = Number(slider.value) / 100;
    else if (mode === 'angle') round.guessDeg = Number(slider.value);
    else round.guessR = Number(slider.value);
    draw();
  });

  lockBtn.addEventListener('click', () => {
    if (locked) return;
    locked = true;
    lockBtn.disabled = true;
    let pct = 0;
    if (mode === 'bisect') {
      const len = Math.hypot(round.bx - round.ax, round.by - round.ay);
      const errFrac = Math.abs(round.guess - 0.5);
      const errPx = errFrac * len;
      pct = Math.max(0, 100 - errFrac * 260);
      const note = pct >= 98 ? 'Laser eye.' : pct >= 92 ? 'Sharp.' : 'Try another round.';
      scoreEl.textContent = `${pct.toFixed(1)}% accuracy · ${errPx.toFixed(1)} px off midpoint · ${note}`;
    } else if (mode === 'angle') {
      const err = Math.abs(round.guessDeg - round.target);
      pct = Math.max(0, 100 - err * 2.2);
      const note = err <= 1.5 ? 'Dead-on.' : err <= 4 ? 'Close.' : 'Try another round.';
      scoreEl.textContent = `${pct.toFixed(1)}% accuracy · ${err.toFixed(1)}° off ${round.target}° · ${note}`;
    } else {
      const err = Math.abs(round.guessR - round.targetR);
      pct = Math.max(0, 100 - (err / round.targetR) * 180);
      const note = err <= 2.5 ? 'Compass-accurate.' : err <= 7 ? 'Sharp.' : 'Try another round.';
      scoreEl.textContent = `${pct.toFixed(1)}% accuracy · ${err.toFixed(1)} px off radius · ${note}`;
    }
    history.push(pct);
    updateStreak();
    draw();
  });

  nextBtn.addEventListener('click', newRound);
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.eyeMode;
      modeBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      newRound();
    });
  });

  newRound();
})();

/* ── 8. ⌘K Quick-Jump Command Palette ──────────────────────────────────── */
(() => {
  const dialog = document.querySelector('[data-palette]');
  const trigger = document.querySelector('[data-palette-open]');
  if (!dialog || !trigger) return;
  const input = dialog.querySelector('[data-palette-input]');
  const closeBtn = dialog.querySelector('[data-palette-close]');
  const items = [...dialog.querySelectorAll('[data-palette-item]')];
  trigger.hidden = false;

  const filter = () => {
    const q = input.value.trim().toLowerCase();
    items.forEach((li) => {
      const text = `${li.textContent} ${li.dataset.keywords || ''}`.toLowerCase();
      li.hidden = q ? !q.split(/\s+/).every((t) => text.includes(t)) : false;
    });
  };

  const open = () => {
    input.value = '';
    filter();
    dialog.showModal();
    input.focus();
  };

  trigger.addEventListener('click', open);
  closeBtn.addEventListener('click', () => dialog.close());
  input.addEventListener('input', filter);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const first = items.find((li) => !li.hidden)?.querySelector('a');
      if (first) {
        e.preventDefault();
        first.click();
      }
    }
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });

  items.forEach((li) => {
    const link = li.querySelector('a');
    link.addEventListener('click', (e) => {
      const action = link.dataset.paletteAction;
      if (action?.startsWith('arch:')) {
        document.dispatchEvent(
          new CustomEvent('wb:select-arch', { detail: { key: action.slice(5) } }),
        );
      } else if (action === 'copy-email') {
        e.preventDefault();
        navigator.clipboard?.writeText('aj8uppal@gmail.com').catch(() => {});
      }
      dialog.close();
    });
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else open();
    }
  });
})();

/* ── 9. Secondary Gallery Horizontal Controls ──────────────────────────── */
(() => {
  const track = document.querySelector('.wb-more-track');
  const controls = document.querySelector('.wb-gallery-controls');
  if (!track || !controls) return;
  const previous = controls.querySelector('[data-gallery-prev]');
  const next = controls.querySelector('[data-gallery-next]');
  controls.hidden = false;
  const update = () => {
    previous.disabled = track.scrollLeft < 2;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  };
  const scroll = (direction) => {
    const card = track.querySelector('article');
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    track.scrollBy({
      left: direction * step,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  };
  previous.addEventListener('click', () => scroll(-1));
  next.addEventListener('click', () => scroll(1));
  track.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(track);
  update();
})();
