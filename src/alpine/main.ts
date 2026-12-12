import { soundscape } from './sound';
import { playStudy } from './studies';
import { landscape, localPhase, type Hour } from './landscape';
import { constellation, order, type Constellation } from './constellations';
import { visits, remember, isProject, keepsakes, type ProjectKey } from './keepsakes';

const canvas = document.querySelector<HTMLCanvasElement>('[data-lake]')!;
const menu = document.querySelector<HTMLDetailsElement>('.menu')!;
const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
document.addEventListener('click', (event) => {
  if (!(event.target as Element).closest('.menu summary')) menu.open = false;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary')!.focus();
  }
});

function campsite() {
  const panel = document.querySelector<HTMLElement>('.instruments')!;
  const audio = soundscape(panel.querySelector<HTMLButtonElement>('.sound')!);
  const fire = document.querySelector<HTMLButtonElement>('.stoke')!;
  const announcement = document.querySelector<HTMLElement>('[data-star-name]')!;
  const finds = visits();
  const tokens = document.querySelectorAll<HTMLButtonElement>('.souvenir');
  let next = 0,
    sign: Constellation | undefined,
    month: number;
  const pause = panel.querySelector<HTMLButtonElement>('.pause')!;
  const hours = panel.querySelectorAll<HTMLButtonElement>('[data-hour]');
  const clock = panel.querySelector<HTMLButtonElement>('.local-time')!;
  const time = clock.querySelector('time')!;
  let active: Hour,
    manual: Hour | undefined,
    minuteTimer = 0,
    paused = reduced.matches,
    visible = true,
    elapsed = 0;
  let meteor: { x: number; y: number; at: number; tapped: boolean } | undefined;
  // Schedule against visible time, independent of repaints and time changes.
  let nextMeteor = 50 + Math.random() * 38;
  function streak(x: number, y: number, tapped: boolean) {
    meteor = { x, y, at: elapsed, tapped };
    nextMeteor = elapsed + 85 + Math.random() * 65;
  }
  let render: ReturnType<typeof landscape>;
  let last = performance.now(),
    frame = 0;
  function paint() {
    if (sign && elapsed - sign.at > 8.1) clearSign();
    render.paint(active, !paused && !document.hidden && visible, elapsed, month, meteor, sign);
  }
  function clearSign() {
    sign = undefined;
    delete fire.dataset.sign;
    announcement.textContent = '';
  }
  function stoke(key: ProjectKey) {
    audio.chime();
    next = (order.indexOf(key) + 1) % order.length;
    sign = constellation(key, elapsed - (paused ? 3.35 : 0));
    fire.dataset.sign = sign.name;
    announcement.textContent = sign.description + ' in the stars, from ' + sign.name + '.';
    paint();
  }
  fire.onclick = () => stoke(order[next]!);
  fire.hidden = false;
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && sign) {
      clearSign();
      paint();
    }
  });
  function unpack() {
    visits();
    for (const button of tokens) {
      const key = button.closest<HTMLElement>('[data-primary-project]')!.dataset.primaryProject;
      if (!isProject(key)) continue;
      button.hidden = !finds.has(key);
      button.title = 'See the ' + keepsakes[key].toLowerCase() + ' at camp';
      button.onclick = () => {
        fire.focus({ preventScroll: true });
        canvas.scrollIntoView({ block: 'start', behavior: reduced.matches ? 'instant' : 'smooth' });
        stoke(key);
      };
    }
    paint();
  }
  function tick(now: number) {
    if (render.changing || now - last >= 50) {
      elapsed += Math.min(now - last, 120) * 0.001;
      last = now;
      if (elapsed >= nextMeteor && active !== 'day' && !sign && !render.changing)
        streak(0.53 + Math.random() * 0.32, 0.12 + Math.random() * 0.16, false);
      paint();
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (paused && render.changing) paint();
    if (visible && !paused && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
    pause.classList.toggle('stopped', paused);
    pause.ariaLabel = pause.title = paused ? 'Play animation' : 'Pause animation';
  }
  function draw() {
    render = landscape(canvas, active, fire, finds);
    paint();
  }
  // Read the viewer's wall clock independently of the animation. Revisiting a
  // sleeping tab can skip several phases or even cross a time-zone boundary.
  function refreshClock() {
    clearTimeout(minuteTimer);
    const now = new Date();
    month = now.getMonth();
    time.dateTime = now.toTimeString().slice(0, 5);
    time.textContent = now.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
    clock.setAttribute('aria-pressed', String(!manual));
    clock.title = manual ? 'Follow local time' : 'Keep this scene';
    const phase = manual ?? localPhase(now);
    if (phase !== active) {
      active = phase;
      audio.setPhase(phase);
      for (const choice of hours)
        choice.setAttribute('aria-pressed', String(choice.dataset.hour === active));
      if (render) paint();
      else draw();
    }
    if (!document.hidden)
      minuteTimer = window.setTimeout(refreshClock, 60_000 - (now.getTime() % 60_000));
  }
  clock.onclick = () => {
    manual = manual ? undefined : active;
    refreshClock();
  };
  for (const button of hours) {
    button.onclick = () => {
      manual = button.dataset.hour as Hour;
      refreshClock();
    };
  }
  canvas.closest('section')!.addEventListener('click', (event) => {
    if (paused || (event.target as Element).closest('a,button,details,.intro')) return;
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width,
      y = (event.clientY - rect.top) / rect.height;
    if (y < 0.59 && (!meteor || elapsed - meteor.at > 7)) streak(x, y, true);
  });
  pause.onclick = () => {
    paused = !paused;
    sync();
  };
  reduced.addEventListener('change', () => {
    paused = reduced.matches;
    sync();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry!.isIntersecting;
    sync();
  }).observe(canvas);
  document.addEventListener('visibilitychange', () => {
    refreshClock();
    sync();
  });
  window.addEventListener('pageshow', () => {
    refreshClock();
    unpack();
  });
  window.addEventListener('campchange', unpack);
  let queued = 0;
  new ResizeObserver(() => {
    cancelAnimationFrame(queued);
    queued = requestAnimationFrame(draw);
  }).observe(canvas);
  refreshClock();
  unpack();
  sync();
  panel.hidden = false;
}
if (canvas.getContext('2d', { alpha: false })) campsite();

const works = document.querySelector<HTMLElement>('.works')!;
const views = document.querySelector<HTMLElement>('.views')!;
const cards = [...works.querySelectorAll<HTMLElement>('article')];
// Progressively enhance content that is already visible and usable. Never
// leave a section waiting for JS, including on return to a scrolled page.
const entrances = new WeakMap<Element, Animation>();
function reveal(node: Element, delay = 0, distance = 12) {
  if (reduced.matches || pausedByViewer() || node.matches(':focus-within')) return;
  entrances.get(node)?.cancel();
  const animation = node.animate(
    [
      { opacity: 0.45, translate: '0 ' + distance + 'px' },
      { opacity: 1, translate: '0 0' },
    ],
    { duration: 390, easing: 'cubic-bezier(0.18,0.8,0.2,1)', delay, fill: 'backwards' },
  );
  entrances.set(node, animation);
}
function pausedByViewer() {
  return !!document.querySelector('.pause.stopped');
}
const entering = new IntersectionObserver((items, observer) => {
  for (const item of items) {
    if (!item.isIntersecting) continue;
    observer.unobserve(item.target);
    if (item.boundingClientRect.top > innerHeight * 0.6)
      reveal(
        item.target,
        item.target.matches('article:nth-child(even)') && innerWidth >= 740 ? 65 : 0,
      );
  }
});
for (const el of [
  ...cards,
  ...document.querySelectorAll('.chapter-head, .notable, #about, #contact .wrap'),
])
  entering.observe(el);
let stopCurrent: (() => void) | null = null;
views.hidden = false;
for (const button of views.querySelectorAll('button')) {
  button.onclick = () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    stopCurrent?.();
    works.classList.toggle('list', button.dataset.view === 'list');
    for (const option of views.querySelectorAll('button'))
      option.setAttribute('aria-pressed', String(button === option));
    let delay = 0;
    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      if (rect.top >= innerHeight || rect.bottom <= 0) continue;
      entering.unobserve(card);
      reveal(card, delay, 7);
      delay += 32;
    }
  };
}

