**Status (2026-12-03):** not the destination of an `EntityLink`. Ian confirmed that opening a related entity navigates to its full entity page (Spec v0.3). Keep this component only as reference for an approved quick-preview use; do not use it in place of the entity page.

Non-modal preview of an entity opened from an `EntityLink`: type label, name, primitive properties (static), relations (links that swap the content, with a back button), the real number of linked questions, and an "Inferida" note for inferred classifications. Desktop: popover anchored under the link, repositioned on scroll and resize. Under 900px: bottom sheet. `Escape`, the close button or an outside press close it; focus moves into it on open and returns to the trigger (except on outside press). No filters, lists or new pages.

Motion: opens with `ex-peek-in` (220ms `--ex-dur-base`, `--ex-ease-out`: 4px rise, 98% scale, fade), closes in 120ms (`--ex-ease-in`); the sheet rises 24px. Entity swaps use `ex-slide` (8px). Reduced motion removes the movement.

Preview: `components/EntityPreview/preview.html`.
