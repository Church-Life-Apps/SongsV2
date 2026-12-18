import { useColorScheme } from "nativewind";
import React from "react";
import { ScrollView, Text, View } from "react-native";
import FontSizeAdjustor from "../components/FontSizeAdjustor";
import { FeedbackForm } from "../components/forms/FeedbackForm";
import SegmentedControl from "../components/SegmentedControl";
import Screen, { CONTAINER, SectionLabel } from "../components/Screen";
import { useThemeColors } from "../hooks/useThemeColors";
import { saveColorScheme } from "../utils/Preferences";

const Card = ({ children }: { children: React.ReactNode }) => (
  <View className="rounded-xl border border-line-light dark:border-line-dark bg-surface-light dark:bg-surface-dark">
    {children}
  </View>
);

const SettingRow = ({
  label,
  description,
  children,
}: {
  label: string;
  description?: string;
  children: React.ReactNode;
}) => (
  <View className="flex-col sm:flex-row sm:items-center justify-between gap-3 p-4">
    <View className="flex-1">
      <Text className="text-base font-medium text-typography-light dark:text-typography-dark">{label}</Text>
      {description ? <Text className="text-sm mt-0.5 text-muted-light dark:text-muted-dark">{description}</Text> : null}
    </View>
    {children}
  </View>
);

export default function Page() {
  const { setColorScheme } = useColorScheme();
  const { isDark } = useThemeColors();

  const changeColorScheme = (scheme: "light" | "dark") => {
    setColorScheme(scheme);
    saveColorScheme(scheme);
  };

  return (
    <Screen>
      <ScrollView className="flex-1" contentContainerClassName={CONTAINER.list + " pt-6 pb-12 animate-fade-in"}>
        <SectionLabel>Appearance</SectionLabel>
        <Card>
          <SettingRow label="Theme">
            <SegmentedControl
              options={[
                { label: "Light", value: "light" },
                { label: "Dark", value: "dark" },
              ]}
              value={isDark ? "dark" : "light"}
              onChange={changeColorScheme}
              accessibilityLabel="Theme"
            />
          </SettingRow>
          <View className="h-px mx-4 bg-line-light dark:bg-line-dark" />
          <SettingRow label="Text size" description="Applies to lyrics and lists.">
            <FontSizeAdjustor />
          </SettingRow>
        </Card>

        <SectionLabel className="mt-8">Feedback</SectionLabel>
        <Card>
          <View className="p-4">
            <FeedbackForm />
          </View>
        </Card>
      </ScrollView>
    </Screen>
  );
}
