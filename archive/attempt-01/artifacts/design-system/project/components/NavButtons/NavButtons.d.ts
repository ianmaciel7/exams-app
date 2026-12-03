export interface NavButtonsProps {
  /** Whether a previous question exists (false disables Anterior at #1). @default true */
  hasPrev?: boolean;
  /** Whether a next question exists (false disables Próxima at last question). @default true */
  hasNext?: boolean;
  onPrev?: () => void;
  onNext?: () => void;
}
