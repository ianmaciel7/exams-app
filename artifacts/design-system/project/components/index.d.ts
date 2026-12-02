export type ExamShape = "dot" | "blob" | "drop" | "cloud" | "square";
export type ThemeMode = "light" | "dark";

export interface AnimatedCharacterProps {
  /** Solid token color fill. @default "#8b5cf6" */
  color?: string;
  /** Silhouette shape. @default "dot" */
  shape?: ExamShape;
  /** Size in px (defaults to 40px via .ex-av). */
  size?: number;
  /** Deterministic seed for procedural blink/gaze/idle behavior. */
  seed?: string | number;
  /** Compact mode (under 48px: smaller gaze reach, no tilt/hop/expressions). */
  compact?: boolean;
  /** Static pose (reduced motion). */
  static?: boolean;
  /** Trigger squash-and-stretch on click. */
  interactive?: boolean;
  className?: string;
  onClick?: () => void;
}
/** @deprecated Use AnimatedCharacterProps. */
export type AvatarProps = AnimatedCharacterProps;
export interface ExamMarkProps { color?: string; size?: number; className?: string }
export type ButtonVariant = "primary" | "secondary" | "ghost" | "icon";
export type BadgeTone = "neutral" | "correct" | "incorrect" | "info" | "warning" | "accent";
export interface ButtonProps { variant?: ButtonVariant; size?: "md" | "sm"; disabled?: boolean; ariaLabel?: string; pressed?: boolean; expanded?: boolean; className?: string; onClick?: () => void; children?: React.ReactNode }
export interface SwitchProps { checked: boolean; onChange: (next: boolean) => void; label?: string; compactLabel?: string; disabled?: boolean; className?: string }
export interface BadgeProps { tone?: BadgeTone; accentColor?: string; icon?: React.ReactNode; className?: string; children?: React.ReactNode }
export interface ExamRowProps { title: string; meta?: string; shape?: ExamShape; color?: string; selected?: boolean; onClick?: () => void }
export type FeedbackStatus = "correct" | "incorrect" | "recorded" | "annulled";
export type QuestionCellStatus = "unanswered" | "correct" | "incorrect" | "recorded" | "annulled";
export interface OptionProps { letter: string; state?: "idle" | "selected" | "correct" | "incorrect" | "eliminated" | "disabled"; selected?: boolean; disabled?: boolean; onClick?: () => void; onEliminate?: () => void; children: React.ReactNode }
export interface AnswerFeedbackProps { status: FeedbackStatus; title?: string; description?: string; officialKey?: string }
export interface QuestionNavigatorProps { total: number; current: number; statuses?: Record<number, QuestionCellStatus>; onSelect?: (num: number) => void; onClose?: () => void }
export interface ProgressSummaryProps { total: number; correct: number; incorrect: number; recorded?: number; annulled?: number }
export type EntityType = "concurso" | "prova" | "banca" | "orgao" | "cargo" | "especialidade" | "disciplina" | "assunto" | "subassunto";
export interface EntityRef { id: string; type: EntityType; label: string; inferred?: boolean; sep?: "›" | "·"; linked?: boolean }
export interface EntityPreviewModel { id: string; type: EntityType; name: string; subtitle?: string; props?: { label: string; value: string }[]; relations?: { label: string; items: { id: string; type: string; label: string; inferred?: boolean }[] }[]; count?: number; countLabel?: string; inferred?: boolean; inferredNote?: string }
export interface EntityLinkProps { onOpen?: (trigger: HTMLElement) => void; inferred?: boolean; expanded?: boolean; children: React.ReactNode }
export interface EntityTrailProps { label: string; items: EntityRef[]; openId?: string; onOpen?: (item: EntityRef, trigger: HTMLElement) => void }
export interface EntityPreviewProps { entity: EntityPreviewModel | null; anchor: HTMLElement | null; onOpen?: (id: string) => void; onBack?: () => void; backLabel?: string; onClose?: (why: string) => void }
export interface QuestionHeaderProps { number: number | string; position?: string; status?: { tone: BadgeTone; label: string; icon?: React.ReactNode }; trails?: { label: string; items: EntityRef[] }[]; resolveEntity?: (id: string) => EntityPreviewModel | null; /** @deprecated */ subject?: string; /** @deprecated */ accentColor?: string }
