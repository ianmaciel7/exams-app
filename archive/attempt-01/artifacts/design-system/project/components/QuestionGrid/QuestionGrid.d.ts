export interface QuestionGridProps { total: number; current: number; statuses?: Record<number, QuestionCellStatus>; pageRange?: [number, number]; onSelect?: (num: number) => void }
