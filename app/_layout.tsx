import { router, Stack, usePathname } from "expo-router";
import Head from "expo-router/head";
import React, { useEffect } from "react";
import { StatusBar } from "react-native";
import { useColorScheme } from "nativewind";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";

// Import tailwind styles
import "../styles/tailwind-styles.css";
import HeaderIconButton from "../components/HeaderIconButton";
import { useThemeColors } from "../hooks/useThemeColors";
import { DEFAULT_FONT_SIZE } from "../utils/Constants";

export const unstable_settings = {
  // Ensure that reloading on a subroute keeps a back button present.
  initialRouteName: "index",
};

export default function Layout() {
  const { setColorScheme } = useColorScheme();
  const pathName = usePathname();
  const colors = useThemeColors();
  const baseTheme = colors.isDark ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: colors.accent,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.line,
    },
  };

  // Restore persisted preferences once (app/+html.tsx applies them pre-paint on web to avoid a flash).
  useEffect(() => {
    if (typeof window === "undefined" || !window.localStorage) return;
    const preferredColorScheme = window.localStorage.getItem("colorScheme") as "light" | "dark" | null;
    // Light is the default; dark mode is opt-in from Settings.
    setColorScheme(preferredColorScheme === "dark" ? "dark" : "light");
    const fontSize = window.localStorage.getItem("fontSize") ?? DEFAULT_FONT_SIZE;
    window.localStorage.setItem("fontSize", fontSize);
    document.documentElement.style.setProperty("font-size", fontSize);
  }, []);

  return (
    <ThemeProvider value={navigationTheme}>
      <SafeAreaProvider>
        <Head>
          <title>Hymns and Spiritual Songs</title>
          <meta name="description" content="A collection of hymnals and spiritual song books" />
          <meta name="theme-color" content={colors.surface} />
        </Head>
        <StatusBar barStyle={colors.isDark ? "light-content" : "dark-content"} />
        <Stack
          screenOptions={{
            animation: "fade",
            headerBackVisible: false,
            headerLeft: () =>
              // ensures the back arrow is consistent across platforms
              router.canGoBack() && (
                <HeaderIconButton icon="arrow-left" label="Back" color={colors.text} onPress={() => router.back()} />
              ),
            headerRight: () =>
              pathName !== "/settings" && (
                <HeaderIconButton
                  icon="settings"
                  label="Settings"
                  color={colors.text}
                  onPress={() => router.push("/settings")}
                />
              ),
            headerStyle: {
              backgroundColor: colors.surface,
            },
            headerTintColor: colors.text,
            headerShadowVisible: true,
            headerTitleStyle: {
              color: colors.text,
              fontWeight: "600",
              fontSize: 17,
            },
            contentStyle: {
              backgroundColor: colors.background,
            },
          }}
        >
          <Stack.Screen name="index" options={{ title: "Hymns and Spiritual Songs" }} />
          <Stack.Screen name="[songbookId]/index" options={{ title: "" }} />
          <Stack.Screen name="[songbookId]/[songNumber]/index" options={{ title: "" }} />
          <Stack.Screen name="settings" options={{ title: "Settings" }} />
          <Stack.Screen name="authors/[authorName]/index" options={{ title: "" }} />
        </Stack>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}
