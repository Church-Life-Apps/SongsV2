import AsyncStorage from "@react-native-async-storage/async-storage";
import { rem } from "nativewind";
import { Platform } from "react-native";
import { DEFAULT_FONT_SIZE, FONT_SIZES } from "./Constants";

export type ColorSchemePreference = "light" | "dark";

// On web, AsyncStorage is backed by localStorage under these same keys, which app/+html.tsx reads before first paint.
const COLOR_SCHEME_KEY = "colorScheme";
const FONT_SIZE_KEY = "fontSize";

/** Sizes are rem-based, so changing the base size scales text and spacing on every platform. */
export function applyFontSize(fontSize: string) {
  rem.set(parseFloat(fontSize));
}

// NativeWind's native base size is 14. Start from our default so the layout doesn't jump once preferences load.
if (Platform.OS !== "web") applyFontSize(DEFAULT_FONT_SIZE);

/** Light is the default; dark mode is opt-in from Settings. */
export async function loadColorScheme(): Promise<ColorSchemePreference> {
  return (await read(COLOR_SCHEME_KEY)) === "dark" ? "dark" : "light";
}

export async function loadFontSize(): Promise<string> {
  const stored = await read(FONT_SIZE_KEY);
  return FONT_SIZES.find((size) => size.value === stored)?.value ?? DEFAULT_FONT_SIZE;
}

export function saveColorScheme(colorScheme: ColorSchemePreference): Promise<void> {
  return write(COLOR_SCHEME_KEY, colorScheme);
}

export function saveFontSize(fontSize: string): Promise<void> {
  return write(FONT_SIZE_KEY, fontSize);
}

// Storage can be unavailable (e.g. blocked by the browser). Preferences then last only for the session.
async function read(key: string): Promise<string | null> {
  try {
    return await AsyncStorage.getItem(key);
  } catch {
    return null;
  }
}

async function write(key: string, value: string): Promise<void> {
  try {
    await AsyncStorage.setItem(key, value);
  } catch {
    // The choice still applies for this session.
  }
}
