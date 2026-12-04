# Contest documents audit (DATAPREV 2026 and PPSA 2025)

Status: **metadata-only audit, 2026-12-04.** No PDF is stored in this repository. The detailed per-file report (paths, SHA-256, pages, classification) is local and ignored by Git: `.foundation-backups/auditoria-pdf-20261204.csv`, produced by `.foundation-backups/audit_pdf.py` from `.foundation-backups/inventario-pdf-20261204.csv`.

## Method and limits

- Source: a local package supplied by the owner (`references-exams`), 177 PDFs.
- Verified: every file starts with the `%PDF-` header; `pdfinfo` previously opened all files (8,962 pages); SHA-256 values are distinct within the set (no duplicate groups).
- Classification uses **file names and folders only**. No PDF text extraction tool (`pdftotext`, `pypdf`, etc.) is available in the current environment, and none was installed. Page content, role, edition, official origin and key correspondence are therefore **not verified**.
- Official origin, licence/rights and privacy are `UNVERIFIED` for every file.

## Counts by contest and name-based class

| Class | DATAPREV 2026 | PPSA 2025 |
|---|---:|---:|
| Notices (edital, annexes) | 6 | 8 |
| Rectifications | 1 | 7 |
| Exam booklets / exam matrices | 41 | 11 |
| Answer keys (name contains "gabarito") | 2 | 1 (appeal result only) |
| Objective-exam results | 1 | 1 |
| Discursive-exam results | 0 | 5 |
| Final results | 0 | 7 |
| Appeal results | 0 | 8 |
| Exemption / registration lists | 6 | 7 |
| Affirmative-action / assessment panels | 10 | 9 |
| Communications, publications | 3 | 6 |
| Role-level pages and unclassified | 4 | 33 |
| **Total** | **74** | **103** |

## Findings and gaps

1. **DATAPREV booklets:** 41 booklets (tipo 1–4) across role codes CNS001, CNS002, CNS004–CNS013 plus Desenvolvimento de Software; CNS003 is absent from the set (not necessarily a gap in the contest; unconfirmed).
2. **DATAPREV keys:** two consolidated files, preliminary (22 pages) and final (21 pages), not one per role/type. Matching each booklet type to key rows needs content reading.
3. **PPSA keys:** no answer-key file was found under the names used by the original handoff (`idcap-2025-ppsa-...-prova.pdf`/`-gabarito.pdf`). The 11 `prova-matriz` files are exam matrices, not question booklets. PPSA objective booklets with matching keys are **missing or unidentified** in this package.
4. **Unidentified files:** `ppsa-2025-nao-identificado-01/02` and `ppsa-2025-perguntas-candidatos` need identification before use.
5. **Privacy:** 68 files have names suggesting results, candidate lists, exemption or panel outcomes, or convocations. They may contain personal data. Do not publish or copy them to this public repository; review each before any use. No answer sheets were identified by name, but contents were not inspected.
6. **Rights:** third-party documents; licence or permission to redistribute has not been established.

## Next steps (not done)

- Obtain a PDF text extraction tool with owner approval, then verify title, role, edition, date and key correspondence per file.
- Confirm official origin from the organizer or board portals; record URL and retrieval date per file.
- Decide private storage for the PDFs; keep only manifests (name, hash, pages, status) in the public tab 02.
