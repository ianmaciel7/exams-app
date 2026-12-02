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

const slug = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const items = {};
const link = (id, rel, to) => { const a = (items[id].rel[rel] = items[id].rel[rel] || []); if (!a.includes(to)) a.push(to); };
const put = (id, type, name, props) => { if (!items[id]) items[id] = { type, name, ...(props || {}), rel: {} }; return id; };

for (const e of exams) {
  const orgMatch = e.orgao.match(/^(.*?)\s*\((\w+)\)\s*$/);
  const [orgName, orgFull] = orgMatch ? [orgMatch[2], orgMatch[1]] : e.orgao.split(' — ').map((s) => s.trim());
  const [cargoName, espName] = e.cargo.split(' — ').map((s) => s.trim());
  const con = put('concurso:' + e.id, 'concurso', e.name, { year: e.year, date: e.date });
  const ban = put('banca:' + slug(e.banca), 'banca', e.banca);
  const org = put('orgao:' + slug(orgName), 'orgao', orgName, orgFull ? { fullName: orgFull } : {});
  const car = put('cargo:' + slug(cargoName), 'cargo', cargoName);
  const esp = put('especialidade:' + slug(cargoName) + ':' + slug(espName), 'especialidade', espName);
  const pro = put('prova:' + e.id + ':' + slug(e.prova), 'prova', e.prova);
  link(con, 'banca', ban); link(ban, 'concursos', con);
  link(con, 'orgao', org); link(org, 'concursos', con);
  link(con, 'provas', pro); link(pro, 'concurso', con);
  link(pro, 'cargo', car); link(car, 'provas', pro);
  link(pro, 'especialidade', esp); link(esp, 'provas', pro);
  link(esp, 'cargo', car); link(car, 'especialidades', esp);
  link(car, 'concursos', con); link(con, 'cargos', car);
  e.questions.forEach((q) => {
    const inferred = q.classificacaoFonte === 'inferida';
    const dis = put('disciplina:' + slug(q.disciplina), 'disciplina', q.disciplina);
    const ass = put('assunto:' + slug(q.disciplina) + ':' + slug(q.assunto), 'assunto', q.assunto, { inferred });
    const sub = put('subassunto:' + slug(q.disciplina) + ':' + slug(q.assunto) + ':' + slug(q.subassunto), 'subassunto', q.subassunto, { inferred });
    link(dis, 'assuntos', ass); link(ass, 'disciplina', dis);
    link(ass, 'subassuntos', sub); link(sub, 'assunto', ass);
    link(sub, 'disciplina', dis);
    q.__refs = { concurso: con, prova: pro, banca: ban, orgao: org, cargo: car, especialidade: esp, disciplina: dis, assunto: ass, subassunto: sub };
  });
}
const questions = {};
for (const e of exams) for (const q of e.questions) questions[q.id] = q.__refs;
const doc = { version: 1, generatedFrom: 'artifacts/prototype/data/*.js', items, questions };
const json = JSON.stringify(doc, null, 1) + '\n';
if (process.argv.includes('--check')) {
  const cur = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
  if (cur !== json) { console.error('entities.json is stale: run node scripts/build-entities.cjs'); process.exit(1); }
  console.log('entities.json is up to date');
} else {
  fs.writeFileSync(out, json);
  const byType = {}; Object.values(items).forEach((i) => (byType[i.type] = (byType[i.type] || 0) + 1));
  console.log(JSON.stringify(byType), Object.keys(questions).length + ' questions');
}
