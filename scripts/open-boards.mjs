import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { markerSketchCss } from './marker-sketch-style.mjs';
import { assertNode, resolveRuntime } from './open-artifact-runtime.mjs';
import { BOARDS } from './board-catalog.mjs';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));

// Use only the project-pinned runtime, never a stale global cache.
function findCli() {
  assertNode();
  const runtime=resolveRuntime();
  return {path:runtime.whiteboard,platform:'Pinned Open Artifact v'+runtime.version};
}

function call(cli, args) {
  const result = spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8', cwd: process.cwd() });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(result.stderr.trim() || result.stdout.trim() || `Open Artifact exited with ${result.status}`);
  return result.stdout.trim();
}

// Keep the title fix in the project rather than modifying a shared plugin install.
async function prepareWhiteboardAssets(cli) {
  const candidates = [
    resolve(dirname(cli), '../../open-artifact/vendor/type-server'),
    resolve(dirname(cli), '../../../type-server'),
  ];
  const source = candidates.find((path) => existsSync(join(path, 'editors', 'whiteboard', 'index.html')));
  if (!source) throw new Error(`Could not locate whiteboard assets for ${cli}`);
  const cache = join(projectRoot, 'node_modules', '.cache', 'exam-app-open-artifact');
  const assets = join(cache, 'assets');
  mkdirSync(join(assets, 'editors'), { recursive: true });
  cpSync(join(source, 'editors', 'whiteboard'), join(assets, 'editors', 'whiteboard'), { recursive: true, force: true });
  cpSync(join(source, 'editors', 'design-system'), join(assets, 'editors', 'design-system'), { recursive: true, force: true });
  cpSync(join(source, 'shell'), join(assets, 'shell'), { recursive: true, force: true });
  cpSync(join(source, 'support.js'), join(assets, 'support.js'));
  const index = join(assets, 'editors', 'whiteboard', 'index.html');
  const html = readFileSync(index, 'utf8');
  cpSync(join(projectRoot, 'scripts', 'marker-sketch-ink.mjs'), join(assets, 'editors', 'whiteboard', 'exam-marker-sketch-ink.mjs'));
  cpSync(join(projectRoot, 'scripts', 'fixed-paper-contrast.mjs'), join(assets, 'editors', 'whiteboard', 'exam-fixed-paper-contrast.mjs'));
  const markerCss = await markerSketchCss(cache);
  const script = `<style id="exam-marker-sketch-css">${markerCss}</style><script id="exam-app-board-title">
    async function syncExamAppBoardTitle() {
      try {
        const response = await fetch('./_api/db/get?path=board%2Fmeta', { cache: 'no-store' });
        if (!response.ok) return;
        const result = await response.json();
        if (typeof result.data?.title === 'string' && result.data.title.trim()) {
          document.title = result.data.title.trim();
          document.documentElement.toggleAttribute('data-exam-marker-sketch', /^Sketch\\s/.test(document.title));
        }
      } catch { /* Preserve the fallback title until the board is available. */ }
    }
    syncExamAppBoardTitle();
    setInterval(syncExamAppBoardTitle, 5000);
  </script>`;
  if (!html.includes('</head>')) throw new Error('Whiteboard editor has no head element');
  writeFileSync(index, html.replace('</head>', `${script}\n    <script src="./exam-app-board-links.js"></script>\n    <script type="module" src="./exam-marker-sketch-ink.mjs"></script>\n    <script type="module" src="./exam-fixed-paper-contrast.mjs"></script>\n  </head>`));
  process.env.OPEN_ARTIFACT_ASSETS = assets;
  process.env.OPEN_ARTIFACT_TYPE_SERVER_HOME = join(cache, 'server');
  return join(assets, 'editors', 'whiteboard', 'exam-app-board-links.js');
}

try {
  const selectedCli = findCli();
  console.log(`Using Open Artifact Whiteboard CLI from: ${selectedCli.platform} (${selectedCli.path})`);
  const linksScript = await prepareWhiteboardAssets(selectedCli.path);
  const boards = BOARDS;
  for (const [, path] of Object.values(boards)) {
    const root = join(projectRoot, path);
    if (!existsSync(join(root, 'db', 'board', 'meta.json'))) throw new Error(`Board not found: ${root}`);
  }
  const urls = {};
  const routes = {};
  for (const [name, [id, path]] of Object.entries(boards)) {
    const root = join(projectRoot, path);
    const opened = JSON.parse(call(selectedCli.path, ['open', root, '--type', 'whiteboard', '--id', id, '--json']));
    if (opened.id !== id) throw new Error(`Open Artifact did not register the expected ID for ${root}`);
    urls[name] = opened.url;
    routes[`/a/${id}`] = new URL(opened.url).pathname;
  }

  const designSystemRoot = join(projectRoot, 'docs', 'releases', 'v0.1.0', '01-design-system');
  if (!existsSync(join(designSystemRoot, 'project', 'design-system.json'))) throw new Error(`Design System not found: ${designSystemRoot}`);
  const designSystemCli = join(resolveRuntime().vendor, 'artifact-types', 'design-system', 'scripts', 'cli.mjs');
  const designSystem = JSON.parse(call(designSystemCli, ['open', designSystemRoot, '--type', 'design-system', '--json']));
  urls['design-system'] = designSystem.url;

  // Native links open /a/<id> through the shell. The standalone server serves board
  // URLs directly, so translate those routes in the local viewer before opening.
  writeFileSync(linksScript, `(() => {
    const routes = ${JSON.stringify(routes)};
    const open = window.open;
    window.open = function (url, ...options) {
      if (typeof url === 'string' && url && URL.canParse(url, location.href)) {
        const destination = new URL(url, location.href);
        if (destination.origin === location.origin && Object.hasOwn(routes, destination.pathname)) {
          destination.pathname = routes[destination.pathname];
          url = destination.href;
        }
      }
      return open.call(this, url, ...options);
    };
  })();\n`);
  console.log('\nExam App boards are ready:\n\nProject boards:');
  for (const [index, name] of ['overview', 'releases', 'hub'].entries()) console.log(`${String(index + 1).padStart(2, '0')} ${name}: ${urls[name]}`);
  const release = JSON.parse(readFileSync(join(projectRoot, 'docs', 'releases', 'v0.1.0', 'current-state.json'), 'utf8'));
  console.log(`\nRelease v0.1.0:\n01 design-system (supporting artifact): ${urls['design-system']}`);
  for (const [index, stage] of release.stages.entries()) {
    if (!stage.board) continue;
    const match = Object.entries(boards).find(([, [, path]]) => path === `docs/releases/v0.1.0/${stage.board}`);
    if (!match) throw new Error(`Missing board for stage: ${stage.name}`);
    console.log(`${String(index + 2).padStart(2, '0')} ${match[0]}: ${urls[match[0]]}`);
  }
  console.log('\nOpen the overview (Ideas Board) or design-system URL in your browser. Run this launcher again after the local server stops.');
} catch (error) {
  console.error(`Could not open the boards: ${error.message}`);
  process.exitCode = 1;
}
