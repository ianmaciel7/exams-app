export interface SwitchProps {
  /** Current toggle state. */
  checked: boolean;
  /** Called with the next boolean state on toggle. */
  onChange: (next: boolean) => void;
  /** Full desktop label and accessible name. @default "Correção automática" */
  label?: string;
  /** Short mobile label (<=900px); accessible name stays full label. @default "Auto" */
  compactLabel?: string;
  /** Disabled state. */
  disabled?: boolean;
  className?: string;
}
