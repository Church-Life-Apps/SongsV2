import React from "react";
import { View } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { Feather } from "@expo/vector-icons";
import { FieldLabel, inputClasses } from "./TextInputGroup";
import { useThemeColors } from "../../../hooks/useThemeColors";

interface SelectFieldProps<T> {
  label?: string;
  value: T;
  options: { label: string; value: T }[];
  onChange: (value: T) => void;
  className?: string;
}

/** Picker styled to match TextInputGroup. The border lives on the wrapper; the native select is made transparent. */
function SelectField<T extends string>({ label, value, options, onChange, className = "" }: SelectFieldProps<T>) {
  const { text, muted, surface } = useThemeColors();
  return (
    <View className={(className.includes("mb-") ? "" : "mb-4 ") + className}>
      {label ? <FieldLabel>{label}</FieldLabel> : null}
      <View className={inputClasses(false, false, false) + " relative justify-center overflow-hidden"}>
        <Picker
          selectedValue={value}
          onValueChange={(v) => onChange(v as T)}
          dropdownIconColor={muted}
          style={{
            backgroundColor: "transparent",
            borderWidth: 0,
            color: text,
            fontSize: 16,
            paddingVertical: 8,
            paddingLeft: 12,
            paddingRight: 36,
            width: "100%",
            // @ts-expect-error web-only: hide the native select arrow, we draw our own
            appearance: "none",
            cursor: "pointer",
          }}
        >
          {options.map((option) => (
            <Picker.Item
              key={option.value}
              label={option.label}
              value={option.value}
              color={text}
              style={{ backgroundColor: surface }}
            />
          ))}
        </Picker>
        <View style={{ pointerEvents: "none" }} className="absolute right-3">
          <Feather name="chevron-down" size={16} color={muted} />
        </View>
      </View>
    </View>
  );
}

export default SelectField;
