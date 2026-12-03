export interface IconButtonProps {
  /** Non-empty accessible name describing the action. */
  label: string;
  /** Decorative icon; hidden from assistive technology. */
  children: React.ReactNode;
  /** Size preset. @default "md" */
  size?: "md" | "sm";
  disabled?: boolean;
  pressed?: boolean;
  expanded?: boolean;
  className?: string;
  onClick?: () => void;
}
