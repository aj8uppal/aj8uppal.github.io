// Headless balance simulator — plays the REAL game logic (util/data/sim) with a bot.
// Usage: node tools/balance.js [minutes=240] [botSpeed=7] [--log]
// Prints the play time at which each depth was first reached. Use it after changing
// costs / multipliers in src/data.js to make sure progression still feels right.
// Targets used for the shipped tuning (perfect bot; humans ~1.3-1.5x slower):
//   depth 2 ~2-3 min, depth 5 ~20 min, depth 10 ~45-60 min, depth 15 ~2.5-3.5 h.
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = path.join(__dirname, '..', 'src');
const ctx = { console, Math, Set, Map, Object, Array, JSON };
vm.createContext(ctx);
vm.runInContext(['util.js', 'data.js', 'sim.js'].map(f => fs.readFileSync(path.join(src, f), 'utf8')).join('\n;\n') +
  '\n;this.A={newRun,updateRun,botStep,computeStats,newSave,NODES,nodeCost,nodeVisible,nodeLocked,lv,fmt};', ctx);
const A = ctx.A;

const MAX_MIN = +(process.argv[2] || 240), BOT_SPEED = +(process.argv[3] || 7), LOG = process.argv.includes('--log');
const MENU_SECONDS = 9; // time spent in the tree between runs
const save = A.newSave();
let clock = 0, runs = 0;
const reached = {};

function buyCheapestFirst() {
  for (;;) {
    const avail = A.NODES.filter(n => n.max && !n.star && A.nodeVisible(save, n) && !A.nodeLocked(save, n) && A.lv(save, n.id) < n.max);
    if (!avail.length) return;
    avail.sort((a, b) => A.nodeCost(a, A.lv(save, a.id)) - A.nodeCost(b, A.lv(save, b.id)));
    const n = avail[0], c = A.nodeCost(n, A.lv(save, n.id));
    if (c > save.coins) return;
    save.coins -= c; save.levels[n.id] = A.lv(save, n.id) + 1;
  }
}

while (clock < MAX_MIN * 60) {
  const run = A.newRun(save), bot = {};
  let guard = 0;
  while (run.state !== 'over' && guard++ < 60 * 600) { A.botStep(run, bot, 1 / 60, BOT_SPEED); A.updateRun(run, 1 / 60); run.events.length = 0; }
  runs++;
  clock += run.t + MENU_SECONDS;
  save.coins += run.coins;
  if (run.cleared) {
    save.depth++;
    save.stats.bestDepth = Math.max(save.stats.bestDepth, save.depth);
    reached[save.depth] = (clock / 60).toFixed(1) + 'm (run ' + runs + ')';
  }
  if (LOG) console.log(`${(clock / 60).toFixed(1).padStart(6)}m run ${String(runs).padStart(4)} depth ${run.L} cubes ${String(run.cubes).padStart(4)} core ${run.prog}/${run.goal} +${A.fmt(run.coins)} ${run.cleared ? 'CLEARED' : ''}`);
  buyCheapestFirst();
}
console.log('Depth reached at:');
for (const d in reached) console.log('  depth ' + String(d).padStart(2) + '  ' + reached[d]);
