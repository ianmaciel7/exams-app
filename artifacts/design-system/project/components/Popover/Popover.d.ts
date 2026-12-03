export interface PopoverProps {
  /** Visible text for the trigger button. */
  trigger: string;
  /** Accessible name for the non-modal dialog. */
  label: string;
  /** Contextual content; its actions are supplied by the consumer. */
  children: React.ReactNode;
  /** Optional class on the trigger. */
  className?: string;
}
