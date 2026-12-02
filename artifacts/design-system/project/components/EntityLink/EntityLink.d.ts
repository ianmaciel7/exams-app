export interface EntityLinkProps {
  /** Opens the entity preview. Without it the value renders as static text, never styled as a link. Receives the trigger element. */
  onOpen?: (trigger: HTMLElement) => void;
  /** Classification inferred by the app, not official: dashed underline and a screen-reader note. */
  inferred?: boolean;
  /** Reflects whether the preview opened by this link is showing (aria-expanded). */
  expanded?: boolean;
  children: React.ReactNode;
}
