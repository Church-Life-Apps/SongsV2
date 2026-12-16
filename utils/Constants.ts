// Hex values mirrored from tailwind.config.js, for places that need raw colors
// (navigation header options, ActivityIndicator, icons rendered outside className support).
export const THEME = {
  light: {
    background: "#fafaf9",
    surface: "#ffffff",
    line: "#e7e5e4",
    text: "#1c1917",
    muted: "#78716c",
    accent: "#9a3412",
  },
  dark: {
    background: "#1c1917",
    surface: "#292524",
    line: "#44403c",
    text: "#f5f5f4",
    muted: "#a8a29e",
    accent: "#fdba74",
  },
};

export type ThemeColors = typeof THEME.light;

export const FONT_SIZES = [
  { label: "Small", value: "13px" },
  { label: "Medium", value: "16px" },
  { label: "Large", value: "20px" },
];

export const DEFAULT_FONT_SIZE = "16px";
