export interface ExamRowProps {
  /** Exam title. */
  title: string;
  /** One-line metadata (position · board · question count). */
  meta?: string;
  /** Exam mark color. @default "var(--ex-violet)" */
  color?: string;
  /** Progress ratio from 0 to 1; draws the thin progress bar. */
  progress?: number;
  /** Text form of the progress, also appended to the accessible name. */
  progressLabel?: string;
  /** Active/selected row state. */
  selected?: boolean;
  onClick?: () => void;
}
