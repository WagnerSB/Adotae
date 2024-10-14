
import { DefaultTheme } from "styled-components";
import { theme as globalTheme } from "./theme";

export const getFontSize = (
  size: keyof DefaultTheme["sizes"] = "medium",
  theme: DefaultTheme = globalTheme
): string => {
  return theme.sizes[size];
};
export const getColor = (
  color: keyof DefaultTheme["colors"] = "textPrimary",
  theme: DefaultTheme = globalTheme
): string => {
  return theme.colors[color];
};

export const getFont = (
  font: keyof DefaultTheme["fonts"] = "primary",
  theme: DefaultTheme = globalTheme
): string => {
  return theme.fonts[font];
};

export const getFontWeigth = (
  fontWeigth: keyof DefaultTheme["weights"] = "regular",
  theme: DefaultTheme = globalTheme
): number => {
  return theme.weights[fontWeigth];
};