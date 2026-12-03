export type FeedbackStatus = "correct" | "incorrect" | "recorded" | "annulled";

export interface AnswerFeedbackProps {
  /** Post-confirmation outcome state. */
  status: FeedbackStatus;
  /** Optional custom heading. */
  title?: string;
  /** Optional explanation or provenance message. */
  description?: string;
  /** Official answer key letter revealed only after confirmation. */
  officialKey?: string;
}
