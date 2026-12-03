export interface PaginationProps {
  /** Current page, 1-based. */
  page: number;
  pageCount: number;
  onChange?: (page: number) => void;
  /** Optional line above the controls (e.g. "Página 2 de 7 · Questões 11–20 de 70"). */
  summary?: string;
  /** Accessible name of the nav landmark. */
  label?: string;
}
