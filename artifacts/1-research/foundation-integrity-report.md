# Foundation integrity report

Integrity, dependency and visual checks for [Foundation #246](https://github.com/ianmaciel7/exams-app/issues/246), run on 2026-12-04 on branch `246-foundation` at `1b6553d1` (working tree clean before the checks). `dev`, `main` and `stag` were at `a1f9650986a1dd7fa8f43ffcaae53594b11c4fe3`, locally and on `origin`. This report records evidence. It does not approve design or close the issue.

## Summary

- No baseline file was removed or altered except the research `README.md`. All runtime-managed storage of the original board (`.artifact.json`, `_agent/`, `_blobs/`, `db/`, `history/`) matches the baseline byte for byte.
- All 14 boards pass the native checker with 0 problems. All image blob references and all link-card targets resolve.
- All 1,031 rows in the layout maps match the current element positions, so the recorded layouts can be reverted.
- Open findings: four boards are too tall to fit at minimum zoom; HTML embeds render blank at overview zoom; 163 relative links inside the recovered historical docs were already broken in the baseline.

## Physical inventory: before and after

Baseline: `.foundation-backups/inventario-acervo-20261204.csv` (8,380 files). Current: a fresh SHA-256 walk of `artifacts/1-research/`. The per-file comparison is in the ignored `.foundation-backups/inventory-compare-20261204.csv`.

| Top-level path | Baseline | Current | Change |
|---|---:|---:|---|
| root files | 2 | 4 | `contest-documents-audit.md` and `research-reference-catalog.md` added; `README.md` changed |
| `_agent/` | 13 | 13 | identical |
| `_blobs/` | 302 | 302 | identical |
| `archive-recovered/` | 4,958 | 4,958 | identical |
| `boards/` | 0 | 3,950 | new: master index, 12 thematic boards, layout maps |
| `db/` | 1,084 | 1,084 | identical |
| `grok-bot/` | 33 | 33 | identical |
| `history/` | 1,988 | 1,988 | identical |
| **Total** | **8,380** | **12,332** | 0 removed, 1 changed, 3,952 added |

`project/` remains an empty directory; Git does not track it.

### Physical reorganization (owner request, 2026-12-04)

After this inventory, the owner asked that only the new organization remain. The 4,958 files of `archive-recovered/` and the 33 of `grok-bot/` were moved into `research/NN-…/`, numbered like the boards. After the move every file had the same SHA-256 as before, and both old folders are gone. [`research/01-index/move-map-20261204.csv`](research/01-index/move-map-20261204.csv) lists every old path, new path and hash, so the move can be reversed.

| Destination | Files |
|---|---:|
| `01-index/` | 16 + move map |
| `03-learning-assessment/` | 189 |
| `04-knowledge-workspace/` | 426 |
| `05-ai-native-products/` | 31 |
| `06-app-shell-navigation/` | 93 |
| `07-components-interaction/` | 62 |
| `08-visual-foundations-brand/` | 68 |
| `09-motion-animation/` | 40 |
| `10-design-systems-source-kits/` | 3,869 |
| `12-history-previews/` | 197 |

The 14 thematic-board elements that cited `archive-recovered/` paths were rewritten through the native data API, which recorded the change in each board's `history/`. `scripts/foundation-migrate.mjs` now reads `research/01-index/historical-indexes/research-final-index.json`. Paths written inside the moved historical files, and the original board's own text, still use the old layout.

## Board dependencies

Each board is an independent Open Artifact whiteboard under `boards/`, with its own `db/`, `history/`, `_agent/` and, where it holds images, `_blobs/`.

| Board | Artifact ID | Elements | Images (blobs) | HTML embeds | Inbound links |
|---|---|---:|---:|---:|---:|
| Original | `art_0mx7t708o0bf8ebfe2a515cbc` | 1,082 | 302 | 93 | 12 |
| 01 Index | `art_0mx99a9y93f0426421bc3e593` | 20 | 0 | 0 | 12 |
| 02 Contests & documents | `art_0mx9aj8kf294457020cfe9743` | 6 | 0 | 0 | 1 |
| 03 Learning & assessment | `art_0mx99c8jv2e8f91d885f09bb4` | 274 | 81 | 15 | 1 |
| 04 Knowledge & workspace | `art_0mx99wkuu88b60991bc68df6f` | 319 | 110 | 19 | 1 |
| 05 AI-native products | `art_0mx9a0ue404a10028952a6ec8` | 34 | 10 | 4 | 1 |
| 06 App shell & navigation | `art_0mx9a84a8f4c4b2e3e2ced1fb` | 10 | 0 | 3 | 1 |
| 07 Components & interaction | `art_0mx9a866nf96f1974001ce623` | 13 | 0 | 4 | 1 |
| 08 Visual foundations & brand | `art_0mx9ad3uvcf3ba4b6e39b4a1c` | 175 | 33 | 20 | 1 |
| 09 Motion & animation | `art_0mx9a88fl3191400d563ef146` | 39 | 12 | 3 | 1 |
| 10 Design systems & source kits | `art_0mx9ad5i7e26a7b045cc601c7` | 85 | 21 | 19 | 1 |
| 11 Dataviz & learning science | `art_0mx9a8aggfacb51d6b405d6f9` | 20 | 0 | 1 | 1 |
| 12 History & previews | `art_0mx9ad7a6ee477fa4ffe333ab` | 110 | 34 | 3 | 1 |
| 13 Synthesis & gaps | `art_0mx9a8wfkc023a8c9d7cd9d9b` | 47 | 1 | 2 | 1 |

- **Images.** Every `/_blob/<hash>` reference resolves to a file in the same board's `_blobs/`. No references are missing and no blobs are unreferenced. Board 08 has 34 image elements but 33 blobs, because two elements share one blob.
- **Link cards.** The boards hold 36 `open-artifact://artifact/…` links to 14 distinct targets. Every target is one of the 14 boards above, and each opened (HTTP 200) on the local service at `127.0.0.1:4800`. The index links to the original and to every thematic board. Boards 03–13 each link back to the index and the original; board 02 links only to the index.
- **Element limits.** The largest thematic board has 319 elements, within the provisional 600-element limit. The native checker still warns that the original board's 1,082 elements exceed the 800 a board displays. This is why the thematic boards exist; the original is preserved unchanged.
- **Layout reversibility.** All 1,031 rows in `boards/layout-maps/*.csv` match the current `x`/`y` of their elements. `scripts/foundation-relayout.mjs … revert` would therefore find every element at its expected position. The board 03 heading move (`e633`) was recorded only in the ignored backups; it is now tracked in `03-learning-assessment-heading.csv`.

## Native checks

`open-artifact … artifact {"action":"call","name":"check"}` (Open Artifact 0.17.0) on `open-artifact://artifact/<id>`:

- 13 thematic and index boards: 0 problems, 0 findings each.
- Original board: 0 problems, and the 800-element warning above.
- `node --test scripts/foundation-migrate.test.mjs`: 3 of 3 pass.

## Visual review

I opened every board in a 1600 × 1000 browser viewport on the local service and recorded the opening view. The screenshots are in the ignored `.foundation-backups/screenshots-20261204-overview/`, which holds 14 images. Each board reopened with its stored layout. Browsing writes viewer state to `_agent/view-context.json`; those writes were reverted so that this report changes no runtime files.

| Content extent | Boards | Observation |
|---|---|---|
| Readable on opening | 01, 02 | Opens at 50% and 100%. |
| Fits in one view | 05, 06, 07, 09, 11, 12, 13 | Opens at 5–12% zoom; headings and groups visible, body text unreadable at that zoom. |
| Taller than minimum zoom allows | 03 (21,360 × 44,537), 04 (21,880 × 59,076), 08 (21,660 × 26,754), 10 (21,740 × 30,340) | At the 5% minimum zoom the board cannot be seen whole. The view opens part-way down board 03 and board 10, with the heading off screen. |

- **HTML embeds.** At overview zoom, HTML embeds draw as blank white panels on boards 06, 07, 10 and 13. At 9% on board 06, two of three embeds rendered and `e832` stayed blank. On board 11 the embed rendered. Whether this is level-of-detail behavior or a content problem needs a detail-zoom check of each embed.
- **Layout hints.** The viewer reported "sticking out" hints (content extending past its section) on 10 boards (all except 01, 02 and 06), and one "words covered" hint on board 03 and one "cut off" hint on board 12. The hint list is capped per view, so these are samples, not totals.
- **Not verified:** detail-level legibility of every section, export (PDF/PNG) of any board, and touch or keyboard navigation.

## Documentation links and commands

- Project-authored Markdown (`README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `artifacts/1-research/README.md`, `boards/README.md`, `research-reference-catalog.md`, `.serena/memories/MEMORY.md`): 17 relative links, none broken. The 34 external links were not fetched.
- Recovered historical docs (formerly under `archive-recovered/` and `grok-bot/`, now in `research/`): 163 of 321 relative links point to files that are absent, in 26 files (98 in `obsidian-deep`). These files are unchanged from the baseline, so the links were already broken; they reflect a partial recovery, not a regression. The list is in the ignored `.foundation-backups/archive-broken-relative-links-20261204.csv`.
- Fixed in this change: two commands in `scripts/README.md` had lost their leading `` `n`` (a PowerShell escape had turned it into a line break), and `boards/README.md` had two artifact IDs whose leading `a` had become a control character.
- `foundation-layout.mjs` and `foundation-relayout.mjs` crash with a Node path error when run without arguments, instead of printing usage. Both scripts, and the checker helper, hard-code the Open Artifact 0.17.0 CLI path inside the Codex plugin cache. The relayout script needs the `open-artifact://artifact/<id>` URL form; the `http://127.0.0.1:4800/a/<id>` form returns `not_found`.

## Remaining work

1. Owner visual review at detail zoom of each board, including the blank HTML embeds and the four oversized boards, which need a second layout pass or a split.
2. Export test for at least one board.
3. ~~Owner decision on the original board~~ Resolved 2026-12-04: the original board was retired and archived (see the section below); nothing was deleted without proof of coverage.
4. Project fields Priority, Stage, Size and Approval, which need configuration by the owner.
5. Contest-document gaps listed in [contest-documents-audit.md](contest-documents-audit.md).

## Retirement of the original board (2026-12-04)

The owner asked that the repository hold only the new organization without losing any data. The original board `art_0mx7t708o0bf8ebfe2a515cbc` was checked against the thematic boards before anything was removed from the root:

| Item | Original | Result |
| --- | --- | --- |
| Elements (`db/elements`) | 1,082 | 1,082 of 1,082 present by ID in the thematic boards: 20 identical, 1,024 identical except position/size, 38 differing only in arrow defaults, text wrap or path strings rewritten for `research/`. 0 missing. |
| Images (`_blobs/`) | 302 | 302 of 302 present by SHA-256 and by file name in the boards' `_blobs/`. 0 missing. Root folder removed (still in Git history). |
| Board metadata, order, inks (`db/board`) | 2 files | Not copied to any board, so archived verbatim. |
| History (`history/`) | 1 index + 1,987 objects | Not copied to any board, so archived verbatim. |
| Agent state (`_agent/`) | 13 files | Not copied to any board, so archived verbatim. |
| Manifest | `.artifact.json` | Archived as `manifest.json`. |

Archived items were moved with `git mv` (3,086 renames, all 100% similar, so bytes are unchanged) into `research/01-index/original-board/`, together with `element-coverage.csv` and `blob-coverage.csv`. The 12 link cards that opened the original board (11 `e1086` cards and `e4` in board 01) were removed from the live boards and from each board's element order; their earlier versions remain in each board's `history/`. The rule in `AGENTS.md` that required preserving the original board was replaced by a rule to keep the archive. `scripts/foundation-migrate.mjs` now reads the archived elements and finds images in the boards; its 3 tests pass. The checker was not run here because the Open Artifact runtime is not available in this environment, so the boards still need the native checker locally. Retired `.foundation-backups` ZIP and inventories (local, ignored by Git) still describe the pre-move layout.
