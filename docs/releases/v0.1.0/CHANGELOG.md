# Changelog — Release v0.1.0

All notable changes to the release design lifecycle, artifacts, and documentation are recorded here.

## [Unreleased] — 2026-11-30

### Changed
- Reorganized the design and release lifecycle into the 17-stage Release-based UX/UI & Brand Design Lifecycle adhering to the principle "Open Artifact First, Markdown Complementary".
- Relocated and reindexed all active release artifacts to prevent collision and establish logical sequence:
  - `02-product` moved to `01-product` (Product Specification).
  - `03-information-architecture` moved to `05-information-architecture` (Information Architecture Map).
  - `04-screen-inventory` moved to `06-screen-inventory` (Screen Inventory and State Matrix).
  - `05-user-flows` moved to `07-user-flows` (User Flow Diagrams).
  - `06-sketch` moved to `08-sketch` (Structural Sketches).
  - `07-low-fidelity-wireframe` moved to `09-low-fidelity-wireframe` (Low-Fidelity Wireframes).
  - `08-mid-fidelity-wireframe` moved to `10-mid-fidelity-wireframe` (Mid-Fidelity Wireframes).
  - `09-high-fidelity-wireframe` moved to `11-high-fidelity-wireframe` (High-Fidelity Wireframes).
  - `01-design-system` moved to `12-design-system` (Design System tokens and component studies).
- Created stage documentation for all unstarted lifecycle stages without initializing empty native artifacts:
  - `02-brand-strategy` (Brand Strategy and Brand Brief).
  - `03-brand-exploration` (Brand Concepts and Visual Directions).
  - `04-brand-system` (Brand System Guidelines and Assets).
  - `13-motion-design` (Motion Design Studies and Specifications).
  - `14-mockup` (Visual Mockups and Design Handoff).
  - `15-pages` (Structured Page Layouts).
  - `16-interactive-prototype` (Functional Interactive Prototype).
  - `17-usability-testing` (Usability Testing Report and Severity Matrix).
- Created `manifest.json` as the canonical stage registry tracking artifact types, dependencies, paths, and validation references.
- Updated `current-state.json`, board catalog, synchronization scripts, and test suites across the repository.
