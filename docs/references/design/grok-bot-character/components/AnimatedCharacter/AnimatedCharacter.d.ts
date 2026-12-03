export type ExamShape = "dot" | "blob" | "drop" | "cloud" | "square";

export interface AnimatedCharacterProps {
  /** Solid vivid token color fill. @default "#8b5cf6" */
  color?: string;
  /** Silhouette shape. @default "dot" */
  shape?: ExamShape;
  /** Size in px (defaults to 40px via .ex-av). */
  size?: number;
  /** Deterministic seed for procedural blink, gaze, and idle behavior. */
  seed?: string | number;
  /** Compact mode (under 48px: smaller gaze reach, no tilt/hop/expressions). */
  compact?: boolean;
  /** Static pose for reduced motion. */
  static?: boolean;
  /** Trigger squash-and-stretch on click. */
  interactive?: boolean;
  className?: string;
  onClick?: () => void;
}

/** @deprecated Use AnimatedCharacterProps. */
export type AvatarProps = AnimatedCharacterProps;
