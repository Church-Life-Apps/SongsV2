import React from "react";
import { Pressable, Text, View } from "react-native";

export interface SegmentOption<T> {
  label: string;
  value: T;
}

interface SegmentedControlProps<T> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  accessibilityLabel?: string;
}

/** Pill-style segmented control. Used for song tabs (Lyrics / Music) and settings toggles. */
function SegmentedControl<T extends string | number>({
  options,
  value,
  onChange,
  className = "",
  accessibilityLabel,
}: SegmentedControlProps<T>) {
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      className={"flex-row rounded-full p-1 bg-stone-200/70 dark:bg-stone-900/70 " + className}
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={String(option.value)}
            onPress={() => onChange(option.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            className={
              "flex-1 sm:flex-none min-w-[72px] items-center rounded-full px-4 py-1.5 transition-colors duration-150 " +
              (active
                ? "bg-surface-light dark:bg-stone-600 shadow-sm"
                : "bg-transparent hover:bg-stone-300/50 dark:hover:bg-stone-700")
            }
          >
            <Text
              numberOfLines={1}
              className={
                "text-sm select-none " +
                (active
                  ? "font-semibold text-typography-light dark:text-typography-dark"
                  : "font-medium text-muted-light dark:text-muted-dark")
              }
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default SegmentedControl;
