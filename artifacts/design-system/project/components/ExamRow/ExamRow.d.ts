export interface ExamRowProps {
  /** Exam title. */
  title: string;
  /** One-line metadata (position · board · question count). */
  meta?: string;
  /** Exam mark color. @default "var(--ex-violet)" */
  color?: string;
  /** Active/selected row state. */
  selected?: boolean;
  onClick?: () => void;
}
