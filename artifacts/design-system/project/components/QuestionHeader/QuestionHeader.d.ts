export type BadgeTone = "neutral" | "correct" | "incorrect" | "info" | "warning" | "accent";

export interface QuestionHeaderProps {
  /** Official question number as printed in the exam. */
  number: number | string;
  /** Optional position indicator (e.g. "14 / 70"). */
  position?: string;
  /** Optional subject/discipline pill label. */
  subject?: string;
  /** Exam accent color for the subject pill. */
  accentColor?: string;
  /** Optional status badge (Correta, Incorreta, Respondida, Anulada). */
  status?: { tone: BadgeTone; label: string; icon?: React.ReactNode };
}
