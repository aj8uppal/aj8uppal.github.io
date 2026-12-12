// Render a staged encounter with the actual procedural map, models,
// animation, paths, lighting and bloom from the local Three.js client.
// No game server or account. The untracked catalogs supply no source here,
// so the shot supplies its own costume colors and choreography.
import { homedir } from 'node:os';
import path from 'node:path';
import { build } from 'esbuild';

export async function captureEmberwilds(page) {
  const source = process.env.EMBERWILDS_SRC || path.join(homedir(), 'rotmg-3d');
  const bundle = await build({
    stdin: {
      contents: `
    import { Color } from 'three';
    import { Renderer } from './client/render/renderer';
    import { Terrain } from './client/render/terrain';
    import { playerModel, enemyModel, animateModel } from './client/render/models';
    import { BulletRenderer } from './client/render/bullets';
    import { generateMap } from './shared/mapgen';
    import { MapKind } from './shared/constants';
    import { projPos, Shape } from './shared/projectile';
    (${encounter.toString()})({Color,Renderer,Terrain,playerModel,enemyModel,animateModel,BulletRenderer,generateMap,MapKind,projPos,Shape});
  `,
      resolveDir: path.join(source, 'src'),
    },
    nodePaths: [path.resolve('node_modules')],
    bundle: true,
    write: false,
    plugins: [
      {
        name: 'wardrobe',
        setup(b) {
          b.onResolve({ filter: /shared[/]data[/](classes|items)$/ }, (args) => ({
            path: args.path,
            namespace: 'wardrobe',
          }));
          b.onLoad({ filter: /.*/, namespace: 'wardrobe' }, () => ({
            contents: `
      export const CLASSES=[
        {key:'arcanist',color:0x673bac,accent:0xfeb7ff,weaponType:0},
        {key:'ranger',color:0x228d83,accent:0x87ffe4,weaponType:1},
        {key:'lightbinder',color:0xde6741,accent:0xffc865,weaponType:3}
      ];
      export const TIER_COLORS=[0xffde90], RARITY_COLORS=[], item=()=>undefined;`,
          }));
        },
      },
    ],
  });
  await page.goto('data:text/html,<body style="margin:0;height:100vh">');
  await page.addScriptTag({ content: bundle.outputFiles[0].text });
  return { selector: 'canvas', count: 420, step: (t) => window.sceneAt(t) };
}

function encounter({
  Color,
  Renderer,
  Terrain,
  playerModel,
  enemyModel,
  animateModel,
  BulletRenderer,
  generateMap,
  MapKind,
  projPos,
  Shape,
}) {
  const r = new Renderer(document.body, 'high');
  const ground = new Terrain(r.sunDir, r.sun.color);
  const map = generateMap(MapKind.REALM, 1983);
  ground.setMap(map);
  const x = 256,
    z = 256;
  ground.update(x, z, 1000);
  r.scene.add(ground.group);
  const tyrant = enemyModel({
    model: { kind: 'tyrant', scale: 1.28, color: 0x724291, color2: 0xffb655 },
  });
  const heroes = [0, 1, 2].map((i) => playerModel(i, 0, 0));
  r.scene.add(tyrant.root, ...heroes.map((h) => h.root));
  const sparks = new BulletRenderer();
  r.scene.add(sparks.mesh);
  const { cos, PI } = Math;
  const colors = [0xff9b3e, 0xb678ff, 0x4defff, 0xff5753].map((v) => new Color(v));
  const h = (a, b) => ground.groundHeight(a, b);
  tyrant.root.position.set(x, h(x, z), z);
  r.target.set(x, 1, z + 1.2);
  r.distance = 17;
  r.pitch = 0.86;
  r.setEnvironment(MapKind.REALM, 0.535, 1);
  // The scene is staged. Give each hero an independent route with stops
  // between changes of direction. The camera trails the nearest hero.
  const paths = [
    [
      [0, 0.9, 5],
      [0.65, 0.9, 5],
      [1.35, -1.9, 4.7],
      [1.8, -1.9, 4.7],
      [2.45, -3.8, 3.2],
      [3.24, -4.5, 1.3],
      [3.43, -4.5, 1.3],
      [4.3, -3.6, 3.9],
      [5.5, 0.5, 4.8],
      [6, 0.5, 4.8],
      [7, 2.9, 3.1],
    ],
    [
      [0, -4.9, -2.1],
      [0.85, -3, -4.2],
      [1.36, -3, -4.2],
      [2.2, -1, -5.1],
      [3.55, 2.8, -4.2],
      [4.2, 2.8, -4.2],
      [5.2, 0, -3.6],
      [6.6, -4.3, -1.5],
      [7, -4.3, -1.5],
    ],
    [
      [0, 4.8, -2],
      [0.55, 5.4, -1.5],
      [1.36, 4.6, 1.3],
      [2, 4.6, 1.3],
      [3.35, 3.3, 3.9],
      [4.25, 5.1, 2.4],
      [5.5, 4.6, -1.3],
      [5.81, 4.6, -1.3],
      [7, 3.5, -4.2],
    ],
  ];
  window.sceneAt = (time) => {
    const t = (time * PI * 2) / 7;
    animateModel(tyrant, time, 1 / 60, false);
    tyrant.root.rotation.y = -PI / 2 + 0.5 * cos(t);
    for (const [j, hero] of heroes.entries()) {
      const path = paths[j];
      const k = path.findIndex(([stamp]) => stamp > time);
      const [start, sx, sz] = path[k - 1],
        [finish, ex, ez] = path[k];
      const f = (time - start) / (finish - start);
      const u = f * (0.65 + 0.35 * f * (3 - 2 * f));
      const dx = sx + u * (ex - sx),
        dz = sz + u * (ez - sz);
      const px = x + dx,
        pz = z + dz;
      hero.root.position.set(px, h(px, pz), pz);
      hero.root.rotation.y = Math.atan2(dx, dz) + PI;
      animateModel(hero, time, 1 / 60, ex !== sx || ez !== sz);
      if (!j) {
        r.target.x += (x + dx * 0.48 - r.target.x) * 0.12;
        r.target.z += (z + dz * 0.42 - r.target.z) * 0.12;
      }
    }
    r.updateCamera(1 / 60);
    sparks.begin();
    const v = { x: 0, y: 0 };
    for (let i = 0; i < 12; i++) {
      const u = (time / 3.5 + i / 12) % 1;
      const wave = { speed: 4.1, turn: i % 2 === 0 ? 0.38 : -0.34 };
      const shape = [Shape.CRESCENT, Shape.STAR, Shape.RING, Shape.SHARD][i % 4];
      for (let k = 0; k < 18; k++) {
        const a = (2 * PI * k) / 18 + i * 0.17453;
        projPos(wave, x, z, a, 0, u * 3.5, v);
        sparks.push(
          v.x,
          h(v.x, v.y) + 0.63,
          v.y,
          a + u * wave.turn * 3.5,
          0.34 * Math.min(1, u * 16, (1 - u) * 12),
          shape,
          colors[i % 4],
          1.2,
        );
      }
    }
    sparks.end();
    r.render(1 / 60);
  };
}
