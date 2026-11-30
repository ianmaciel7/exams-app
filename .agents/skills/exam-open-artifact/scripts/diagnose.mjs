import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = resolve('.');
const MAX_BOARD_ELEMENTS = 800;

console.log('=== Open Artifact Diagnostic ===\n');

// 1. Pinned runtime check
const pinPath = join(ROOT, 'scripts', 'open-artifact-pin.json');
if (existsSync(pinPath)) {
  try {
    const pin = JSON.parse(readFileSync(pinPath, 'utf8'));
    console.log(`[PASS] Pinned runtime version: ${pin.version || 'unknown'} (${pin.tag || 'pinned'})`);
  } catch (err) {
    console.log(`[WARN] Failed to parse open-artifact-pin.json: ${err.message}`);
  }
} else {
  console.log('[WARN] scripts/open-artifact-pin.json not found');
}

// 2. Daemon & Native Library Status
try {
  const statusOutput = execSync('node scripts/open-artifact-library.mjs status', {
    cwd: ROOT,
    encoding: 'utf8',
    stdio: ['pipe', 'pipe', 'pipe']
  });
  console.log('[PASS] Native daemon is running:');
  console.log(statusOutput.trim().split('\n').map(l => '  ' + l).join('\n'));
} catch (err) {
  const stderr = err.stderr ? err.stderr.trim() : err.message;
  console.log(`[INFO] Native daemon check: ${stderr || 'Offline or not running'}`);
}

// 3. Board element limit check (MAX 800 per AGENTS.md)
console.log('\n=== Canonical Board Element Audit ===');
const boardsToCheck = [
  'docs/boards/overview',
  'docs/boards/project-hub',
  'docs/boards/release-stages',
  'docs/releases/v0.1.0/02-product',
  'docs/releases/v0.1.0/03-information-architecture',
  'docs/releases/v0.1.0/04-screen-inventory',
  'docs/releases/v0.1.0/05-user-flows',
  'docs/releases/v0.1.0/06-sketch',
  'docs/releases/v0.1.0/07-low-fidelity-wireframe',
  'docs/releases/v0.1.0/08-mid-fidelity-wireframe',
  'docs/releases/v0.1.0/09-high-fidelity-wireframe'
];

let elementViolations = 0;
for (const b of boardsToCheck) {
  const elementsDir = join(ROOT, b, 'db', 'elements');
  if (existsSync(elementsDir)) {
    const count = readdirSync(elementsDir).filter(f => f.endsWith('.json') && f !== '.gitkeep').length;
    const ok = count <= MAX_BOARD_ELEMENTS;
    if (!ok) elementViolations++;
    console.log(`  ${ok ? '[OK]' : '[EXCEEDED]'} ${b}: ${count} elements (max ${MAX_BOARD_ELEMENTS})`);
  } else {
    console.log(`  [SKIP] ${b} (no elements dir)`);
  }
}

// 4. Current release stage check
console.log('\n=== Active Release Context ===');
const statePath = join(ROOT, 'docs', 'releases', 'v0.1.0', 'current-state.json');
if (existsSync(statePath)) {
  try {
    const state = JSON.parse(readFileSync(statePath, 'utf8'));
    console.log(`  Release: ${state.release || 'v0.1.0'}`);
    console.log(`  Current stage: ${state.stage || 'unknown'} (${state.stageStatus || 'unknown'})`);
    console.log(`  Active directory: docs/releases/v0.1.0/09-high-fidelity-wireframe`);
  } catch (e) {
    console.log(`  [WARN] Failed to read current-state.json: ${e.message}`);
  }
}

console.log(`\nDiagnostic complete. Board element violations: ${elementViolations}`);
process.exit(elementViolations > 0 ? 1 : 0);
