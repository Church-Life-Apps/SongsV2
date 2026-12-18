import { useSyncExternalStore } from "react";
import { useColorScheme } from "nativewind";
import { THEME, ThemeColors } from "../utils/Constants";

const subscribe = () => () => {};

/**
 * Raw theme hex values for the current color scheme (for props that don't accept className).
 *
 * Web pages are prerendered in light mode, and React doesn't correct mismatched styles while hydrating.
 * So the first render is always light there, and a saved dark theme applies right after.
 */
export function useThemeColors(): ThemeColors & { isDark: boolean } {
  const { colorScheme } = useColorScheme();
  const isHydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
  const isDark = isHydrated && colorScheme === "dark";
  return { ...(isDark ? THEME.dark : THEME.light), isDark };
}
