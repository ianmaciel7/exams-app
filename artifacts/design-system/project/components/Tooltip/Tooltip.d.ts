export interface TooltipProps {
  /** A single native focusable HTML element, such as a button or link. */
  children: React.ReactElement;
  /** Short supplemental text; never the trigger's only accessible name. */
  content: string;
}
