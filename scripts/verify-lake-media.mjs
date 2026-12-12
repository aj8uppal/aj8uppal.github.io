// Verify decoded pictures as well as container timing. A 60 fps tag alone
// can hide a 20 fps recording padded with three copies of each frame.
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { lakeClips } from '../src/data/lake-clips.ts';
import { worlds } from '../src/orbit/worlds.ts';
import sharp from 'sharp';
for (const [key, { clip }] of Object.entries(lakeClips)) {
  const path = '/media/previews/' + clip + '.mp4';
  const count = await check('public' + path, clip, 1920);
  if (worlds.some(({ video }) => video === path)) {
    const phone = await check('public/media/previews/960/' + clip + '.mp4', clip, 960);
    assert.equal(phone, count, key + ' phone duration differs from the master');
  }
}
async function check(file, clip, width) {
  const ff = (...args) =>
    execFileSync(process.env.FFMPEG || 'ffmpeg', ['-v', 'error', '-i', file, ...args], {
      maxBuffer: 10 * 1024 * 1024,
    });
  const { streams } = JSON.parse(
    execFileSync(process.env.FFPROBE || 'ffprobe', [
      '-v',
      'error',
      '-of',
      'json',
      '-show_streams',
      file,
    ]),
  );
  const [v] = streams;
  assert.equal(streams.length, 1, file);
  assert.equal(v.codec_name, 'h264', file);
  assert.equal(v.width, width, file);
  assert.equal(v.height, (width * 9) / 16, file);
  assert.equal(v.avg_frame_rate, '60/1', file);
  assert.equal(v.r_frame_rate, '60/1', file);
  const hashes = ff('-fps_mode', 'passthrough', '-f', 'framemd5', '-')
    .toString()
    .trim()
    .split('\n')
    .filter((s) => !s.startsWith('#'))
    .map((s) => s.split(',').at(-1));
  assert.equal(hashes.length, Number(v.nb_frames), file);
  const changes = hashes.filter((hash, i) => hash !== hashes[i - 1]).length;
  assert(changes >= hashes.length * 0.96, file + ' has too many repeated frames');
  const first = ff('-frames:v', '1', '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-');
  const poster = await sharp('src/assets/preview-' + clip + '.webp')
    .resize(width)
    .removeAlpha()
    .raw()
    .toBuffer();
  assert.equal(first.length, poster.length);
  let error = 0;
  for (let i = 0; i < first.length; i++) error += Math.abs(first[i] - poster[i]);
  assert(error / first.length < 7, file + ' has a mismatched poster');
  console.log(
    clip,
    v.width + '×' + v.height,
    v.avg_frame_rate,
    changes + '/' + hashes.length,
    'changing frames, poster MAE',
    (error / first.length).toFixed(2),
  );
  return hashes.length;
}
