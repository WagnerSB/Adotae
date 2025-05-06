const colorMapper = {
  // Cores principais
  primary: "#2b5600", // Primary do modo claro
  primaryDark: "#AAC7FF", // Primary no modo escuro
  onPrimary: "#2b5600",
  primaryContainer: "#55a802",
  onPrimaryContainer: "#ffffff",
  subYellow: "#fae526",

  // Cores secundárias
  secondary: "#000000",
  secondaryDark: "#BEC6DC",
  onSecondary: "#FFFFFF",
  secondaryContainer: "#DAE2F9",
  onSecondaryContainer: "#131C2B",

  // Cores terciárias
  tertiary: "#705575",
  onTertiary: "#FFFFFF",
  tertiaryContainer: "#FAD8FD",
  onTertiaryContainer: "#28132E",

  // Cores de erro
  error: "#BA1A1A",
  errorHover: "#FF362B",
  onError: "#FFFFFF",
  errorContainer: "#FFDAD6",
  onErrorContainer: "#410002",

  // Fundo e Superfícies
  background: "#eef6e2",
  onBackground: "#191C20",
  surface: "#eef6e2",
  onSurface: "#191C20",
  surfaceVariant: "#eef6e2",
  onSurfaceVariant: "#44474E",

  // Outline e Sombra
  outline: "#74777F",
  shadow: "#000000",
  scrim: "#000000",

  // Cores inversas
  inverseSurface: "#2E3036",
  inverseOnSurface: "#F0F0F7",
  inversePrimary: "#AAC7FF",
};

export const theme = {
  fonts: {
    primary: "'Roboto', sans-serif",
    secondary: "'Roboto Slab', serif",
    monospace: "'Courier New', monospace",
    display: "'Poppins', sans-serif",
  },
  weights: {
    regular: 400,
    medium: 500,
    bold: 700,
    extraBold: 800,
    light: 300,
  },
  sizes: {
    none: "0rem",
    xsmall: "0.75rem",
    small: "1rem",
    xmedium: "1.25rem",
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
    primary: colorMapper.primary,
    primaryDark: colorMapper.primaryDark,
    onPrimary: colorMapper.onPrimary,
    subYellow: colorMapper.subYellow,
    primaryContainer: colorMapper.primaryContainer,
    onPrimaryContainer: colorMapper.onPrimaryContainer,
    secondary: colorMapper.secondary,
    secondaryDark: colorMapper.secondaryDark,
    onSecondary: colorMapper.onSecondary,
    secondaryContainer: colorMapper.secondaryContainer,
    onSecondaryContainer: colorMapper.onSecondaryContainer,
    tertiary: colorMapper.tertiary,
    onTertiary: colorMapper.onTertiary,
    tertiaryContainer: colorMapper.tertiaryContainer,
    onTertiaryContainer: colorMapper.onTertiaryContainer,
    error: colorMapper.error,
    errorHover: colorMapper.errorHover,
    onError: colorMapper.onError,
    errorContainer: colorMapper.errorContainer,
    onErrorContainer: colorMapper.onErrorContainer,
    background: colorMapper.background,
    onBackground: colorMapper.onBackground,
    surface: colorMapper.surface,
    onSurface: colorMapper.onSurface,
    surfaceVariant: colorMapper.surfaceVariant,
    onSurfaceVariant: colorMapper.onSurfaceVariant,
    outline: colorMapper.outline,
    shadow: colorMapper.shadow,
    scrim: colorMapper.scrim,
    inverseSurface: colorMapper.inverseSurface,
    inverseOnSurface: colorMapper.inverseOnSurface,
    inversePrimary: colorMapper.inversePrimary,
  },
  borders: {
    default: `1px solid ${colorMapper.outline}`, // Borda padrão fina
    focused: `0.1rem solid ${colorMapper.primaryDark}`, // Borda mais grossa ao focar
    rounded: `1px solid ${colorMapper.outline}; border-radius: 4px;`, // Borda arredondada
    circle: `1px solid ${colorMapper.outline}; border-radius: 50%;`, // Para elementos circulares
    thick: `2px solid ${colorMapper.primary}`, // Borda mais grossa
    dashed: `1px dashed ${colorMapper.outline}`, // Borda tracejada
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
