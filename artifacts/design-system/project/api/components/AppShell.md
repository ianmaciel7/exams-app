# AppShell

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `phone?` | `boolean` |  |  |
| `reading?` | `boolean` |  |  |
| `width?` | `string \| number` |  |  |
| `height?` | `string \| number` |  |  |
| `sidebar?` | `React.ReactNode` |  |  |
| `className?` | `string` |  |  |
| `children?` | `React.ReactNode` |  |  |

## Notes


Application layout shell (`ExamsUI.AppShell`): composes a 320 px desktop `Sidebar` and a fluid reading column, switching to a slide-in mobile reading view below 900 px (or when `phone` is true). See `patterns.md` and `tokens.css`.

Preview: `components/AppShell/preview.html`.
