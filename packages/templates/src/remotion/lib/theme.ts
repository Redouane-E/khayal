import type { Theme } from "@my-video/core";
import React from "react";

export interface ResolvedTheme {
  bg: string;
  surface: string;
  text: string;
  textSecondary: string;
  primary: string;
  secondary: string;
  fontFamily: string;
  codeBg: string;
  codeBorder: string;
}

export function resolveTheme(theme: Theme): ResolvedTheme {
  const isDark = theme.preset === "dark";
  return {
    bg: isDark ? "#0a0a0a" : "#fafafa",
    surface: isDark ? "#171717" : "#ffffff",
    text: isDark ? "#fafafa" : "#0a0a0a",
    textSecondary: isDark ? "#a1a1aa" : "#71717a",
    primary: theme.primaryColor,
    secondary: theme.secondaryColor ?? theme.primaryColor,
    fontFamily: theme.fontFamily ?? "Inter",
    codeBg: isDark ? "#1e1e2e" : "#f5f5f5",
    codeBorder: isDark ? "#2e2e3e" : "#e5e5e5",
  };
}

export const ThemeContext = React.createContext<ResolvedTheme>({
  bg: "#0a0a0a",
  surface: "#171717",
  text: "#fafafa",
  textSecondary: "#a1a1aa",
  primary: "#6366f1",
  secondary: "#6366f1",
  fontFamily: "Inter",
  codeBg: "#1e1e2e",
  codeBorder: "#2e2e3e",
});

export function useTheme(): ResolvedTheme {
  return React.useContext(ThemeContext);
}
