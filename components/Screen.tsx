import React from "react";
import { Text, ViewProps } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/**
 * Shared content widths. Every screen centers its content in one of these columns
 * so margins stay consistent from mobile to desktop.
 */
export const CONTAINER = {
  list: "w-full max-w-2xl self-center px-4 sm:px-6",
  reading: "w-full max-w-xl self-center px-5 sm:px-6",
  wide: "w-full max-w-5xl self-center px-4 sm:px-6",
};

/** Full-height page background. The navigation header already handles the top inset. */
export const Screen = ({ children, className = "", ...rest }: ViewProps & { className?: string }) => (
  <SafeAreaView
    edges={["bottom", "left", "right"]}
    className={"flex-1 bg-background-light dark:bg-background-dark " + className}
    {...rest}
  >
    {children}
  </SafeAreaView>
);

/** Small uppercase label used above groups of content. */
export const SectionLabel = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <Text
    className={"text-xs font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark mb-2 " + className}
  >
    {children}
  </Text>
);

export default Screen;
