export interface ProgressSummaryProps {
  /** Total questions in the exam (including annulled). */
  total: number;
  /** Count of unique questions whose latest confirmed attempt is correct. */
  correct: number;
  /** Count of unique questions whose latest confirmed attempt is incorrect. */
  incorrect: number;
  /** Count of unique questions recorded without an official answer key. @default 0 */
  recorded?: number;
  /** Count of annulled questions (excluded from denominators per Spec R8). @default 0 */
  annulled?: number;
}
