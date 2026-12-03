export interface EntityPreviewModel {
  id: string;
  type: "concurso" | "prova" | "banca" | "orgao" | "cargo" | "especialidade" | "disciplina" | "assunto" | "subassunto";
  name: string;
  /** Secondary line, e.g. the full organ name. */
  subtitle?: string;
  /** Primitive properties shown as static label/value pairs (year, date). */
  props?: { label: string; value: string }[];
  /** Relations to other objects; each item is a link inside the preview. */
  relations?: { label: string; items: { id: string; type: string; label: string; inferred?: boolean }[] }[];
  /** Real count of questions in the app that link to this entity. */
  count?: number;
  countLabel?: string;
  inferred?: boolean;
  inferredNote?: string;
}
export interface EntityPreviewProps {
  entity: EntityPreviewModel | null;
  /** Element the preview is anchored to (popover under it on desktop; bottom sheet under 900px). */
  anchor: HTMLElement | null;
  onOpen?: (id: string) => void;
  onBack?: () => void;
  backLabel?: string;
  /** why: "escape" | "button" | "outside". Return focus to the trigger unless "outside". */
  onClose?: (why: string) => void;
}
