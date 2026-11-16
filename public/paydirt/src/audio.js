'use strict';
// Chiptune SFX + music, synthesized live with WebAudio. No audio files.
const Sfx = (() => {
  let ac = null, master, sfxBus, musicBus, noiseBuf, pulse25, pulse12;
  const on = { sfx: true, music: true };
  const last = {};
  const midi = m => 440 * Math.pow(2, (m - 69) / 12);

  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = new AC();
    master = ac.createGain(); master.gain.value = 0.8;
    const comp = ac.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 10; comp.ratio.value = 5; comp.attack.value = 0.003; comp.release.value = 0.15;
    master.connect(comp); comp.connect(ac.destination);
    sfxBus = ac.createGain(); sfxBus.gain.value = on.sfx ? 0.5 : 0; sfxBus.connect(master);
    musicBus = ac.createGain(); musicBus.gain.value = on.music ? 0.17 : 0; musicBus.connect(master);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    pulse25 = makePulse(0.25); pulse12 = makePulse(0.125);
    if (mode && !timer) { nextT = ac.currentTime + 0.05; timer = setInterval(sched, 25); }
  }
  function makePulse(duty) {
    const n = 32, re = new Float32Array(n), im = new Float32Array(n);
    for (let k = 1; k < n; k++) im[k] = (2 / (k * Math.PI)) * Math.sin(k * Math.PI * duty);
    return ac.createPeriodicWave(re, im);
  }
  function setOn(kind, v) {
    on[kind] = v;
    if (!ac) return;
    const bus = kind === 'sfx' ? sfxBus : musicBus;
    bus.gain.setTargetAtTime(v ? (kind === 'sfx' ? 0.5 : 0.17) : 0, ac.currentTime, 0.05);
  }
  function throttle(key, ms) {
    const now = performance.now();
    if (last[key] && now - last[key] < ms) return true;
    last[key] = now; return false;
  }
  // core voice
  function tone(o) {
    if (!ac) return;
    const t0 = (o.at || ac.currentTime) + (o.delay || 0);
    const osc = ac.createOscillator();
    if (o.wave === 'p25') osc.setPeriodicWave(pulse25);
    else if (o.wave === 'p12') osc.setPeriodicWave(pulse12);
    else osc.type = o.wave || 'square';
    osc.frequency.setValueAtTime(o.f, t0);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.f2), t0 + (o.slide || o.dur));
    if (o.detune) osc.detune.value = o.detune;
    const g = ac.createGain();
    const a = o.attack || 0.002, v = o.vol || 0.1;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(v, t0 + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);
    osc.connect(g); g.connect(o.bus || sfxBus);
    osc.start(t0); osc.stop(t0 + o.dur + 0.02);
  }
  function noise(o) {
    if (!ac) return;
    const t0 = (o.at || ac.currentTime) + (o.delay || 0);
    const src = ac.createBufferSource(); src.buffer = noiseBuf;
    src.playbackRate.value = o.rate || 1;
    const f = ac.createBiquadFilter(); f.type = o.filter || 'lowpass';
    f.frequency.setValueAtTime(o.f || 2000, t0);
    if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t0 + o.dur);
    f.Q.value = o.q || 1;
    const g = ac.createGain(), v = o.vol || 0.1;
    g.gain.setValueAtTime(v, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + o.dur);
    src.connect(f); f.connect(g); g.connect(o.bus || sfxBus);
    src.start(t0, Math.random() * 0.5); src.stop(t0 + o.dur + 0.02);
  }

  const PENTA = [0, 3, 5, 7, 10];
  const comboNote = c => { const i = Math.min(c, 22); return 69 + PENTA[i % 5] + 12 * Math.floor(i / 5) - 12; };

  const S = {
    hit(crit) {
      if (!on.sfx || throttle('hit', 45)) return;
      const f = crit ? 520 : rand(150, 210);
      tone({ wave: 'square', f, f2: f * 0.5, dur: 0.05, vol: crit ? 0.07 : 0.045 });
      if (crit) noise({ f: 6000, filter: 'highpass', dur: 0.05, vol: 0.06 });
    },
    brk(combo, type) {
      if (!on.sfx || throttle('brk', 28)) return;
      const n = comboNote(combo);
      tone({ wave: 'p25', f: midi(n), f2: midi(n) * 1.5, slide: 0.05, dur: 0.11, vol: 0.06 });
      noise({ f: 3000, f2: 400, dur: 0.07, vol: 0.07 });
      if (type === 'g') { tone({ wave: 'square', f: midi(n + 12), dur: 0.12, vol: 0.04, delay: 0.04 }); tone({ wave: 'square', f: midi(n + 19), dur: 0.15, vol: 0.035, delay: 0.08 }); }
      if (type === 'd') { [0, 4, 7, 12, 16].forEach((s, k) => tone({ wave: 'p12', f: midi(n + 12 + s), dur: 0.12, vol: 0.045, delay: k * 0.035 })); }
    },
    coin(p = 0) {
      if (!on.sfx || throttle('coin', 38)) return;
      const b = 83 + (p % 3);
      tone({ wave: 'p25', f: midi(b), dur: 0.05, vol: 0.035 });
      tone({ wave: 'p25', f: midi(b + 5), dur: 0.12, vol: 0.035, delay: 0.045 });
    },
    land() {
      if (!on.sfx || throttle('land', 70)) return;
      tone({ wave: 'sine', f: 110, f2: 45, dur: 0.08, vol: 0.12 });
      noise({ f: 600, dur: 0.05, vol: 0.04 });
    },
    boom(big = 1) {
      if (!on.sfx || throttle('boom', 60)) return;
      noise({ f: 2400, f2: 80, dur: 0.35 * big, vol: 0.22 });
      tone({ wave: 'sine', f: 140, f2: 35, dur: 0.3 * big, vol: 0.3 });
      tone({ wave: 'square', f: 90, f2: 30, dur: 0.15, vol: 0.06 });
    },
    zap() {
      if (!on.sfx || throttle('zap', 60)) return;
      const t = ac.currentTime;
      for (let k = 0; k < 4; k++) tone({ wave: 'sawtooth', f: rand(700, 2200), f2: rand(300, 900), dur: 0.04, vol: 0.035, at: t + k * 0.02 });
    },
    pulse() {
      if (!on.sfx) return;
      tone({ wave: 'sine', f: 220, f2: 50, dur: 0.25, vol: 0.25 });
      noise({ f: 300, f2: 3000, filter: 'bandpass', q: 2, dur: 0.22, vol: 0.12 });
    },
    clock() {
      if (!on.sfx) return;
      [84, 88, 91, 96].forEach((m, k) => tone({ wave: 'p25', f: midi(m), dur: 0.08, vol: 0.05, delay: k * 0.04 }));
    },
    pew() {
      if (!on.sfx || throttle('pew', 50)) return;
      tone({ wave: 'square', f: 1400, f2: 300, dur: 0.06, vol: 0.025 });
    },
    whistle() {
      if (!on.sfx) return;
      tone({ wave: 'sine', f: 1800, f2: 300, dur: 0.6, vol: 0.05 });
    },
    milestone(n) {
      if (!on.sfx) return;
      const base = 72 + Math.min(12, COMBO_MILESTONES.indexOf(n) * 2);
      [0, 4, 7, 12].forEach((s, k) => tone({ wave: 'p25', f: midi(base + s), dur: 0.14, vol: 0.06, delay: k * 0.06 }));
    },
    coreSpawn() {
      if (!on.sfx) return;
      for (let k = 0; k < 4; k++) tone({ wave: 'square', f: k % 2 ? 440 : 660, dur: 0.16, vol: 0.06, delay: k * 0.17 });
      tone({ wave: 'sawtooth', f: 55, f2: 40, dur: 1.2, vol: 0.12, attack: 0.2 });
    },
    coreLand() { if (!on.sfx) return; S.boom(1.6); },
    coreHit() {
      if (!on.sfx || throttle('coreHit', 70)) return;
      tone({ wave: 'sine', f: 120, f2: 60, dur: 0.1, vol: 0.2 });
      tone({ wave: 'square', f: rand(300, 360), f2: 150, dur: 0.05, vol: 0.04 });
    },
    coreChunk() {
      if (!on.sfx) return;
      S.boom(1.3);
      [0, 7, 12].forEach((s, k) => tone({ wave: 'p25', f: midi(64 + s), dur: 0.15, vol: 0.06, delay: 0.05 + k * 0.05 }));
    },
    coreKill() {
      if (!on.sfx) return;
      noise({ f: 4000, f2: 60, dur: 1.4, vol: 0.3 });
      tone({ wave: 'sine', f: 160, f2: 25, dur: 1.2, vol: 0.4 });
      [0, 4, 7, 12, 16, 19, 24].forEach((s, k) => tone({ wave: 'p25', f: midi(69 + s), dur: 0.2, vol: 0.07, delay: 0.3 + k * 0.07 }));
    },
    buy(level) {
      if (!on.sfx) return;
      const b = 72 + Math.min(level, 14);
      [0, 4, 7, 12].forEach((s, k) => tone({ wave: 'p25', f: midi(b + s), dur: 0.1, vol: 0.06, delay: k * 0.045 }));
      noise({ f: 8000, filter: 'highpass', dur: 0.15, vol: 0.03, delay: 0.12 });
    },
    maxed() {
      if (!on.sfx) return;
      [0, 4, 7, 11, 14, 19].forEach((s, k) => tone({ wave: 'p12', f: midi(79 + s), dur: 0.16, vol: 0.06, delay: k * 0.05 }));
    },
    deny() { if (!on.sfx) return; tone({ wave: 'square', f: 110, f2: 90, dur: 0.14, vol: 0.06 }); },
    click() { if (!on.sfx || throttle('click', 30)) return; tone({ wave: 'p25', f: 1200, dur: 0.025, vol: 0.04 }); },
    hover() { if (!on.sfx || throttle('hover', 40)) return; tone({ wave: 'p12', f: 1800, dur: 0.02, vol: 0.02 }); },
    tickWarn(n) { if (!on.sfx) return; tone({ wave: 'square', f: n <= 1 ? 1320 : 880, dur: 0.08, vol: 0.06 }); },
    timeUp() {
      if (!on.sfx) return;
      [76, 72, 67, 60].forEach((m, k) => tone({ wave: 'square', f: midi(m), dur: 0.14, vol: 0.06, delay: k * 0.09 }));
    },
    count(p) { if (!on.sfx || throttle('count', 40)) return; tone({ wave: 'p25', f: midi(84 + (p % 12)), dur: 0.03, vol: 0.03 }); },
    reveal() { if (!on.sfx) return; [91, 96].forEach((m, k) => tone({ wave: 'p12', f: midi(m), dur: 0.08, vol: 0.035, delay: k * 0.06 })); },
    go() { if (!on.sfx) return; [60, 64, 67, 72].forEach((m, k) => tone({ wave: 'p25', f: midi(m), dur: 0.09, vol: 0.06, delay: k * 0.05 })); },
    layer() {
      if (!on.sfx) return;
      const seq = [60, 64, 67, 72, 67, 72, 76, 79, 84];
      seq.forEach((m, k) => tone({ wave: 'p25', f: midi(m), dur: 0.16, vol: 0.06, delay: k * 0.08 }));
      seq.forEach((m, k) => tone({ wave: 'triangle', f: midi(m - 12), dur: 0.16, vol: 0.1, delay: k * 0.08 }));
    },
  };

  // ---------------- MUSIC ----------------
  const BPM = 124, STEP = 60 / BPM / 4;
  const CHORDS = [[45, 0], [41, 1], [48, 1], [43, 1]]; // root midi, major?
  const MEL = [
    [76, 0, 81, 0, 79, 76, 74, 72], [69, 0, 72, 0, 74, 0, 72, 69], [67, 0, 72, 0, 76, 0, 79, 76], [74, 0, 71, 0, 74, 79, 0, 0],
    [81, 0, 79, 76, 74, 0, 76, 0], [77, 0, 76, 72, 69, 0, 72, 0], [72, 74, 76, 0, 79, 0, 84, 0], [83, 0, 79, 0, 74, 0, 71, 0],
  ];
  let mode = null, step = 0, nextT = 0, timer = null, intensity = 0;
  function setMusic(m) {
    if (m === mode) return;
    mode = m;
    if (!ac) return;
    if (!timer) { nextT = ac.currentTime + 0.05; timer = setInterval(sched, 25); }
  }
  function setIntensity(v) { intensity = v; }
  function sched() {
    if (!ac || !mode) return;
    while (nextT < ac.currentTime + 0.12) { playStep(step, nextT); step++; nextT += STEP; }
  }
  function playStep(s, t) {
    if (!on.music) return;
    const bar = Math.floor(s / 16) % 8, st = s % 16;
    const [root, maj] = CHORDS[bar % 4];
    const third = maj ? 4 : 3;
    const run = mode === 'run';
    const bus = musicBus;
    // bass
    if (st % 2 === 0) {
      const pat = [0, 0, 12, 0, 0, 12, 0, 7];
      const n = root + pat[(st / 2) | 0];
      if (run || st % 4 === 0) tone({ wave: 'triangle', f: midi(n), dur: STEP * (run ? 1.8 : 3.6), vol: run ? 0.5 : 0.35, bus, at: t });
    }
    // arp
    const arp = [0, third, 7, 12, 7, third, 0, 12];
    if (run || st % 2 === 0) {
      const n = root + 24 + arp[(st % 8)];
      tone({ wave: 'p12', f: midi(n), dur: STEP * 0.9, vol: run ? 0.09 : 0.07, bus, at: t });
    }
    if (run) {
      // drums
      if (st === 0 || st === 8 || (st === 10 && bar % 2)) tone({ wave: 'sine', f: 150, f2: 40, slide: 0.1, dur: 0.14, vol: 0.55, bus, at: t });
      if (st === 4 || st === 12) noise({ f: 1800, filter: 'bandpass', q: 0.8, dur: 0.12, vol: 0.32, bus, at: t });
      if (st % 2 === 0) noise({ f: 7000, filter: 'highpass', dur: 0.03, vol: st % 4 === 2 ? 0.14 : 0.07, bus, at: t });
      // melody on 8ths
      if (st % 2 === 0 && intensity > 0) {
        const n = MEL[bar][(st / 2) | 0];
        if (n) tone({ wave: 'p25', f: midi(n), dur: STEP * 1.7, vol: 0.1, bus, at: t });
      }
    }
  }

  // every sound is a no-op until the AudioContext exists (needs a user gesture)
  for (const k in S) { const fn = S[k]; S[k] = function () { if (!ac) return; try { fn.apply(S, arguments); } catch (e) { /* never let audio break the game */ } }; }
  return Object.assign(S, { init, setOn, setMusic, setIntensity, get ready() { return !!ac; }, on });
})();
