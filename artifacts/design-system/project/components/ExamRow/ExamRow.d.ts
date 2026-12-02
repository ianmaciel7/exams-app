export type ExamShape = "dot" | "blob" | "drop" | "cloud" | "square";

export interface ExamRowProps {
  /** Exam title. */
  title: string;
  /** One-line metadata (position · board · question count). */
  meta?: string;
  /** @deprecated Retained for compatibility; ExamMark has a fixed silhouette. */
  shape?: ExamShape;
  /** Exam mark color. @default "var(--ex-violet)" */
  color?: string;
  /** Active/selected row state. */
  selected?: boolean;
  onClick?: () => void;
}
