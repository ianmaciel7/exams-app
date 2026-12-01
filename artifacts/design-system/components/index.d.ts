export interface ExamRowProps { title: string; meta?: string; shape?: "blob" | "drop" | "cloud" | "square"; color?: string; selected?: boolean; onClick?: () => void }
export interface OptionProps { letter: string; state?: "idle" | "selected" | "correct" | "incorrect" | "eliminated" | "disabled"; selected?: boolean; disabled?: boolean; onClick?: () => void; children: React.ReactNode }
export interface QuestionHeaderProps { number: number | string; position?: string }
export interface AnnulledNoticeProps { children?: React.ReactNode }
export interface NavButtonsProps { hasPrev?: boolean; hasNext?: boolean; onPrev?: () => void; onNext?: () => void }
