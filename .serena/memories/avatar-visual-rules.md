---
name: avatar-visual-rules
description: Strict flat visual fidelity rules for the Exams App avatar character across all artifacts
metadata:
  type: project
---

The Exams App avatar character (`dot`, `blob`, `drop`, `cloud`, `square`) must stay 100% visually consistent with `artifacts/design-system/project/components/bundle.js`, `components/AnimatedBrand/preview.html`, `components/ShapeMorph/preview.html`, and `components/AnimatedCharacter/preview.html` (all under `project/`) across every artifact (Design System, Prototype, Motion, Brand Exploration):

- **100% flat solid fill:** one vivid token color (`#8b5cf6`, `#3b8cf5`, `#22c55e`, `#f97316`, `#14b8a6`, `#ec4899`).
- **Exact eyes:** two slanted white ellipses (`rx="2.8" ry="4"`, `fill="#ffffff"`, `rotate(-12°)`), positioned at `(18, 22)` and `(30, 21)` in the `0 0 48 48` viewBox (or exact `SH` coordinates in `bundle.js`).
- **Forbidden additions:** never add glossy/specular forehead highlights, gradients, 3D shading, ground/drop shadow ovals, borders/outlines, mouths, or limbs.
- **Why (Ian, 2026-12-01):** Adding a glossy highlight or ground shadow breaks brand consistency with the flat geometric character used in the rest of the project.
