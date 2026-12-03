import type { IconName } from "../Icon/Icon";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "icon";

export interface ButtonProps {
  /** Visual hierarchy variant. @default "secondary" */
  variant?: ButtonVariant;
  /** Semantic icon before the label (decorative, aria-hidden). */
  leadingIcon?: IconName;
  /** Semantic icon after the label (decorative, aria-hidden). */
  trailingIcon?: IconName;
  /** Size preset (44px min height on mobile <=900px). @default "md" */
  size?: "md" | "sm";
  /** Disabled state. */
  disabled?: boolean;
  /** Accessible name (required for icon variant). */
  ariaLabel?: string;
  /** Toggle pressed state. */
  pressed?: boolean;
  /** Disclosure expanded state. */
  expanded?: boolean;
  className?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}
