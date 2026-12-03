# AppShell

## Notes


Application layout composition: an exam navigation sidebar and a centered, fluid reading area. The design contract specifies a 320 px desktop sidebar, reading content up to 760 px, and a full-width exam-selection view below 900 px. See `patterns.md` and `tokens.css`.

The compact preview illustrates the relationship between the two regions; it uses a smaller sidebar and a 600 px breakpoint to fit the editor card and is not a production-responsive implementation. It is a composition example, not a standalone exported component. The host owns navigation, mobile view transitions, focus restoration, and the content inside each region.

Preview: `components/AppShell/preview.html`.
