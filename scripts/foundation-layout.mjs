// Read-only planner: packs top-level containers (with members) of a board into rows.
// Usage: node scripts/foundation-layout.mjs <board-dir> <out.csv> [maxRowWidth=22000] [gap=400]
// Output columns match foundation-relayout.mjs: id,srcY,realX,realY,newX,newY (srcY is unused).
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, basename } from 'node:path';
const [, , board, out, maxW = '22000', gapArg = '400'] = process.argv;
const MAX = +maxW, GAP = +gapArg, TOP = 500;
const dir = join(board, 'db', 'elements');
const els = readdirSync(dir).filter(n => n.endsWith('.json')).map(n => ({ id: basename(n, '.json'), ...JSON.parse(readFileSync(join(dir, n), 'utf8')) }));
const pos = els.filter(e => typeof e.x === 'number' && typeof e.y === 'number' && e.type !== 'arrow');
const fixed = pos.filter(e => e.y < TOP - 100 && e.x < 1500);
const movable = pos.filter(e => !fixed.includes(e));
const boxes = movable.filter(e => e.type === 'container' && e.w && e.h);
const inside = (e, c) => e.id !== c.id && e.x >= c.x && e.y >= c.y && e.x <= c.x + c.w && e.y <= c.y + c.h;
const top = boxes.filter(c => !boxes.some(o => o.id !== c.id && inside(c, o) && o.w * o.h > c.w * c.h));
const groups = top.map(c => ({ anchor: c, members: [] }));
const loose = [];
for (const e of movable) {
  if (top.includes(e)) continue;
  const g = groups.filter(g => inside(e, g.anchor)).sort((a, b) => a.anchor.w * a.anchor.h - b.anchor.w * b.anchor.h)[0];
  g ? g.members.push(e) : loose.push(e);
}
for (const g of groups) {
  let x2 = g.anchor.x + g.anchor.w, y2 = g.anchor.y + g.anchor.h;
  for (const m of g.members) { x2 = Math.max(x2, m.x + (m.w || 0)); y2 = Math.max(y2, m.y + (m.h || 0)); }
  g.w = x2 - g.anchor.x; g.h = y2 - g.anchor.y;
}
for (const e of loose) groups.push({ anchor: e, members: [], w: e.w || 600, h: e.h || 200, loose: true });
groups.sort((a, b) => a.anchor.y - b.anchor.y || a.anchor.x - b.anchor.x);
let cx = 60, cy = TOP, rowH = 0; const rows = ['id,srcY,realX,realY,newX,newY'];
for (const g of groups) {
  if (cx > 60 && cx + g.w > MAX) { cx = 60; cy += rowH + GAP; rowH = 0; }
  const dx = cx - g.anchor.x, dy = cy - g.anchor.y;
  for (const e of [g.anchor, ...g.members]) rows.push([e.id, 0, e.x, e.y, e.x + dx, e.y + dy].join(','));
  cx += g.w + GAP; rowH = Math.max(rowH, g.h);
}
writeFileSync(out, rows.join('\n') + '\n');
console.log(JSON.stringify({ board: basename(board), groups: groups.length, loose: loose.length, fixed: fixed.length, moved: rows.length - 1, totalW: MAX, totalH: cy + rowH }));
