export type ThemeMode = "light" | "dark";

export interface ExamMarkProps { color?: string; size?: number; className?: string }
export type ButtonVariant = "primary" | "secondary" | "ghost" | "icon";
export type BadgeTone = "neutral" | "correct" | "incorrect" | "info" | "warning" | "accent";
export type IconName = "close" | "chevron-up" | "chevron-down" | "chevron-left" | "chevron-right" | "arrow-up" | "arrow-left" | "arrow-right" | "check" | "search" | "info" | "menu" | "external-link" | "alert" | "panel-left" | "panel-right";
export interface IconProps { name: IconName; size?: 16 | 20 | 24; className?: string }
export interface ButtonProps { variant?: ButtonVariant; leadingIcon?: IconName; trailingIcon?: IconName; size?: "md" | "sm"; disabled?: boolean; ariaLabel?: string; pressed?: boolean; expanded?: boolean; className?: string; onClick?: () => void; children?: React.ReactNode }
export interface IconButtonProps { label: string; children: React.ReactNode; size?: "md" | "sm"; disabled?: boolean; pressed?: boolean; expanded?: boolean; className?: string; onClick?: () => void }
export interface KbdProps { children: React.ReactNode; className?: string }
export interface TooltipProps { children: React.ReactElement; content: string }
export interface PopoverProps { trigger: string; label: string; children: React.ReactNode; className?: string }
export interface SwitchProps { checked: boolean; onChange: (next: boolean) => void; label?: string; compactLabel?: string; disabled?: boolean; className?: string }
export interface BadgeProps { tone?: BadgeTone; accentColor?: string; icon?: React.ReactNode; className?: string; children?: React.ReactNode }
export interface ExamRowProps { title: string; meta?: string; color?: string; progress?: number; progressLabel?: string; selected?: boolean; onClick?: () => void }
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
export interface EntityHeaderProps { entity: EntityPreviewModel | null; onOpenEntity?: (id: string) => void }
export interface SidebarItem { id?: string; title?: string; name?: string; meta?: string; sub?: string; progress?: string; prog?: string; progressRatio?: number; progressLabel?: string; color?: string; selected?: boolean; sel?: boolean; onClick?: () => void; open?: () => void }
export interface SidebarProps { brand?: string | false; showThemeToggle?: boolean; heading?: string | false; ariaLabel?: string; items?: SidebarItem[]; className?: string; children?: React.ReactNode }
export interface AppShellProps { phone?: boolean; reading?: boolean; width?: string | number; height?: string | number; sidebar?: React.ReactNode; sidebarCollapsed?: boolean; pane?: React.ReactNode; paneOpen?: boolean; onPaneClose?: () => void; className?: string; children?: React.ReactNode }
export interface ShellToggleProps { expanded: boolean; onClick?: () => void; label?: string; tooltip?: string; disabled?: boolean; id?: string; className?: string }
export interface RegionHeaderProps { start?: React.ReactNode; end?: React.ReactNode; as?: "header" | "div"; label?: string; className?: string; children?: React.ReactNode }
export interface TopBarProps { label?: string; onToggleSidebar?: () => void; sidebarCollapsed?: boolean; onBack?: () => void; backLabel?: string; alwaysShowBack?: boolean; autoCheck?: boolean; onAutoCheckChange?: (next: boolean) => void; navOpen?: boolean; onToggleNav?: () => void; navLabel?: string; navButtonId?: string; onTogglePane?: () => void; paneOpen?: boolean; paneLabel?: string; paneButtonId?: string; className?: string; children?: React.ReactNode }
export interface PageHeaderProps { title: string; subtitle?: string; markColor?: string; markSize?: number; className?: string; children?: React.ReactNode }
export interface PageToolbarProps { page?: number; pageCount?: number; onPageChange?: (page: number) => void; pagerLabel?: string; label?: string; className?: string; children?: React.ReactNode }
export interface EmptyStateProps { title?: string; description?: string | false; markColor?: string; markSize?: number; items?: { id?: string; title?: string; name?: string; meta?: string; cargo?: string; color?: string; onClick?: () => void; open?: () => void }[]; className?: string; children?: React.ReactNode }
export interface NavigatorModalProps { total: number; current: number; correct: number; incorrect: number; recorded?: number; annulled?: number; statuses?: Record<number, QuestionCellStatus>; onSelect?: (num: number) => void; onClose?: () => void; className?: string }
export interface QuestionHeaderProps { number: number | string; position?: string; status?: { tone: BadgeTone; label: string; icon?: React.ReactNode }; trails?: { label: string; items: EntityRef[] }[]; resolveEntity?: (id: string) => EntityPreviewModel | null; onOpenEntity?: (id: string) => void; /** @deprecated */ subject?: string; /** @deprecated */ accentColor?: string }
export interface AnnulledNoticeProps { children?: React.ReactNode }
export interface QuestionProps { trails?: { label: string; items: EntityRef[] }[]; resolveEntity?: (id: string) => EntityPreviewModel | null; onOpenEntity?: (id: string) => void; id?: string; number: number | string; position?: string; subject?: string; accentColor?: string; status?: { tone: BadgeTone; label: string; icon?: React.ReactNode }; topic?: string; meta?: string; uid?: string; support?: { text: string; images?: string[] } | null; text: string; images?: string[]; tables?: { caption?: string; rows: string[][] }[]; annulled?: boolean; options: { key: string; text: string; image?: string; state?: "idle" | "selected" | "correct" | "incorrect" | "eliminated" | "disabled"; disabled?: boolean }[]; onPick?: (key: string) => void; onEliminate?: (key: string) => void; canRespond?: boolean; respondDisabled?: boolean; onRespond?: () => void; canRedo?: boolean; onRedo?: () => void; statsOpen?: boolean; onToggleStats?: () => void; stats?: { k: string; v: string }[]; feedback?: { status: FeedbackStatus; description?: string } | null; focused?: boolean; onFocusQuestion?: () => void }
export interface PaginationProps { page: number; pageCount: number; onChange?: (page: number) => void; summary?: string; label?: string }
export interface BackToTopProps { target?: string | HTMLElement | React.RefObject<HTMLElement> | null; threshold?: number; label?: string; className?: string; onClick?: () => void }
export interface NavButtonsProps { hasPrev?: boolean; hasNext?: boolean; onPrev?: () => void; onNext?: () => void }

