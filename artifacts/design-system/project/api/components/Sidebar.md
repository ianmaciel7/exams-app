# Sidebar

## Notes


Navigation pattern for selecting an exam. The preview composes `ExamRow` and keeps the active exam visible. The desktop sidebar is 320 px wide; below the 900 px breakpoint, the application presents the exam list as a full-width selection view. See `patterns.md` for the layout contract.

The preview is a composition example, not a standalone exported component. The host owns the selected exam and the transition to and from the reading view. Preserve keyboard access and a visible focus indicator, and give the navigation region an accessible name.

Preview: `components/Sidebar/preview.html`.
