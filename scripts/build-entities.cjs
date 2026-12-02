#!/usr/bin/env node
// Derives the entity registry (stable ids + explicit relations) from the exam data
// in artifacts/prototype/data/*.js. Output: artifacts/prototype/data/entities.json.
// Run: node scripts/build-entities.cjs [--check]   (--check fails if the file is stale or a question has no refs)
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const dir = path.resolve(__dirname, '..', 'artifacts', 'prototype', 'data');
const out = path.join(dir, 'entities.json');
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of fs.readdirSync(dir).filter((n) => /^[a-z]+-\d{4}\.js$/.test(n)).sort()) {
  vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f });
}
const exams = ctx.window.EXAMS;

const doc = require('../artifacts/prototype/data/entities.js').derive(exams);
const json = JSON.stringify(doc, null, 1) + '\n';
if (process.argv.includes('--check')) {
  const cur = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
  if (cur !== json) { console.error('entities.json is stale: run node scripts/build-entities.cjs'); process.exit(1); }
  const copy = path.join(dir, '..', 'canvas', 'project', 'entities.js');
  if (fs.readFileSync(copy, 'utf8') !== fs.readFileSync(path.join(dir, 'entities.js'), 'utf8')) { console.error('canvas/project/entities.js differs from data/entities.js: copy it'); process.exit(1); }
  console.log('entities.json and the canvas copy of entities.js are up to date');
} else {
  fs.writeFileSync(out, json);
  const byType = {}; Object.values(doc.items).forEach((i) => (byType[i.type] = (byType[i.type] || 0) + 1));
  console.log(JSON.stringify(byType), Object.keys(doc.questions).length + ' questions');
}
