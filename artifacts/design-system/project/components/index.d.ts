export type ExamShape = "dot" | "blob" | "drop" | "cloud" | "square";
export type ThemeMode = "light" | "dark";

export interface AvatarProps {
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
export interface ExamRowProps { title: string; meta?: string; shape?: ExamShape; color?: string; selected?: boolean; onClick?: () => void }
export interface OptionProps { letter: string; state?: "idle" | "selected" | "correct" | "incorrect" | "eliminated" | "disabled"; selected?: boolean; disabled?: boolean; onClick?: () => void; children: React.ReactNode }
export interface QuestionHeaderProps { number: number | string; position?: string }
export interface AnnulledNoticeProps { children?: React.ReactNode }
export interface NavButtonsProps { hasPrev?: boolean; hasNext?: boolean; onPrev?: () => void; onNext?: () => void }
export interface CharacterOptions { seed?: string | number; compact?: boolean; static?: boolean }
export interface CharacterInstance { destroy(): void; setStatic(isStatic: boolean): void }

export interface ExamsUIAPI {
  Avatar: React.FC<AvatarProps>;
  ExamRow: React.FC<ExamRowProps>;
  Option: React.FC<OptionProps>;
  QuestionHeader: React.FC<QuestionHeaderProps>;
  AnnulledNotice: React.FC<AnnulledNoticeProps>;
  NavButtons: React.FC<NavButtonsProps>;
  ThemeToggle: React.FC;
  lookAt(root?: ParentNode): () => void;
  getTheme(): ThemeMode;
  setTheme(mode: ThemeMode, anchor?: Element | null): void;
  createCharacter(svg: SVGSVGElement, options?: CharacterOptions): CharacterInstance;
}

declare global {
  interface Window {
    ExamsUI?: ExamsUIAPI;
  }
}
