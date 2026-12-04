# Contest documents audit (DATAPREV 2026 and PPSA 2025)

Status: **filename classification plus sampled text extraction, 2026-12-04.** No PDF is stored in this repository. Per-file reports are local and ignored by Git: `.foundation-backups/auditoria-pdf-20261204.csv` (names, hashes, pages, classes) and `.foundation-backups/auditoria-pdf-conteudo-20261204.csv` (first-page snippet, sampled-page text check). They were produced by `audit_pdf.py` and `audit_pdf_content.py` in the same folder.

## Method and limits

- Source: a local package supplied by the owner (`references-exams`), 177 PDFs.
- Verified: every file starts with the `%PDF-` header and opens with `pypdf` 7.2.0 (installed for this audit with owner approval); none is encrypted; SHA-256 values are distinct (no duplicate groups); 8,962 pages in total.
- Text was extracted from three sampled pages per file (first, middle, last). Classification combines file names and the first-page text. Full-page reading, role-by-role booklet checks and signature checks were **not** performed.
- Official origin and licence/rights remain `UNVERIFIED` for every file.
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

1. **DATAPREV booklets and keys match in number.** The final answer key (21 pages, applied on 2026-10-11) has 41 role-and-type blocks across 13 specializations: Administração e Governança, Advocacia, Analista de Processamento, Análise de Negócio de TI, Arquitetura/Engenharia e Sustentação Tecnológica, Comunicação Social, Contabilidade, Desenvolvimento de Software, Engenharia, Gestão Econômico-Financeira, Gestão de Serviços de TIC, Inteligência da Informação and Segurança Cibernética e Proteção de Dados. The set holds 41 booklets (type 1–4). The Desenvolvimento de Software files carry no `cns` code in their names; this is probably CNS003 but is inferred, not verified. The preliminary key (22 pages) uses a different layout and was not parsed; block-by-block answer comparison is not done.
2. **DATAPREV edital gap:** the original opening notice (`Edital_Dataprev_2026_Desenvolvimento_de_Software.pdf` in the issue) is not in this package. Present: first-rectification extract, second rectification (2026-10-29) and four convocation notices (2026-11-18).
3. **PPSA keys and booklets:** no standalone answer-key file or objective booklet was found. The only "gabarito" file is a one-page appeals result. The 11 `prova-matriz` files are exam matrices. The `idcap-2025-ppsa-...-prova/-gabarito` files from the issue are not in this package. Missing.
4. **Previously unidentified PPSA files:** `nao-identificado-01` is the 3rd rectification of Edital de Abertura Nº 001/2025; `nao-identificado-02` is the opening notice (Edital Nº 001/2025, 2025-01-23); `perguntas-candidatos` is an FAQ document. Their names should be corrected in any manifest.
5. **Sampled-text check:** in all 41 DATAPREV booklets one of the three sampled pages has almost no extractable text (blank or image-only page); not investigated further.
6. **Privacy:** 68 files have names suggesting results, candidate lists, exemption or panel outcomes, or convocations; they may contain personal data. One file had a CPF-like pattern on a sampled page (`ppsa-2025-edital-de-retificacao-no-2-dou.pdf`, an official gazette notice; likely an official's identifier, unreviewed). Do not publish or copy these PDFs to this repository. No answer sheets were identified, but not every page was read.
7. **Rights:** third-party documents; permission to redistribute has not been established.

## Next steps (not done)

- Confirm official origin from organizer or gazette portals; record URL and retrieval date per file.
- Compare each DATAPREV booklet type with its key block and the preliminary key; locate the missing PPSA booklets and keys.
- Decide private storage for the PDFs; keep only manifests (name, hash, pages, status) in the public tab 02.
