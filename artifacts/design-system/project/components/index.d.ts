export type ExamShape = "dot" | "blob" | "drop" | "cloud" | "square";
export type ThemeMode = "light" | "dark";

export interface ExamRowProps { title: string; meta?: string; shape?: ExamShape; color?: string; selected?: boolean; onClick?: () => void }
export interface OptionProps { letter: string; state?: "idle" | "selected" | "correct" | "incorrect" | "eliminated" | "disabled"; selected?: boolean; disabled?: boolean; onClick?: () => void; children: React.ReactNode }
export interface QuestionHeaderProps { number: number | string; position?: string }
export interface AnnulledNoticeProps { children?: React.ReactNode }
export interface NavButtonsProps { hasPrev?: boolean; hasNext?: boolean; onPrev?: () => void; onNext?: () => void }
export interface CharacterOptions { seed?: string | number; compact?: boolean; static?: boolean }
export interface CharacterInstance { destroy(): void; setStatic(isStatic: boolean): void }

export interface ExamsUIAPI {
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
