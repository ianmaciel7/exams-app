# SidebarToggle

Persistent shell control (`ExamsUI.SidebarToggle`) that collapses the wide sidebar to the rail and expands it again. Icon-only `panel-left` button with the accessible name "Sidebar", `aria-expanded`, and a contextual `Tooltip` ("Recolher sidebar" / "Mostrar sidebar"). Rendered by `TopBar` in a fixed slot when `onToggleSidebar` is given; not applicable below `1280px`, where the layout decides the sidebar.
