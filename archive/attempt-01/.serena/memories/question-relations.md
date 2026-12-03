---
name: question-relations
description: Question metadata are related objects (nine entities with stable ids) shown as two trails of links with previews, not strings or capsules
metadata:
  type: project
---

**Status (2026-12-03):** Ian confirmed full entity pages. The prototype remains blank after the reset; references to prototype behavior below describe earlier implementation, not a working canvas. See [[prototype-restart]].

Decided by Ian on 2026-12-02: question properties split into primitives (official number, year: static text) and references to objects (Concurso, Prova, Banca, Órgão, Cargo, Especialidade, Disciplina, Assunto, Subassunto). Objects have stable ids (`banca:fgv`) and explicit relations in a derived registry (`artifacts/prototype/data/entities.js` derive + `entities.json`, `scripts/build-entities.cjs --check`); the prototype derives it at runtime from the exam data (copy at `artifacts/prototype/canvas/project/entities.js`, kept equal by the check). Especialidade is derived from the official cargo name ("Cargo — Especialidade"). The technical question id is never shown.

Header: number pill and status badge are the only capsules; two compact rows of `EntityLink`s (`Concurso › Prova · Banca · Órgão`, `Disciplina › Assunto › Subassunto`). A value is a link only when a destination exists. Ian confirmed a full entity page as the destination on 2026-12-03. `EntityPreview` remains available for lightweight contextual previews; its former preview-only restriction is superseded. Assunto and Subassunto are inferred (`classificacaoFonte: "inferida"`): dashed underline, screen-reader note and an "Inferida" note in the preview.

**Why:** Capacities-style typed objects with relations; avoid decorative tags and string concatenation.
**How to apply:** keep `patterns.md` section 6, the DS components (`EntityLink`, `EntityTrail`, `EntityPreview`, `QuestionHeader`, `Question.trails`) and the registry in sync. Never add per-entity or per-question UI files. The full entity page is approved as the destination; lists of questions per entity, filters and a graph stay as future evolution (need approval). Do not infer that the reset prototype already implements these decisions.
