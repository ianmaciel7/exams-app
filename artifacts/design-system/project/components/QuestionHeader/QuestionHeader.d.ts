import type { EntityRef } from "../EntityTrail/EntityTrail";
import type { EntityPreviewModel } from "../EntityPreview/EntityPreview";
export type BadgeTone = "neutral" | "correct" | "incorrect" | "info" | "warning" | "accent";

export interface QuestionHeaderProps {
  /** Official question number as printed in the exam (a primitive property, static text). */
  number: number | string;
  /** Optional position indicator (e.g. "14 / 70"). */
  position?: string;
  /** Optional status badge (Correta, Incorreta, Respondida, Anulada). */
  status?: { tone: BadgeTone; label: string; icon?: React.ReactNode };
  /** Related-object trails, one row each (exam context; discipline > topic > subtopic). Items render as links only when resolveEntity returns a destination. */
  trails?: { label: string; items: EntityRef[] }[];
  /** Returns the preview model for an entity id, or null when there is no destination. */
  resolveEntity?: (id: string) => EntityPreviewModel | null;
  /** @deprecated Legacy discipline pill, used only when `trails` is absent. */
  subject?: string;
  /** @deprecated Legacy accent for `subject`. */
  accentColor?: string;
}
