import type { Hour } from './landscape';

// Notes are semitone steps above D3. Each arrangement has its own meter,
// register and rests. Wind and the wash on shore continue between phrases.
const scores = {
  dawn: { beat: 1.4, notes: [0, 7, 14, 16, 19, 12, null, 9, 4, 7, 12, 19, 21, 16, 14, null] },
  day: { beat: 1.08, notes: [7, 16, 21, null, 24, 19, 14, 9, 12, 16, 19, 7, 14, null, 9, 4] },
  dusk: { beat: 1.5, notes: [0, 7, 12, 16, 19, 28, 23, 16, 7, 14, 12, 19, 5, 12, 16, 9] },
  night: {
    beat: 1.95,
    notes: [0, 12, 15, null, 22, 19, 14, null, 5, 12, 10, null, 17, 15, 7, null],
  },
};

function orchestra(audio: AudioContext, phase: Hour) {
  const bus = audio.createGain();
  bus.gain.value = 0;
  bus.gain.linearRampToValueAtTime(0.44, audio.currentTime + 1.2);
  bus.connect(audio.destination);

  // Stereo wind, water and short, irregular campfire pops. Wrap every
  // envelope within the buffer so a wave can straddle the loop point.
  const rate = audio.sampleRate;
  const bed = audio.createBuffer(2, rate * 18, rate);
  for (let side = 0; side < 2; side++) {
    const out = bed.getChannelData(side);
    let wind = 0,
      wash = 0;
    for (let i = 0; i < out.length; i++) {
      const t = i / rate,
        a = (t * Math.PI) / 9;
      wind = 0.991 * wind + 0.009 * (Math.random() - 0.5);
      wash = 0.86 * wash + 0.14 * (Math.random() - 0.5);
      const swell = ((1 + Math.sin(a * 5 + 0.45 * side + 0.6 * Math.sin(a * 2))) / 2) ** 4;
      out[i] = wind * (0.52 + 0.27 * Math.sin(a * 2 + side)) + 0.092 * wash * swell;
    }
    for (let pop = 0; pop < 102; pop++) {
      const start = Math.floor(Math.random() * out.length);
      const volume = 0.025 + 0.145 * Math.random() ** 4;
      const length = Math.round(rate * (0.008 + Math.random() * 0.042));
      for (let j = 0; j < length; j++) {
        const k = (j + start) % out.length;
        out[k] = out[k]! + volume * (Math.random() - 0.5) * Math.exp((-6 * j) / length);
      }
    }
  }
  const source = audio.createBufferSource();
  source.buffer = bed;
  source.loop = true;
  source.connect(bus);
  source.start();
  function tone(note: number, at: number, duration: number, volume: number) {
    // Two partials give the note a soft struck-glass attack.
    for (const multiple of [1, 2.003]) {
      const osc = audio.createOscillator();
      osc.frequency.value = 146.83 * 2 ** (note / 12) * multiple;
      const env = audio.createGain();
      env.gain.setValueAtTime(0, at);
      env.gain.linearRampToValueAtTime(multiple === 1 ? volume : volume * 0.18, at + 0.12);
      env.gain.exponentialRampToValueAtTime(0.0001, at + duration);
      osc.connect(env).connect(bus);
      osc.start(at);
      osc.stop(at + duration);
    }
  }
  let index = 0,
    next = audio.currentTime + 0.05;
  function schedule() {
    const { beat, notes } = scores[phase];
    next = Math.max(next, audio.currentTime);
    while (next < audio.currentTime + 0.45) {
      const note = notes[index++ % notes.length];
      if (typeof note === 'number') tone(note, next, beat * 3.8, 0.12);
      next += beat;
    }
  }
  schedule();
  const timer = window.setInterval(schedule, 250);
  return {
    setPhase(value: Hour) {
      phase = value;
      index = 0;
      next = audio.currentTime + 0.36;
    },
    chime() {
      const at = audio.currentTime;
      tone(24, at, 0.95, 0.06);
      tone(31, at + 0.26, 1.4, 0.044);
      tone(38, at + 0.49, 1.9, 0.03);
    },
    stop() {
      clearInterval(timer);
      source.stop();
    },
  };
}

export function soundscape(button: HTMLButtonElement) {
  let phase: Hour = 'dusk',
    context: AudioContext | undefined,
    music: ReturnType<typeof orchestra> | undefined;
  function off() {
    music?.stop();
    music = undefined;
    void context?.close();
    context = undefined;
    button.setAttribute('aria-pressed', 'false');
    button.lastChild!.textContent = 'Sound off';
  }
  if (!window.AudioContext) button.hidden = true;
  button.onclick = async () => {
    if (context) {
      off();
      return;
    }
    try {
      const audio = new AudioContext();
      context = audio;
      await audio.resume();
      if (context !== audio) return;
      music = orchestra(audio, phase);
      button.setAttribute('aria-pressed', 'true');
      button.lastChild!.textContent = 'Sound on';
    } catch {
      off();
      button.lastChild!.textContent = 'Audio unavailable';
    }
  };
  window.addEventListener('pagehide', off);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) void context?.suspend();
    else void context?.resume();
  });
  return {
    setPhase(value: Hour) {
      phase = value;
      music?.setPhase(value);
    },
    chime() {
      music?.chime();
    },
  };
}
