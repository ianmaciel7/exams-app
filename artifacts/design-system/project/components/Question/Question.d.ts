export interface QuestionOption {
  /** Alternative letter (A–E). */
  key: string;
  text: string;
  /** Optional image inside the alternative. */
  image?: string;
  state?: "idle" | "selected" | "correct" | "incorrect" | "eliminated" | "disabled";
  disabled?: boolean;
}
export interface QuestionTable { caption?: string; rows: string[][] }
export interface QuestionFeedback { status: "correct" | "incorrect" | "recorded" | "annulled"; description?: string }
export interface QuestionProps {
  /** DOM id (used by the navigator to scroll to the exact question). */
  id?: string;
  /** Official question number as printed in the exam. */
  number: number | string;
  /** Position indicator (e.g. "14 / 70"). */
  position?: string;
  subject?: string;
  accentColor?: string;
  status?: { tone: "neutral" | "correct" | "incorrect" | "info" | "warning" | "accent"; label: string; icon?: React.ReactNode };
  /** Topic and subtopic (e.g. "Assunto › Subassunto"). */
  topic?: string;
  /** Metadata that differs from the exam-level metadata (year, banca, órgão, cargo, prova). */
  meta?: string;
  /** Stable question id. */
  uid?: string;
  /** Base text and its images, expanded by default. */
  support?: { text: string; images?: string[] } | null;
  text: string;
  images?: string[];
  tables?: QuestionTable[];
  annulled?: boolean;
  options: QuestionOption[];
  onPick?: (key: string) => void;
  /** Scissors and right-click elimination/restoration. */
  onEliminate?: (key: string) => void;
  canRespond?: boolean;
  respondDisabled?: boolean;
  onRespond?: () => void;
  canRedo?: boolean;
  onRedo?: () => void;
  statsOpen?: boolean;
  onToggleStats?: () => void;
  stats?: { k: string; v: string }[];
  feedback?: QuestionFeedback | null;
  /** Marks the question that receives keyboard shortcuts. */
  focused?: boolean;
  onFocusQuestion?: () => void;
}
