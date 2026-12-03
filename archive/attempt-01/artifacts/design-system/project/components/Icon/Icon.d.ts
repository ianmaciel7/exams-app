export type IconName = "close" | "chevron-up" | "chevron-down" | "chevron-left" | "chevron-right" | "arrow-up" | "arrow-left" | "arrow-right" | "check" | "search" | "info" | "menu" | "external-link" | "alert" | "panel-left" | "panel-right";

export interface IconProps {
  /** Semantic name from the shared registry (`ExamsUI.ICON_NAMES`). */
  name: IconName;
  /** Optical size in CSS px: 16 inline, 20 controls, 24 headers. @default 20 */
  size?: 16 | 20 | 24;
  className?: string;
}
