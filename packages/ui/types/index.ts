// Component variant types
export type ButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link";

export type ButtonSize = "default" | "sm" | "lg" | "icon";

export type BadgeVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "outline"
  | "accent";

export type DrawerSide = "left" | "right" | "top" | "bottom";
export type SheetSide = "left" | "right" | "top" | "bottom";

// Theme types
export interface ThemeConfig {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
  };
}

// Component state types
export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface TabItem {
  label: string;
  value: string;
  disabled?: boolean;
}
