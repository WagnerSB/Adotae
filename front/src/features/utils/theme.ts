import "styled-components";

declare module "styled-components";
export interface DefaultTheme {
  fonts: {
    primary: string;
    secondary: string;
    monospace: string;
  };
  sizes: {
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

  shadows: {
    level1: string;
    level2: string;
    level3: string;
    level4: string;
    level5: string;
  };
}

export const theme: DefaultTheme = {
  fonts: {
    primary: "'Roboto', sans-serif", 
    secondary: "'Roboto Slab', serif", 
    monospace: "'Courier New', monospace", 
  },
  sizes: {
    xsmall: "0.75rem", 
    small: "1rem", 
    medium: "1.5rem", 
    large: "1.75rem", 
    xlarge: "2rem", 
    xxlarge: "2.25rem", 
    xxxlarge: "2.5rem", 
    header: "5rem", 
    subheader: "3.5rem", 
    paragraph: "1.125rem", 
  },
  colors: {
    primary: "#2b5600",
    secondary: "#fae526",
    background: "#fffffa",
    text: "#000000",
    accent: "#eef6e2",
  },
  shadows: {
    level1: "0px 1px 3px rgba(0, 0, 0, 0.12), 0px 1px 1px rgba(0, 0, 0, 0.24)",
    level2: "0px 3px 6px rgba(0, 0, 0, 0.16), 0px 1px 4px rgba(0, 0, 0, 0.23)",
    level3:
      "0px 10px 20px rgba(0, 0, 0, 0.19), 0px 6px 6px rgba(0, 0, 0, 0.23)",
    level4:
      "0px 14px 28px rgba(0, 0, 0, 0.25), 0px 10px 10px rgba(0, 0, 0, 0.22)",
    level5:
      "0px 19px 38px rgba(0, 0, 0, 0.30), 0px 15px 12px rgba(0, 0, 0, 0.22)",
  },
};

export interface test extends DefaultTheme {}

