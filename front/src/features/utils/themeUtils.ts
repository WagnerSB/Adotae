import { DefaultTheme } from "styled-components";
import { theme as globalTheme } from "./theme";

export const getFontSize = (
  size: keyof DefaultTheme["typography"] = "medium",
  theme: DefaultTheme = globalTheme
): string => {
  return theme.typography[size];
};
export const getColor = (
  color: keyof DefaultTheme["colors"] = "text",
  theme: DefaultTheme = globalTheme
): string => {
  return theme.colors[color];
};
