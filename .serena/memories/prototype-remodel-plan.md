---
name: prototype-remodel-plan
description: Approved plan (2026-12-03) to remodel the prototype layout: three-pane shell, supporting pane, new Question/Option, DS token additions; five decisions by Ian
metadata:
  type: project
---

Ian rejected the visual/layout quality of the prototype (2026-12-03) and approved a full remodel. Full plan with before and after-idea captures: Claude Doc "Prototype Remodel Plan" (https://claude.ai/artifact/Sz427aUTB7ipAZcmNzTia4). This file is the repo mirror of the decisions.

**Decisions (Ian, 2026-12-03)**
1. Right side = full supporting pane (not a second navigation): Progress ring, question grid (replaces the Questões modal on desktop), "This question" stats (replaces the per-card Estatísticas button), entity preview, preferences (Auto-check switch).
2. Exam metadata stays repeated on every question (nine entities kept), shown as one quiet line plus a collapsible exam-context trail. No "exam header once".
3. Options: outline rows (hairline border, 28 px letter circle, min height 52 px, selected = 2 px ink border). Scissors stay on the left.
4. Tablet (768–1023 px): sidebar rail plus slide-over pane. Phone (below 768 px): bottom sheet plus a floating dock.
5. Start screen = "continue where you left off" (last exam, page, progress), not a second list.

**Layout contract:** 1280+ sidebar 280 | reading column max 720 | pane 320; 1024–1279 rail 64 + inline pane; 768–1023 rail + slide-over pane; below 768 single column.

**Phases:** 0 tokens (done in the first PR), 1 shell, 2 Question/Option/top bar, 3 pane content, 4 phone/tablet/start screen, 5 Motion and polish, 6 review with captures. Motion: only existing DS tokens, transform and opacity, reduced-motion fallbacks. Every element comes from the DS.

**Correction to the Doc's diagnosis:** the DS already had a type scale (`--text-*`), shadows and layout tokens; components just did not use them (hardcoded px). Phase 0 added `--ex-line-strong`, `--ex-scrim`, `--ex-shadow-3`, `--ex-pane-w`, `--ex-rail-w`, `--ex-topbar-h`, `--ex-bp-rail`, `--ex-bp-wide`, `--text-option`, `--text-overline`, stem 17/28, sidebar 280, content max 720, mobile breakpoint 768.

Related: [[question-list-pagination]], [[question-relations]], [[repo-state]].
