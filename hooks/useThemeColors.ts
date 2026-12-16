import { useColorScheme } from "nativewind";
import { THEME, ThemeColors } from "../utils/Constants";

/** Raw theme hex values for the current color scheme (for props that don't accept className). */
export function useThemeColors(): ThemeColors & { isDark: boolean } {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === "dark";
  return { ...(isDark ? THEME.dark : THEME.light), isDark };
}
