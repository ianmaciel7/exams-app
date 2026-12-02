export interface EntityRef {
  /** Stable entity id, e.g. "banca:fgv". */
  id: string;
  type: "concurso" | "prova" | "banca" | "orgao" | "cargo" | "especialidade" | "disciplina" | "assunto" | "subassunto";
  label: string;
  inferred?: boolean;
  /** Separator drawn before this item (not the first). @default "›" */
  sep?: "›" | "·";
  /** false renders static text (no destination). @default true */
  linked?: boolean;
}
export interface EntityTrailProps {
  /** Accessible name of the group, e.g. "Disciplina, assunto e subassunto". */
  label: string;
  items: EntityRef[];
  /** Id of the entity whose preview is open. */
  openId?: string;
  onOpen?: (item: EntityRef, trigger: HTMLElement) => void;
}
