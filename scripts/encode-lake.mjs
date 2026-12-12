// Keep the first decoded frame and its movie together. Use one picture per
// output frame, including for the variable-rate Vaelen source.
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { readdirSync } from 'node:fs';
import sharp from 'sharp';
import { lakeClips } from '../src/data/lake-clips.ts';
import { worlds } from '../src/orbit/worlds.ts';
const raw = process.env.PORTFOLIO_MOTION_RAW ?? path.resolve('../data/portfolio-videos/plays');
const ff = (...args) =>
  execFileSync(process.env.FFMPEG ?? 'ffmpeg', [
    '-hide_banner',
    '-loglevel',
    'error',
    '-y',
    ...args,
  ]);
const mobileOnly = process.argv.includes('--orbit-only');
const keys = process.argv.slice(2).filter((key) => key !== '--orbit-only');
// Orbit uses the same opening frame on phones but a smaller stream in flight.
function orbitPhone(key) {
  if (!worlds.some(({ video }) => video === '/media/previews/' + key + '.mp4')) return;
  ff(
    '-i',
    'public/media/previews/' + key + '.mp4',
    '-vf',
    'scale=960:540:flags=lanczos',
    '-an',
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '25',
    '-maxrate',
    '1300k',
    '-bufsize',
    '2600k',
    '-g',
    '120',
    '-movflags',
    '+faststart',
    'public/media/previews/960/' + key + '.mp4',
  );
}
for (const key of keys.length ? keys : Object.values(lakeClips).map(({ clip }) => clip)) {
  if (mobileOnly) {
    orbitPhone(key);
    continue;
  }
  const dir = path.join(raw, key);
  const frames = readdirSync(dir)
    .filter((f) => /^\d{4}\.(jpg|png)$/.test(f))
    .sort();
  const n = frames.length;
  if (n < 180 || frames.some((file, i) => parseInt(file) !== i)) throw Error('Incomplete ' + key);
  const loop = key === 'murmuration';
  const fade = 24;
  const mp4 = 'public/media/previews/' + key + '.mp4';
  const filter = loop
    ? `[0:v]split[head][tail];[tail]trim=start_frame=${fade},setpts=PTS-STARTPTS[a];[head]trim=end_frame=${fade},setpts=PTS-STARTPTS[b];[a][b]xfade=transition=fade:duration=${fade / 60}:offset=${(n - 2 * fade) / 60},`
    : '[0:v]';
  ff(
    '-framerate',
    '60',
    '-i',
    path.join(dir, '%04d' + path.extname(frames[0])),
    '-filter_complex',
    filter +
      'scale=w=1920:h=1080:flags=neighbor:in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p[out]',
    '-map',
    '[out]',
    '-an',
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    key === 'murmuration' ? '20' : '17',
    '-g',
    '120',
    '-maxrate',
    '12M',
    '-bufsize',
    '16M',
    '-movflags',
    '+faststart',
    '-color_primaries',
    'bt709',
    '-color_trc',
    'bt709',
    '-colorspace',
    'bt709',
    mp4,
  );
  const still = path.join(dir, 'poster.png');
  ff('-i', mp4, '-frames:v', '1', still);
  await sharp(still)
    .webp({ quality: 94 })
    .toFile('src/assets/preview-' + key + '.webp');
  orbitPhone(key);
  console.log(key, n, mp4);
}
