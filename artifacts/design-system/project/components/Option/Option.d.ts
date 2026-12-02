export interface OptionProps {
  /** Alternative letter (A–E). */
  letter: string;
  /** Visual/domain state. @default "idle" */
  state?: "idle" | "selected" | "correct" | "incorrect" | "eliminated" | "disabled";
  /** Shorthand for state="selected". */
  selected?: boolean;
  /** Locks selection and elimination after confirmation. */
  disabled?: boolean;
  onClick?: () => void;
  /** Enables explicit X button and right-click elimination/restoration (Spec R4). */
  onEliminate?: () => void;
  children: React.ReactNode;
}
