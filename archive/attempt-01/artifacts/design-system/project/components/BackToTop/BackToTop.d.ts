export interface BackToTopProps {
  /** Active scroll container: CSS selector (e.g. "#exstage"), HTMLElement, or React ref. Defaults to window. */
  target?: string | HTMLElement | React.RefObject<HTMLElement> | null;
  /** Vertical scroll offset in px before the button becomes visible. @default 320 */
  threshold?: number;
  /** Tooltip (title) and accessible name (aria-label). @default "Voltar ao topo" */
  label?: string;
  className?: string;
  /** Optional callback invoked after scrolling to the top. */
  onClick?: () => void;
}
