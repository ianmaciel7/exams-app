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
  /** Enables the ghost scissors button (left of the letter; same icon to eliminate and restore) and right-click elimination/restoration (Spec R4). The button never selects or corrects the option. */
  onEliminate?: () => void;
  children: React.ReactNode;
}
