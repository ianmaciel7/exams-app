# Foundation automation

`foundation-migrate.mjs` inventories the collection and copies explicitly mapped sections with native Open Artifact writes. Presets are `qconcursos`, `learning`, `knowledge`, `ai`, `shell`, `components`, `brand`, `motion`, `kits`, `science`, `history` and `synthesis`. Connected arrows are included when both endpoints are present in the destination or batch; historical titles and two unindexed panels are included in the appropriate presets.

- `node scripts/foundation-migrate.mjs inventory`: write paths, sizes and SHA-256 values to `.foundation-backups/inventory-current.json`.
- `node scripts/foundation-migrate.mjs plan [preset]`: compare the selected source IDs against the target and write a local report. Default preset: `qconcursos`.
- `node scripts/foundation-migrate.mjs apply [preset]`: verify the baseline backup, upload images, copy pending elements, compare data, update order and run the checker. Conflicts stop the operation.
- `node --test scripts/foundation-migrate.test.mjs`: test coordinate transformations, resume/conflict handling and connected arrows.

Node.js and the local Open Artifact runtime are required. `OPEN_ARTIFACT_CLI` may override the path to `open-artifact.mjs`; `FOUNDATION_TARGET` selects an isolated test artifact. Reports are separated by target ID and ignored by Git with the local backups.

The script does not delete, move or deduplicate originals. A failure after image upload can leave unreferenced assets in the destination; it does not remove them automatically. Checker success does not replace visual review, document audits, license verification or owner approval.

- `node scripts/foundation-relayout.mjs <map.csv> <artifact-url> apply|revert`: set element coordinates from a map of old and new positions. It skips any element whose current position differs from the expected one, so user edits are not overwritten. Pass the artifact as `open-artifact://artifact/<id>`; the local `http://127.0.0.1:4800/a/<id>` form is not accepted.

- `node scripts/foundation-layout.mjs <board-dir> <out.csv> [maxRowWidth] [gap]`: read-only planner that writes a position map for `foundation-relayout.mjs`.

Both layout scripts expect all arguments and do not print usage. Unlike the migration script, they ignore `OPEN_ARTIFACT_CLI` and always use the Open Artifact 0.17.0 CLI in the Codex plugin cache under the home directory.
