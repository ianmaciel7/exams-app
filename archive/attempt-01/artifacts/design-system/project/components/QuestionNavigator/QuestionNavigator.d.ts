export type QuestionCellStatus = "unanswered" | "correct" | "incorrect" | "recorded" | "annulled";

export interface QuestionNavigatorProps {
  /** Total number of questions in the exam (e.g. 70 or 60). */
  total: number;
  /** Currently active question number (1-based). */
  current: number;
  /** Map of question number -> last confirmed status (preserved across Refazer until new confirmation). */
  statuses?: Record<number, QuestionCellStatus>;
  /** Called when the user clicks a cell or submits the numeric jump input. */
  onSelect?: (num: number) => void;
  /** Called when pressing Escape to close the navigator and return focus to its trigger. */
  onClose?: () => void;
}
