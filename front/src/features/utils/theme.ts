import "styled-components";

declare module "styled-components";
export interface DefaultTheme {
  typography: {
    xsmall: string;
    small: string;
    medium: string;
    large: string;
    xlarge: string;
    xxlarge: string;
    xxxlarge: string;
    header: string;
    subheader: string;
    paragraph: string;
  };
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    accent: string;
  };
}

export const theme: DefaultTheme = {
  typography: {
    xsmall: "0.75rem", // Tamanho extra pequeno
    small: "1rem", // Tamanho pequeno
    medium: "1.5rem", // Tamanho médio
    large: "2rem", // Tamanho grande
    xlarge: "2.5rem", // Tamanho extra grande
    xxlarge: "3rem", // Tamanho extra-extra grande
    xxxlarge: "4rem", // Tamanho extra-extra-extra grande
    header: "5rem", // Tamanho para headers maiores
    subheader: "3.5rem", // Sub-header
    paragraph: "1.125rem", // Tamanho padrão de parágrafo
  },
  colors: {
    primary: "#2b5600",
    secondary: "#fae526",
    background: "#fffffa",
    text: "#000000",
    accent: "#eef6e2",
  },
};

export interface test extends DefaultTheme {}