export interface ExamsUIAPI {
  ExamMark: React.FC<ExamMarkProps>;
  Button: React.FC<ButtonProps>;
  Icon: React.FC<IconProps>;
  ICON_NAMES: IconName[];
  IconButton: React.FC<IconButtonProps>;
  Kbd: React.FC<KbdProps>;
  Tooltip: React.FC<TooltipProps>;
  Popover: React.FC<PopoverProps>;
  Switch: React.FC<SwitchProps>;
  Badge: React.FC<BadgeProps>;
  ExamRow: React.FC<ExamRowProps>;
  Sidebar: React.FC<SidebarProps>;
  AppShell: React.FC<AppShellProps>;
  SidebarToggle: React.FC<ShellToggleProps>;
  SidePanelToggle: React.FC<ShellToggleProps>;
  RegionHeader: React.FC<RegionHeaderProps>;
  TopBar: React.FC<TopBarProps>;
  PageHeader: React.FC<PageHeaderProps>;
  PageToolbar: React.FC<PageToolbarProps>;
  EmptyState: React.FC<EmptyStateProps>;
  NavigatorModal: React.FC<NavigatorModalProps>;
  Option: React.FC<OptionProps>;
  EntityLink: React.FC<EntityLinkProps>;
  EntityTrail: React.FC<EntityTrailProps>;
  EntityPreview: React.FC<EntityPreviewProps>;
  EntityHeader: React.FC<EntityHeaderProps>;
  QuestionHeader: React.FC<QuestionHeaderProps>;
  AnnulledNotice: React.FC<AnnulledNoticeProps>;
  AnswerFeedback: React.FC<AnswerFeedbackProps>;
  QuestionNavigator: React.FC<QuestionNavigatorProps>;
  ProgressSummary: React.FC<ProgressSummaryProps>;
  NavButtons: React.FC<NavButtonsProps>;
  Question: React.FC<QuestionProps>;
  Pagination: React.FC<PaginationProps>;
  BackToTop: React.FC<BackToTopProps>;
  SupportingPane: React.FC<SupportingPaneProps>;
  ProgressRing: React.FC<ProgressRingProps>;
  QuestionGrid: React.FC<QuestionGridProps>;
  Dock: React.FC<DockProps>;
  ExamPane: React.FC<ExamPaneProps>;
  PagerCompact: React.FC<PagerCompactProps>;
  PaneSection: React.FC<{ label?: string; children?: React.ReactNode }>;
  StatRows: React.FC<{ items: { k: string; v: string }[] }>;
  ThemeToggle: React.FC;
  getTheme(): ThemeMode;
  setTheme(mode: ThemeMode, anchor?: Element | null): void;
}

export interface SupportingPaneProps { open?: boolean; onClose?: () => void; onBack?: () => void; backLabel?: string; title?: string; label?: string; className?: string; children?: React.ReactNode }
export interface ProgressRingProps { total: number; correct: number; incorrect: number; recorded?: number; annulled?: number }
export interface QuestionGridProps { total: number; current: number; statuses?: Record<number, QuestionCellStatus>; pageRange?: [number, number]; onSelect?: (num: number) => void }
export interface DockProps { label: string; value?: number; hidden?: boolean; open?: boolean; onClick?: () => void }
export interface ExamPaneProps { open?: boolean; onClose?: () => void; title?: string; hasProgress?: boolean; total?: number; correct?: number; incorrect?: number; recorded?: number; annulled?: number; hasGrid?: boolean; current?: number; statuses?: Record<number, QuestionCellStatus>; pageFirst?: number; pageLast?: number; onSelect?: (num: number) => void; stats?: { k: string; v: string }[]; statsLabel?: string; preview?: { entity: any; onBack?: () => void; backLabel?: string; onOpen?: () => void; onClose?: () => void; action?: React.ReactNode } }
export interface PagerCompactProps { page: number; pageCount: number; onChange?: (page: number) => void; label?: string }

declare global {
  interface Window {
    ExamsUI?: ExamsUIAPI;
  }
}
