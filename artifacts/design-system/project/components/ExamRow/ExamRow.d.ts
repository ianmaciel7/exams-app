export type ExamShape = "dot" | "blob" | "drop" | "cloud" | "square";

export interface ExamRowProps {
  /** Exam title (also used as Avatar seed). */
  title: string;
  /** One-line metadata (position · board · question count). */
  meta?: string;
  /** Avatar silhouette shape. @default "dot" */
  shape?: ExamShape;
  /** Avatar solid token color. @default "#8b5cf6" */
  color?: string;
  /** Active/selected row state. */
  selected?: boolean;
  onClick?: () => void;
}
