# AppShell

## Declaration

```ts
export type { AppShellProps } from "../index";
```

## Notes


Application layout shell (`ExamsUI.AppShell`): composes a 320 px desktop `Sidebar` and a fluid reading column, switching to a slide-in mobile reading view below 900 px (or when `phone` is true). On wide screens the approved structure has three regions: navigation (`Sidebar`), reading, and a supporting pane (`SupportingPane`), per Spec v0.3. See `patterns.md` and `tokens.css`.

Preview: `components/AppShell/preview.html`.
