// Run the two server-backed games for a local portfolio review. Prepare named
// builds in ignored working directories, leaving the original checkouts intact.
import { spawn, execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, cpSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { createHash } from 'node:crypto';

const home = homedir();
const children = [];
function prepare(name, source, files, changes) {
  const cwd = resolve('node_modules/.cache/portfolio-games', name);
  mkdirSync(cwd, { recursive: true });
  for (const f of [
    'package.json',
    'package-lock.json',
    'src',
    'vite.config.ts',
    'tsconfig.json',
    ...files,
  ])
    cpSync(join(source, f), join(cwd, f), { recursive: true });
  for (const [file, from] of changes) {
    const path = join(cwd, file);
    writeFileSync(path, readFileSync(path, 'utf8').replaceAll(from, name));
  }
  const lock = createHash('sha256')
    .update(readFileSync(join(cwd, 'package-lock.json')))
    .digest('hex');
  const stamp = join(cwd, 'node_modules', '.portfolio-lock');
  if (!existsSync(stamp) || readFileSync(stamp, 'utf8') !== lock) {
    execFileSync('npm', ['ci', '--prefer-offline', '--no-audit', '--no-fund'], {
      cwd,
      stdio: 'inherit',
    });
    writeFileSync(stamp, lock);
  }
  execFileSync('npm', ['run', 'build'], { cwd, stdio: 'inherit' });
  return cwd;
}
const emberSource = process.env.EMBERWILDS_SRC || join(home, 'rotmg-3d');
const ember =
  ['classes', 'enemies', 'items', 'projectiles'].every((key) =>
    existsSync(join(emberSource, 'src/shared/data', key + '.ts')),
  ) &&
  prepare(
    'Emberwilds',
    emberSource,
    ['scripts'],
    [
      ['src/client/index.html', 'Shatterlight'],
      ['src/shared/constants.ts', 'Shatterlight'],
    ],
  );
const wickSource =
  process.env.WICKWARD_SRC ||
  ['8-bit-mmo', '8bit-mmo', 'kagari-lantern-oath/8bit-mmo']
    .map((dir) => join(home, dir))
    .find((dir) => existsSync(join(dir, 'package.json')));
const wick =
  wickSource &&
  prepare(
    'Wickward',
    wickSource,
    ['index.html', 'public', 'content'],
    [['index.html', 'The Lantern Roads']],
  );
function start(cwd, args, env) {
  const child = spawn(process.execPath, args, {
    cwd,
    stdio: 'inherit',
    env: {
      ...process.env,
      HOST: '127.0.0.1',
      NODE_ENV: 'production',
      DATABASE_URL: '',
      DEV_AUTH: '0',
      ...env,
    },
  });
  children.push(child);
  child.on('exit', (code) => {
    if (code) process.exitCode = code;
    stop();
  });
}
function stop() {
  for (const child of children) if (!child.killed) child.kill('SIGTERM');
}
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
if (ember)
  start(ember, ['dist/server/index.js'], {
    PORT: '4351',
    ALLOWED_ORIGINS: 'http://127.0.0.1:4351',
  });
if (wick) {
  // The loopback-only game uses its built-in local character flow.
  start(wick, ['--import', 'tsx', 'src/server/main.ts'], { PORT: '4352', DEV_AUTH: '1' });
  start(
    wick,
    [
      'node_modules/vite/bin/vite.js',
      'preview',
      '--port',
      '4353',
      '--strictPort',
      '--host',
      '127.0.0.1',
    ],
    { LR_SERVER: 'http://127.0.0.1:4352' },
  );
}

start(
  process.cwd(),
  ['node_modules/astro/astro.js', 'dev', '--host', '127.0.0.1', '--port', '4340'],
  {
    NODE_ENV: 'development',
    PUBLIC_LOCAL_WICKWARD: wick ? 'http://127.0.0.1:4353/?name=Traveler&autostart=1' : '',
    PUBLIC_LOCAL_EMBERWILDS: ember ? 'http://127.0.0.1:4351/' : '',
  },
);
