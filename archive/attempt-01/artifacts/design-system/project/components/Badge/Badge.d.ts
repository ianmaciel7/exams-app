export type BadgeTone = "neutral" | "correct" | "incorrect" | "info" | "warning" | "accent";

export interface BadgeProps {
  /** Semantic tone. @default "neutral" */
  tone?: BadgeTone;
  /** Custom exam accent color when tone="accent". */
  accentColor?: string;
  /** Optional leading icon or symbol (✓, ✕). */
  icon?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}
