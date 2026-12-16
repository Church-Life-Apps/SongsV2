import React from "react";
import { Text, View } from "react-native";
import Button from "../../Button";
import LyricTypePicker from "./LyricTypePicker";
import TextInputGroup from "./TextInputGroup";
import { LyricType } from "../../../models/SongsApiModels";

export type LyricField = {
  text: string;
  lyricType: LyricType;
};

interface LyricFieldProps {
  field: LyricField;
  position: number;
  isFirst: boolean;
  isLast: boolean;
  onChangeText: (value: string) => void;
  onChangeType: (lyricType: LyricType) => void;
  onDelete: () => void;
  onUp: () => void;
  onDown: () => void;
}

const VerseCreator = ({
  field,
  position,
  isFirst,
  isLast,
  onChangeText,
  onChangeType,
  onDelete,
  onUp,
  onDown,
}: LyricFieldProps) => {
  return (
    <View className="rounded-xl border border-line-light dark:border-line-dark bg-surface-light dark:bg-surface-dark p-3 sm:p-4 animate-fade-in">
      <View className="flex-row items-center gap-2 mb-3">
        <Text className="w-6 text-sm font-semibold tabular-nums text-muted-light dark:text-muted-dark">{position}</Text>
        <LyricTypePicker value={field.lyricType} onValueChange={onChangeType} className="flex-1 max-w-[220px] mb-0" />
        <View className="flex-row items-center gap-1 ms-auto">
          <Button
            size="sm"
            variant="ghost"
            icon="arrow-up"
            accessibilityLabel="Move up"
            onPress={onUp}
            disabled={isFirst}
          />
          <Button
            size="sm"
            variant="ghost"
            icon="arrow-down"
            accessibilityLabel="Move down"
            onPress={onDown}
            disabled={isLast}
          />
          <Button size="sm" variant="ghost" icon="trash-2" accessibilityLabel="Delete section" onPress={onDelete} />
        </View>
      </View>
      <TextInputGroup
        inputMode="text"
        multiline
        numberOfLines={5}
        placeholder="One line of lyrics per line…"
        value={field.text}
        onChangeText={onChangeText}
        containerClassName="mb-0"
        accessibilityLabel={`Lyrics for section ${position}`}
      />
    </View>
  );
};

export default VerseCreator;
