import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { homedir as hd } from 'node:os';
import { join } from 'node:path';
const [,, mapFile, url, direction] = process.argv; // direction: apply | revert
const cli = join(hd(), '.codex', 'plugins', 'cache', 'open-artifact', 'open-artifact', '0.17.0', 'skills', 'open-artifact', 'scripts', 'open-artifact.mjs');
const repo = process.cwd();
const call = (kind, args) => { const r = JSON.parse(execFileSync(process.execPath, [cli, kind, JSON.stringify(args)], { cwd: repo, encoding: 'utf8', maxBuffer: 32 << 20 })); if (r.error) throw new Error(JSON.stringify(r.error)); return r; };
const rows = readFileSync(mapFile, 'utf8').trim().split(/\r?\n/).slice(1).map(l => l.replace(/"/g, '').split(','));
let moved = 0, skipped = [];
for (const [id, , realX, realY, newX, newY] of rows) {
  const from = direction === 'revert' ? { x: +newX, y: +newY } : { x: +realX, y: +realY };
  const to = direction === 'revert' ? { x: +realX, y: +realY } : { x: +newX, y: +newY };
  const cur = call('data', { action: 'get', url, path: `elements/${id}` });
  if (!cur.exists || cur.data.x !== from.x || cur.data.y !== from.y) { skipped.push(id); continue; }
  call('data', { action: 'update', url, path: `elements/${id}`, if_match: cur.sha256, data: to });
  moved++;
}
console.log(JSON.stringify({ moved, skipped }));

