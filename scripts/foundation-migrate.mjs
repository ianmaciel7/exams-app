import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { closeSync, existsSync, openSync, readFileSync, readSync, readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve, relative, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = resolve(fileURLToPath(new URL('..', import.meta.url)));
const root = join(repo, 'artifacts', '1-research');
const backup = join(repo, '.foundation-backups');
const source = 'open-artifact://artifact/art_0mx7t708o0bf8ebfe2a515cbc';
const destinations = {
  qconcursos: 'open-artifact://artifact/art_0mx99c8jv2e8f91d885f09bb4',
  learning: 'open-artifact://artifact/art_0mx99c8jv2e8f91d885f09bb4',
  knowledge: 'open-artifact://artifact/art_0mx99wkuu88b60991bc68df6f',
  ai: 'open-artifact://artifact/art_0mx9a0ue404a10028952a6ec8',
  shell: 'open-artifact://artifact/art_0mx9a84a8f4c4b2e3e2ced1fb',
  components: 'open-artifact://artifact/art_0mx9a866nf96f1974001ce623',
  motion: 'open-artifact://artifact/art_0mx9a88fl3191400d563ef146',
  science: 'open-artifact://artifact/art_0mx9a8aggfacb51d6b405d6f9',
  synthesis: 'open-artifact://artifact/art_0mx9a8wfkc023a8c9d7cd9d9b',
  brand: 'open-artifact://artifact/art_0mx9ad3uvcf3ba4b6e39b4a1c',
  kits: 'open-artifact://artifact/art_0mx9ad5i7e26a7b045cc601c7',
  history: 'open-artifact://artifact/art_0mx9ad7a6ee477fa4ffe333ab',
};
const target = process.env.FOUNDATION_TARGET || destinations[process.argv[3] || 'qconcursos'];
const presets = {
  qconcursos: ['e60', 'e198', 'e535'],
  learning: ['e636', 'e228', 'e520', 'e645', 'e278', 'e515', 'e660', 'e433', 'e642', 'e268', 'e648', 'e598', 'e391', 'e657', 'e405', 'e663', 'e363', 'e730', 'e733', 'e741', 'e751', 'e769', 'e963', 'e1019'],
  knowledge: ['e651', 'e593', 'e377', 'e624', 'e49', 'e158', 'e302', 'e495', 'e639', 'e238', 'e544', 'e627', 'e38', 'e605', 'e461', 'e630', 'e292', 'e531', 'e654', 'e419', 'e701', 'e713', 'e724', 'historical-notes-frame', 'e925', 'e991', 'e1017', 'e1021', 'e1027', 'e1035', 'e1043', 'e1051', 'e1055'],
  ai: ['e709', 'e849', 'e939', 'e949', 'e953'],
  shell: ['e831', 'e833', 'e837'],
  components: ['e835', 'e845', 'e847', 'e766'],
  motion: ['e128', 'e763', 'e843', 'e899', 'research-animated-icons-frame'],
  science: ['e447', 'e807'],
  synthesis: ['e489', 'e71', 'e79', 'e87', 'e91', 'e97', 'e798', 'e851'],
  brand: ['e621', 'e610', 'e142', 'e4', 'e666', 'e475', 'e579', 'e615', 'e839', 'e841', 'e853', 'e867', 'e897', 'e913', 'e995'],
  kits: ['e104', 'e116', 'e727', 'e795', 'e800', 'e802', 'e805', 'e809', 'e812', 'e815', 'e817', 'e819', 'e822', 'e825', 'e827', 'e829', 'e999', 'e1013', 'e1015'],
  history: ['e320', 'e346', 'e360', 'historical-low-frame', 'e561', 'e567', 'e757', 'e760'],
};
const extras = {
  history: ['e1', 'e2', ...Array.from({ length: 32 }, (_, i) => `e${669 + i}`)],
  kits: ['research-drag-drop-frame', 'research-drag-drop-panel', 'research-markdown-2026-frame', 'research-markdown-2026-panel'],
};
const cli = process.env.OPEN_ARTIFACT_CLI || join(homedir(), '.codex', 'plugins', 'cache', 'open-artifact', 'open-artifact', '0.17.0', 'skills', 'open-artifact', 'scripts', 'open-artifact.mjs');

export function digest(data) { return createHash('sha256').update(data).digest('hex'); }
function digestFile(path) {
  const hash = createHash('sha256');
  const fd = openSync(path, 'r');
  const buffer = Buffer.allocUnsafe(1024 * 1024);
  try {
    let size;
    while ((size = readSync(fd, buffer, 0, buffer.length, null)) > 0) hash.update(buffer.subarray(0, size));
  } finally { closeSync(fd); }
  return hash.digest('hex');
}
export function transformed(data) {
  const next = { ...data };
  if (typeof data.y === 'number') next.y = data.y - 800;
  for (const endpoint of ['from', 'to']) {
    if (Array.isArray(data[endpoint])) next[endpoint] = [data[endpoint][0], data[endpoint][1] - 800];
  }
  return next;
}
export function includeConnectedArrows(ids, sourceDocs, targetDocs) {
  const selected = new Set(ids);
  const present = new Set([...ids, ...targetDocs.map(d => d.id)]);
  const extras = sourceDocs.filter(d => d.data.type === 'arrow'
    && typeof d.data.from === 'string' && typeof d.data.to === 'string'
    && present.has(d.data.from) && present.has(d.data.to)
    && (selected.has(d.data.from) || selected.has(d.data.to))
    && !selected.has(d.id)).map(d => d.id);
  return [...ids, ...extras];
}
export function same(a, b) {
  const canonical = value => JSON.stringify(value, (_, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([x], [y]) => x.localeCompare(y))) : v);
  return canonical(a) === canonical(b);
}
function call(kind, args) {
  const output = execFileSync(process.execPath, [cli, kind, JSON.stringify(args)], { cwd: repo, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
  const result = JSON.parse(output);
  if (result.error) throw new Error(JSON.stringify(result.error));
  return result;
}
function data(args) { return call('data', args); }
function artifact(args) { return call('artifact', args); }
function list(url) {
  const docs = [];
  let cursor;
  do {
    const page = data({ action: 'list', url, collection: 'elements', limit: 1000, ...(cursor ? { cursor } : {}) });
    docs.push(...page.docs);
    cursor = page.next_cursor;
  } while (cursor);
  return docs;
}
function readSource() {
  const folder = join(root, 'research', '01-index', 'original-board', 'db', 'elements');
  return readdirSync(folder).filter(name => name.endsWith('.json')).map(name => {
    const bytes = readFileSync(join(folder, name));
    return { id: basename(name, '.json'), sha256: digest(bytes), data: JSON.parse(bytes.toString('utf8')) };
  });
}
function selection(sections) {
  const index = JSON.parse(readFileSync(join(root, 'research', '01-index', 'historical-indexes', 'research-final-index.json'), 'utf8'));
  const found = index.sections.filter(s => sections.includes(s.id));
  if (found.length !== sections.length) throw new Error('Source sections missing or duplicated.');
  const ids = found.flatMap(s => [s.id, ...s.elements]);
  if (new Set(ids).size !== ids.length) throw new Error('Overlapping section IDs require review.');
  return { found, ids };
}
function assetPath(src) {
  if (typeof src !== 'string' || !src.startsWith('/_blob/')) throw new Error(`Unsupported image reference: ${src}`);
  const id = src.slice(7);
  if (!/^[a-f0-9]+$/.test(id)) throw new Error('Unexpected blob ID.');
  // The original board's _blobs/ folder was retired; the same bytes live in the thematic boards' _blobs/.
  const found = readdirSync(join(root, 'boards'), { withFileTypes: true }).filter(d => d.isDirectory()).flatMap(d => {
    const folder = join(root, 'boards', d.name, '_blobs');
    return existsSync(folder) ? readdirSync(folder).filter(name => name.startsWith(`${id}.`)).map(name => join(folder, name)) : [];
  });
  if (!found.length) throw new Error(`Missing blob: ${id}`);
  return found[0];
}
export function buildPlan(sourceDocs, targetDocs, ids, layout = {}) {
  const from = new Map(sourceDocs.map(d => [d.id, d]));
  const to = new Map(targetDocs.map(d => [d.id, d]));
  return ids.map(id => {
    const doc = from.get(id);
    if (!doc) throw new Error(`Missing source element: ${id}`);
    const next = { ...transformed(doc.data), ...(layout[id] || {}) };
    const existing = to.get(id);
    if (existing && !same(existing.data, next)) throw new Error(`Destination conflict: ${id}`);
    return { id, sourceSha256: doc.sha256, status: existing ? 'already-present' : 'pending', data: next };
  });
}
function run() {
  const mode = process.argv[2] || 'plan';
  if (!['inventory', 'plan', 'apply'].includes(mode)) throw new Error('Usage: node scripts/foundation-migrate.mjs inventory|plan|apply');
  const preset = process.argv[3] || 'qconcursos';
  if (!Object.hasOwn(presets, preset)) throw new Error(`Unknown preset. Options: ${Object.keys(presets).join(', ')}.`);
  mkdirSync(backup, { recursive: true });
  if (mode === 'inventory') {
    const records = [];
    function walk(dir) {
      for (const item of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, item.name);
        if (item.isSymbolicLink()) throw new Error(`Symbolic link requires review: ${p}`);
        if (item.isDirectory()) walk(p);
        else if (item.isFile()) records.push({ path: relative(root, p).replaceAll('\\', '/'), bytes: statSync(p).size, sha256: digestFile(p) });
      }
    }
    walk(root);
    const out = join(backup, 'inventory-current.json');
    writeFileSync(out, JSON.stringify({ generatedAt: new Date().toISOString(), records }, null, 2));
    console.log(JSON.stringify({ file: out, files: records.length, sha256: digest(readFileSync(out)) }));
    return;
  }
  if (!existsSync(cli)) throw new Error('Open Artifact CLI unavailable; set OPEN_ARTIFACT_CLI.');
  const { found, ids: indexedIds } = selection(presets[preset]);
  const sectionIds = [...indexedIds, ...(extras[preset] || [])];
  if (new Set(sectionIds).size !== sectionIds.length) throw new Error('Duplicate IDs in selection; review required.');
  // Read-only filesystem access avoids the host's read acknowledgement changing
  // the original artifact's tracked _agent state. All writes use the native API.
  const sourceDocs = readSource();
  const targetDocs = list(target);
  const ids = includeConnectedArrows(sectionIds, sourceDocs, targetDocs);
  const layout = preset === 'shell' && target === destinations.shell ? {
    e831: { x: 60, y: 500 }, e832: { x: 100, y: 570 },
    e833: { x: 60, y: 3300 }, e834: { x: 100, y: 3370 },
    e837: { x: 60, y: 5750 }, e838: { x: 100, y: 5820 },
  } : preset === 'components' && target === destinations.components ? {
    e835: { x: 60, y: 500 }, e836: { x: 100, y: 570 },
    e845: { x: 60, y: 3060 }, e846: { x: 100, y: 3130 },
    e847: { x: 60, y: 5270 }, e848: { x: 100, y: 5340 },
    e766: { x: 60, y: 7380 }, e767: { x: 90, y: 7450 }, e768: { x: 90, y: 9075 },
  } : {};
  const plan = buildPlan(sourceDocs, targetDocs, ids, layout);
  for (const p of plan) if (p.data.type === 'image') assetPath(p.data.src);
  if (targetDocs.length + plan.filter(p => p.status === 'pending').length > 600) throw new Error('The provisional limit of 600 elements would be exceeded.');
  const targetId = target.split('/').at(-1);
  if (!/^art_[a-zA-Z0-9]+$/.test(targetId)) throw new Error('Invalid target ID.');
  const reportPath = join(backup, `${preset}-migration-${targetId}.json`);
  const report = { source, target, sections: found.map(s => ({ id: s.id, title: s.title })), offsetY: -800, items: plan.map(({ id, sourceSha256, status }) => ({ id, sourceSha256, status })) };
  if (mode === 'plan') { writeFileSync(reportPath, JSON.stringify(report, null, 2)); console.log(JSON.stringify({ mode, report: reportPath, count: plan.length, pending: plan.filter(p => p.status === 'pending').length })); return; }
  const archive = join(backup, 'exams-foundation-246-files-20261204.zip');
  if (!existsSync(archive) || digestFile(archive) !== '7095b704c2c471d307d6bc78445294970037dadf9f41fbaecfe028248dbc138f') throw new Error('Reference backup is missing or changed.');
  const originalMeta = data({ action: 'get', url: target, path: 'board/meta' });
  const claimPath = 'board/claim-qconcursos';
  const oldClaim = data({ action: 'get', url: target, path: claimPath });
  if (oldClaim.exists && Object.keys(oldClaim.data).length) throw new Error('An active claim exists; inspect it before continuing.');
  data({ action: 'set', url: target, path: claimPath, ...(oldClaim.exists ? { if_match: oldClaim.sha256 } : {}), data: { ids: plan.filter(p => p.status === 'pending').map(p => p.id) } });
  try {
    for (const p of plan.filter(p => p.status === 'pending' && p.data.type === 'image')) {
      const uploaded = artifact({ action: 'call', url: target, name: 'upload', args: { file: assetPath(p.data.src) } });
      if (uploaded.upload.url !== p.data.src) throw new Error(`Blob address changed for ${p.id}; review required.`);
    }
    const pending = plan.filter(p => p.status === 'pending');
    let chunk = [];
    function flush() {
      if (chunk.length) data({ action: 'batch', url: target, writes: chunk });
      chunk = [];
    }
    for (const p of pending) {
      const write = { op: 'set', path: `elements/${p.id}`, data: p.data };
      if (JSON.stringify(write).length > 25000) throw new Error(`Element too large for safe transport: ${p.id}`);
      if (chunk.length >= 5 || JSON.stringify([...chunk, write]).length > 25000) flush();
      chunk.push(write);
    }
    flush();
    const current = list(target);
    const sourceNow = new Map(readSource().map(d => [d.id, d.sha256]));
    if (plan.some(p => sourceNow.get(p.id) !== p.sourceSha256)) throw new Error('Source changed during copying; review required.');
    const check = buildPlan(sourceDocs, current, ids, layout);
    if (check.some(p => p.status !== 'already-present')) throw new Error('Post-write verification failed.');
    const order = [...originalMeta.data.order, ...ids.filter(id => !originalMeta.data.order.includes(id))];
    data({ action: 'update', url: target, path: 'board/meta', if_match: originalMeta.sha256, data: { order } });
    const activeClaim = data({ action: 'get', url: target, path: claimPath });
    data({ action: 'set', url: target, path: claimPath, if_match: activeClaim.sha256, data: {} });
    const checkResult = artifact({ action: 'call', url: target, name: 'check' });
    report.items.forEach(item => { item.status = 'copied'; });
    report.check = checkResult.check;
    writeFileSync(reportPath, JSON.stringify(report, null, 2));
    if (checkResult.check.problems || checkResult.check.findings.length) throw new Error('Checker returned findings; inspect the report.');
    console.log(JSON.stringify({ mode, report: reportPath, copied: pending.length, checker: checkResult.check }));
  } finally {
    const claim = data({ action: 'get', url: target, path: claimPath });
    if (claim.exists) data({ action: 'set', url: target, path: claimPath, if_match: claim.sha256, data: {} });
  }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { run(); } catch (e) { console.error(e.message); process.exitCode = 1; }
}