for (const frame of works.querySelectorAll<HTMLElement>('[data-preview]')) {
  const video = frame.querySelector('video')!;
  const tryIt = frame.querySelector<HTMLButtonElement>('.try');
  const study = frame.querySelector<HTMLElement>('.study');
  const shot = frame.querySelector<HTMLAnchorElement>('.wb-image-open')!;
  let endStudy: (() => void) | undefined;
  const name = frame.closest('article')!.querySelector('h3')!.textContent!.trim();
  const toggle = frame.querySelector<HTMLButtonElement>('[data-preview-play]')!;
  const label = toggle.querySelector('[data-preview-label]')!;
  const message = frame.querySelector<HTMLElement>('.problem')!;
  let auto = false,
    generation = 0;
  function state(value: string) {
    frame.dataset.previewState = value;
    const playing = value === 'playing' || value === 'loading';
    toggle.classList.toggle('playing', playing);
    const action = playing ? 'Pause' : value === 'error' ? 'Retry' : 'Play';
    label.textContent = action;
    toggle.ariaLabel = action + ' ' + name + ' preview';
    message.textContent = value === 'error' ? 'Preview unavailable. Retry' : '';
    message.hidden = value !== 'error';
  }
  function stop() {
    if (endStudy && study && tryIt) {
      endStudy();
      endStudy = undefined;
      study.hidden = true;
      toggle.hidden = false;
      shot.inert = false;
      tryIt.hidden = false;
      tryIt.setAttribute('aria-expanded', 'false');
    }
    generation++;
    auto = false;
    if (stopCurrent === stop) stopCurrent = null;
    state('still');
    if (video.hasAttribute('src')) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
  }
  async function play(hover: boolean) {
    if (stopCurrent !== stop) stopCurrent?.();
    stopCurrent = stop;
    auto = hover;
    const id = ++generation;
    if (!video.hasAttribute('src') || video.error)
      video.src = '/media/previews/' + video.dataset.clip + '.mp4';
    state('loading');
    video.muted = true;
    try {
      await video.play();
      if (id === generation) {
        state('playing');
        if (!hover) remember(frame.dataset.preview);
      }
    } catch {
      if (id === generation) state('error');
    }
  }
  toggle.hidden = false;
  if (tryIt && study && study.querySelector('canvas')!.getContext('2d')) {
    tryIt.hidden = false;
    tryIt.onclick = () => {
      stopCurrent?.();
      stopCurrent = stop;
      tryIt.hidden = toggle.hidden = shot.inert = true;
      tryIt.setAttribute('aria-expanded', 'true');
      study.hidden = false;
      endStudy = playStudy(study, reduced, () => {
        stop();
        tryIt.focus({ preventScroll: true });
      });
      remember(frame.dataset.preview);
    };
  }
  shot.onpointerenter = (event) => {
    if (
      event.pointerType === 'mouse' &&
      !reduced.matches &&
      !connection?.saveData &&
      matchMedia('(hover: hover)').matches &&
      frame.dataset.previewState === 'still' &&
      !works.querySelector('.study:not([hidden])') &&
      !works.classList.contains('list')
    )
      void play(true);
  };
  frame.onpointerleave = () => {
    if (auto && frame.dataset.previewState !== 'error') stop();
  };
  toggle.onclick = () => {
    if (frame.dataset.previewState === 'playing' || frame.dataset.previewState === 'loading') {
      generation++;
      auto = false;
      video.pause();
      state('paused');
    } else void play(false);
  };
  new IntersectionObserver(([entry]) => {
    if (!entry!.isIntersecting && (endStudy || video.hasAttribute('src'))) {
      const rect = frame.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= innerHeight) stop();
    }
  }).observe(frame);
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopCurrent?.();
});
window.addEventListener('pagehide', () => stopCurrent?.());
