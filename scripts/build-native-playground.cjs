#!/usr/bin/env node
// Builds the static Open Artifact Playground for GitHub Pages from the current
// committed artifacts/ tree on dev (never pinned to a historical commit).
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { prepareEditors } = require('./prepare-playground-editors.cjs');

const root = path.resolve(__dirname, '..');
const pin = JSON.parse(fs.readFileSync(path.join(__dirname, 'open-artifact-pin.json'), 'utf8'));
const site = path.join(root, '_site');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'exams-app-playground-'));
const upstream = path.join(tmp, 'open-artifact');
const pg = path.join(upstream, 'website', 'playground');

const read = (p) => fs.readFileSync(p, 'utf8');
const write = (p, data) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, data);
};
const escapeHtml = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

function replace(file, target, replacement) {
  const original = read(file);
  const newline = original.includes('\r\n') ? '\r\n' : '\n';
  const text = original.replaceAll('\r\n', '\n');
  if (!text.includes(target)) throw Error(`Patch target not found in ${path.relative(upstream, file)}: ${target.slice(0, 80)}`);
  write(file, text.replace(target, replacement).replaceAll('\n', newline));
}

function run(cmd, args, cwd) {
  if (process.platform === 'win32' && cmd === 'npm') {
    execFileSync(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', 'npm.cmd', ...args], { cwd, stdio: 'inherit', env: { ...process.env } });
    return;
  }
  execFileSync(cmd, args, { cwd, stdio: 'inherit', env: { ...process.env } });
}

const TYPE_ICONS = {
  docs: '<svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3.5h7l3 3v10a1.5 1.5 0 0 1-1.5 1.5h-8.5A1.5 1.5 0 0 1 3.5 16.5v-11.5A1.5 1.5 0 0 1 5 3.5Z"/><path d="M7 9.5h6M7 13h4"/></svg>',
  design: '<svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx="1.2"/><rect x="11" y="3" width="6" height="6" rx="1.2"/><rect x="3" y="11" width="6" height="6" rx="1.2"/><circle cx="14" cy="14" r="3"/></svg>',
  'design-system': '<svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><circle cx="10" cy="10" r="2.2"/><path d="M10 3.5v4.3M10 12.2v4.3M3.5 10h4.3M12.2 10h4.3"/></svg>',
  motion: '<svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.75" y="4" width="14.5" height="12" rx="2"/><path d="M8.5 7.5 13 10l-4.5 2.5Z" fill="currentColor" stroke="none"/></svg>',
};

// Tracked artifact files to include in each demo seed (excludes local runtime state and _blobs/ which are served statically).
const NOT_SEED_FILE = /^(?:_agent\/|_blobs\/|history\/|doc\/history\/|\.artifact|\.sharing\.json$|\.gitignore$|.*\.(?:log|tmp)$|.*\.DS_Store$)/;

function listArtifactFiles(artifactRelDir, commitRef) {
  const out = execFileSync('git', ['ls-tree', '-r', '--name-only', '-z', commitRef, '--', artifactRelDir], {
    cwd: root,
    encoding: 'utf8',
  });
  return out
    .split('\0')
    .filter(Boolean)
    .map((file) => file.slice(artifactRelDir.length + 1));
}

function readCommittedFile(commitRef, repoRelPath) {
  return execFileSync('git', ['show', `${commitRef}:${repoRelPath}`], {
    cwd: root,
    maxBuffer: 64 * 1024 * 1024,
  });
}

(async () => {
  try {
    const commit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
    const { ARTIFACT_SECTIONS, ARTIFACTS } = await import('./playground-catalog.mjs');

    console.log(`Building Exams App Playground from HEAD ${commit.slice(0, 7)} (Open Artifact v${pin.version})`);

    run('git', ['clone', '--depth', '1', '--branch', 'v' + pin.version, 'https://github.com/JimLiu/open-artifact.git', upstream], tmp);
    const actualUpstreamCommit = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: upstream, encoding: 'utf8' }).trim();
    if (actualUpstreamCommit !== pin.commit) {
      throw Error(`Unexpected upstream commit: got ${actualUpstreamCommit}, expected ${pin.commit}`);
    }

    // 1. Stage all 8 native artifacts into upstream/exam-artifacts/<id>/ and create demos/<id>.demo.json
    const demosDir = path.join(pg, 'demos');
    for (const f of fs.readdirSync(demosDir)) {
      if (f.endsWith('.demo.json')) fs.unlinkSync(path.join(demosDir, f));
    }

    const blobMap = {};
    const staticAssetSources = new Map();
    const inventory = {
      commit,
      openArtifactVersion: pin.version,
      artifacts: [],
    };

    for (const art of ARTIFACTS) {
      const allRelFiles = listArtifactFiles(art.path, commit);
      if (!allRelFiles.length) throw Error(`No committed files found for artifact: ${art.id} (${art.path})`);

      const seedTarget = path.join(upstream, 'exam-artifacts', art.id);
      fs.mkdirSync(seedTarget, { recursive: true });

      const seedFiles = [];
      const blobFiles = [];
      const projectFiles = [];

      for (const rel of allRelFiles) {
        const repoPath = `${art.path}/${rel}`;
        if (rel.startsWith('_blobs/')) {
          const filename = rel.slice('_blobs/'.length);
          const m = /^([0-9a-f]{32})(?:\.[A-Za-z0-9]+)?$/.exec(filename);
          if (m) {
            blobMap[art.id] ||= {};
            blobMap[art.id][m[1]] = filename;
            blobFiles.push({ rel, repoPath });
          }
          continue;
        }
        if (rel.startsWith('project/')) {
          projectFiles.push({ rel, repoPath });
        }
        if (NOT_SEED_FILE.test(rel)) continue;
        // Skip binary/font files from JSON seeds for design-system/design (served via artifact-assets)
        if (/\.(?:woff2?|ttf|otf|png|jpe?g|gif|webp|mp4|webm|pdf)$/i.test(rel)) continue;

        write(path.join(seedTarget, rel), readCommittedFile(commit, repoPath));
        seedFiles.push(rel);
      }

      if (!seedFiles.length) throw Error(`No eligible seed files for artifact: ${art.id}`);

      if (art.type === 'design' || art.type === 'design-system' || art.type === 'motion') {
        staticAssetSources.set(art.id, { projectFiles, blobFiles });
      }

      write(
        path.join(demosDir, `${art.id}.demo.json`),
        JSON.stringify(
          {
            id: art.id,
            type: art.type,
            typeTitle: art.typeTitle,
            title: art.title,
            source: `exam-artifacts/${art.id}`,
            agent: { name: 'Unavailable', thinkMs: 0, responses: [] },
          },
          null,
          2,
        ),
      );

      inventory.artifacts.push({
        id: art.id,
        type: art.type,
        title: art.title,
        path: art.path,
        href: `demo.html?type=${art.id}`,
        seedFiles: seedFiles.length,
        blobFiles: blobFiles.length,
        projectFiles: projectFiles.length,
      });
    }

    // 2. Patch upstream playground & editors (immutable editor patches keep CI cache valid across artifact edits)

    // 2a. Disable simulated agent responses in static preview.
    const provider = path.join(pg, 'src/provider/demo-provider.ts');
    replace(provider, 'status: async () => agent.status(),', 'status: async () => ({ available: false, busy: false }),');
    replace(
      provider,
      "agent.request(request.text);\n      return { status: 'delivered' };",
      "throw new ArtifactError('invalid', 'No agent is connected in this static preview.');",
    );
    replace(
      provider,
      "const thread = comments.markSent(threadId, options?.unasked === true);\n      const asked = [...thread.messages].reverse().find((m) => m.author.kind === 'person');\n      agent.request(asked?.text ?? '', threadId);\n      return thread;",
      "throw new ArtifactError('invalid', 'No agent is connected in this static preview.');",
    );

    // 2b. Pass ?exam-artifact=<id> to design, design-system, and motion editors so they load static assets.
    const shellBoot = path.join(pg, 'src/shell-demo/main.tsx');
    replace(
      shellBoot,
      '  const page = new URL(path, playgroundRoot()).href;',
      [
        '  const editorPage = new URL(path, playgroundRoot());',
        "  if (type === 'design' || type === 'design-system' || type === 'motion') {",
        "    editorPage.searchParams.set('exam-artifact', demo.store.id.replace(/^demo-/, ''));",
        '  }',
        '  const page = editorPage.href;',
      ].join('\n'),
    );

    // 2c. Patch design-editor frame.ts to resolve project/ and /_blob/<id> from ../../artifact-assets/<id>/.
    const designFrame = path.join(upstream, 'packages/design-editor/src/lib/frame.ts');
    replace(
      designFrame,
      '  const base = `<base href="${escapeAttribute(new URL(dirOf(path), urls.project).toString())}">${options.canvas ? CANVAS_FRAME : \'\'}`;',
      [
        "  const examArt = new URLSearchParams(location.search).get('exam-artifact');",
        '  const staticRoot = examArt ? new URL(`../../artifact-assets/${encodeURIComponent(examArt)}/`, location.href) : null;',
        "  const project = staticRoot ? new URL('project/', staticRoot).href : urls.project;",
        '  const blobMap: Record<string, string> = examArt ? ((window as unknown as { __EXAM_BLOB_MAP__?: Record<string, Record<string, string>> }).__EXAM_BLOB_MAP__?.[examArt] ?? {}) : {};',
        '  if (staticRoot) {',
        '    source = source.replace(/\\/_blob\\/([0-9a-f]{32})/g, (all, id: string) => {',
        '      const file = blobMap[id];',
        "      return file ? new URL('_blobs/' + file, staticRoot).href : all;",
        '    });',
        '  }',
        '  const base = `<base href="${escapeAttribute(new URL(dirOf(path), project).toString())}">${options.canvas ? CANVAS_FRAME : \'\'}`;',
      ].join('\n'),
    );

    // 2d. Patch design-system-editor color.ts so projectUrl() resolves against ../../artifact-assets/<id>/project/.
    const dsColor = path.join(upstream, 'packages/design-system-editor/src/lib/color.ts');
    replace(
      dsColor,
      "  return new URL(`project/${path.split('/').map(encodeURIComponent).join('/')}`, location.href).toString();",
      [
        "  const examArt = new URLSearchParams(location.search).get('exam-artifact');",
        "  const rootUrl = examArt ? new URL(`../../artifact-assets/${encodeURIComponent(examArt)}/project/`, location.href) : new URL('project/', location.href);",
        "  return new URL(path.split('/').map(encodeURIComponent).join('/'), rootUrl).toString();",
      ].join('\n'),
    );

    // 2e. Patch motion-editor host/assets.ts so _blob/<id> resolves against ../../artifact-assets/<id>/_blobs/<file>.
    const motionAssets = path.join(upstream, 'packages/motion-editor/src/host/assets.ts');
    replace(
      motionAssets,
      '  return new URL(`/${ref}`, location.href).href;',
      [
        "  const examArt = new URLSearchParams(location.search).get('exam-artifact');",
        '  if (examArt) {',
        "    const id = ref.replace(/^\\/?_blob\\//, '');",
        '    const blobMap: Record<string, string> = (window as unknown as { __EXAM_BLOB_MAP__?: Record<string, Record<string, string>> }).__EXAM_BLOB_MAP__?.[examArt] ?? {};',
        '    const file = blobMap[id];',
        "    if (file) return new URL(`../../artifact-assets/${encodeURIComponent(examArt)}/_blobs/${file}`, location.href).href;",
        '  }',
        '  return new URL(`/${ref}`, location.href).href;',
      ].join('\n'),
    );

    // 2f. Clean demo.html and add Back-to-artifacts link + Temporary edits badge to Shell TopBar.
    write(
      path.join(pg, 'demo.html'),
      '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="playground-root" content="./"><title>Exams App artifact</title><script type="module" src="./src/shell-demo/main.tsx"></script></head><body><div id="root"></div></body></html>',
    );
    const topBar = path.join(upstream, 'packages/shell/src/shell/components/TopBar.tsx');
    replace(
      topBar,
      "import { PanelLeft, CloudAlert, History, LoaderCircle, Lock, MessageSquare, RotateCw, X } from 'lucide-react';",
      "import { ArrowLeft, Info, PanelLeft, CloudAlert, History, LoaderCircle, Lock, MessageSquare, RotateCw, X } from 'lucide-react';",
    );
    replace(
      topBar,
      '<div className="flex min-w-0 flex-1 items-center gap-1.5">',
      [
        '<div className="flex min-w-0 flex-1 items-center gap-1.5">',
        '  <a data-exam-library-link="" href={new URL(document.querySelector(\'meta[name="playground-root"]\')?.getAttribute(\'content\') ?? \'./\', location.href).href} aria-label="Back to artifacts" title="Back to artifacts" className="inline-flex size-8 shrink-0 items-center justify-center rounded-md text-fg-muted hover:bg-hover hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-select"><ArrowLeft className="size-4" /></a>',
      ].join('\n'),
    );
    replace(
      topBar,
      '        <SaveState />',
      [
        '        <SaveState />',
        '        <span data-exam-preview-status="" className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs text-fg-muted" title="Edits and comments are temporary. No agent is connected and changes are not saved to GitHub.">',
        '          <Info className="size-3.5" aria-hidden="true" /><span>Temporary edits</span><span className="sr-only">. No connected agent or GitHub persistence.</span>',
        '        </span>',
      ].join('\n'),
    );

    // 3. Install dependencies and build selected editors + playground
    run('npm', ['ci'], upstream);
    const usedTypes = [...new Set(ARTIFACTS.map((a) => a.type))].sort();
    prepareEditors({ upstream, root, run, pin, types: usedTypes });
    run('npm', ['ci'], pg);
    run('npm', ['run', 'build'], pg);

    const out = path.join(pg, 'dist');

    // 4. Copy static artifact-assets/<id>/ (project/ and _blobs/) and generate blob-map.js
    for (const [artId, { projectFiles, blobFiles }] of staticAssetSources.entries()) {
      for (const { rel, repoPath } of [...projectFiles, ...blobFiles]) {
        const dest = path.join(out, 'artifact-assets', artId, rel);
        write(dest, readCommittedFile(commit, repoPath));
      }
    }
    write(
      path.join(out, 'artifact-assets', 'blob-map.js'),
      `window.__EXAM_BLOB_MAP__ = ${JSON.stringify(blobMap, null, 2)};\n`,
    );

    // Inject blob-map.js synchronously into design and motion editor HTML files
    for (const editorType of ['design', 'motion']) {
      const editorHtml = path.join(out, 'editors', editorType, 'index.html');
      if (fs.existsSync(editorHtml)) {
        replace(editorHtml, '</head>', '<script src="../../artifact-assets/blob-map.js"></script></head>');
      }
    }

    // 5. Render the Playground home index.html using upstream native UI tokens
    const nativeCss = read(path.join(upstream, 'packages/ui/src/styles.css'));
    const tokenStart = nativeCss.indexOf('/* Light theme (default). */');
    const tokenEnd = nativeCss.indexOf('@layer base {');
    if (tokenStart < 0 || tokenEnd <= tokenStart) throw Error('Native UI tokens not found in upstream packages/ui/src/styles.css');
    const tokens = nativeCss.slice(tokenStart, tokenEnd);

    const card = (a) => {
      const icon = TYPE_ICONS[a.type] ?? '';
      const sourceHref = `https://github.com/ianmaciel7/exams-app/tree/${commit}/${a.path}`;
      return [
        `<article class="artifact-card" data-artifact-id="${escapeHtml(a.id)}" data-current="${Boolean(a.current)}">`,
        '  <div class="card-top">',
        `    <a class="name" href="demo.html?type=${escapeHtml(a.id)}">${escapeHtml(a.title)}</a>`,
        `    <span class="type" data-type="${escapeHtml(a.type)}">${icon}${escapeHtml(a.typeTitle)}</span>`,
        '  </div>',
        `  <p class="summary">${escapeHtml(a.summary)}</p>`,
        '  <div class="metadata">',
        `    <span class="status">${escapeHtml(a.status)}</span>`,
        '  </div>',
        '  <div class="card-links">',
        `    <a class="open-link" href="demo.html?type=${escapeHtml(a.id)}">Open in Playground →</a>`,
        `    <a class="source-link" href="${escapeHtml(sourceHref)}">Source</a>`,
        '  </div>',
        '</article>',
      ].join('\n');
    };

    const sectionsHtml = ARTIFACT_SECTIONS.map((sec) => {
      const items = ARTIFACTS.filter((a) => a.section === sec.id);
      if (!items.length) return '';
      return [
        '<section>',
        `  <div class="section-heading"><h2>${escapeHtml(sec.title)}</h2><span class="count">${items.length}</span></div>`,
        `  <p class="section-desc">${escapeHtml(sec.description)}</p>`,
        `  <div class="grid">${items.map(card).join('\n')}</div>`,
        '</section>',
      ].join('\n');
    }).join('\n');

    const currentHtml =
      '<a class="current-link" href="demo.html?type=prototype-canvas"><span class="current-label">Current stage · Stage 2 (Design)</span><span class="current-name">Interactive Prototype →</span></a>';

    const homeHtml = read(path.join(root, 'docs/portal/playground-home.html'))
      .replace('/* THEME_TOKENS */', tokens)
      .replace('<!-- ARTIFACT_SECTIONS -->', sectionsHtml)
      .replace('<!-- CURRENT_STAGE -->', currentHtml)
      .replace('OPEN_ARTIFACT_VERSION', escapeHtml(pin.version))
      .replace('COMMIT_FULL', escapeHtml(commit))
      .replace('COMMIT_SHORT', escapeHtml(commit.slice(0, 7)));

    write(path.join(out, 'index.html'), homeHtml);
    write(path.join(out, 'publication-inventory.json'), JSON.stringify(inventory, null, 2) + '\n');

    // 6. Basic static integrity verification before publishing to _site/
    for (const requiredFile of [
      'index.html',
      'demo.html',
      'publication-inventory.json',
      'artifact-assets/blob-map.js',
      ...usedTypes.map((t) => `editors/${t}/index.html`),
    ]) {
      if (!fs.existsSync(path.join(out, requiredFile))) {
        throw Error(`Missing built Playground output: ${requiredFile}`);
      }
    }
    const builtAssets = fs.readdirSync(path.join(out, 'assets'));
    for (const art of ARTIFACTS) {
      if (!builtAssets.some((f) => f.startsWith(`${art.id}-`) && f.endsWith('.js'))) {
        throw Error(`Missing compiled seed bundle for artifact: ${art.id}`);
      }
    }

    // 7. Copy to _site/playground and _site/index.html
    const destination = path.join(site, 'playground');
    fs.rmSync(destination, { recursive: true, force: true });
    fs.mkdirSync(site, { recursive: true });
    fs.cpSync(out, destination, { recursive: true });
    fs.copyFileSync(path.join(root, 'docs/portal/playground-entry.html'), path.join(site, 'index.html'));
    write(path.join(site, '.nojekyll'), '');

    console.log(`Built Playground successfully at ${destination} (${ARTIFACTS.length} artifacts from ${commit.slice(0, 7)})`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
