# ThemeToggle

`const { ThemeToggle } = window.ExamsUI;`

~~~jsx
<ExamsUI.ThemeToggle />
~~~

~~~html
<x-import component-from-global-scope="ExamsUI.ThemeToggle"></x-import>
~~~

## Declaration

```ts
export interface ThemeToggleProps {}
```

## Notes

Icon button that switches light and dark. The sun's rays fold away and the moon slides in with a spring; the new theme is revealed as a circle growing from the button (View Transitions API), with a 380ms color cross-fade as fallback and no animation under reduced motion. Behavior: `ExamsUI.setTheme('dark'|'light', buttonEl)` sets `data-theme` on <html> and stores it in localStorage (try/catch); with no stored choice the system setting applies. `aria-pressed` is true in dark. Dark values live in tokens.json (Dark theme), inspired by the dark Grok Bot reference.

Preview: `components/ThemeToggle/preview.html`.
