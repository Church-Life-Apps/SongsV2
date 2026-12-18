import { router, Stack, usePathname } from "expo-router";
import Head from "expo-router/head";
import { useFonts } from "expo-font";
import { Feather } from "@expo/vector-icons";
import React, { useEffect } from "react";
import { StatusBar } from "react-native";
import { useColorScheme } from "nativewind";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";

// Import tailwind styles
import "../styles/tailwind-styles.css";
import HeaderIconButton from "../components/HeaderIconButton";
import { useThemeColors } from "../hooks/useThemeColors";
import { isNotFoundPrerender } from "../utils/RouteUtils";
import { applyFontSize, loadColorScheme, loadFontSize } from "../utils/Preferences";

export const unstable_settings = {
  // Ensure that reloading on a subroute keeps a back button present.
  initialRouteName: "index",
};

export default function Layout() {
  // Loads the icon font up front, so prerendered pages include their icons and match what the browser renders.
  useFonts(Feather.font);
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
    loadColorScheme().then(setColorScheme);
    loadFontSize().then(applyFontSize);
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
          <Stack.Screen
            name="[songbookId]/index"
            options={({ route }: { route: { params?: object } }) => ({
              title: isNotFoundPrerender(route.params) ? "Hymns and Spiritual Songs" : "",
            })}
          />
          <Stack.Screen name="[songbookId]/[songNumber]/index" options={{ title: "" }} />
          <Stack.Screen name="settings" options={{ title: "Settings" }} />
          <Stack.Screen name="authors/[authorName]/index" options={{ title: "" }} />
          <Stack.Screen name="+not-found" options={{ title: "Hymns and Spiritual Songs" }} />
        </Stack>
      </SafeAreaProvider>
    </ThemeProvider>
  );
}
