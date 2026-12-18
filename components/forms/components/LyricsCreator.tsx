import React, { useRef } from "react";
import { Pressable, Text, View } from "react-native";
import { Feather } from "@expo/vector-icons";
import VerseCreator, { LyricField } from "./VerseCreator";
import { LyricType } from "../../../models/SongsApiModels";
import { swapArrayElements } from "../../../utils/ArrayUtils";
import { useThemeColors } from "../../../hooks/useThemeColors";

interface LyricsCreatorProps {
  value: LyricField[];
  onChange: (e: LyricField[]) => void;
}

let nextKey = 0;
const newKey = () => `lyric-${nextKey++}`;

const LyricsCreator = ({ value, onChange }: LyricsCreatorProps) => {
  const { muted } = useThemeColors();
  // Stable React keys kept parallel to `value`, so reordering doesn't remount (and blur) the text inputs.
  const keys = useRef<string[]>([]);
  while (keys.current.length < value.length) keys.current.push(newKey());
  if (keys.current.length > value.length) keys.current.length = value.length;

  const update = (index: number, patch: Partial<LyricField>) =>
    onChange(value.map((field, i) => (i === index ? { ...field, ...patch } : field)));

  function addLyricField(): void {
    keys.current.push(newKey());
    onChange([...value, { text: "", lyricType: LyricType.LYRIC_TYPE_VERSE }]);
  }

  function removeLyricField(index: number): void {
    keys.current.splice(index, 1);
    onChange(value.filter((_, i) => i !== index));
  }

  function move(index: number, offset: -1 | 1) {
    const target = index + offset;
    if (target < 0 || target >= value.length) return;
    keys.current = swapArrayElements(keys.current, index, target);
    onChange(swapArrayElements(value, index, target));
  }

  return (
    <View className="gap-3">
      {value.map((field, index) => (
        <VerseCreator
          key={keys.current[index]}
          field={field}
          position={index + 1}
          isFirst={index === 0}
          isLast={index === value.length - 1}
          onChangeText={(text) => update(index, { text })}
          onChangeType={(lyricType) => update(index, { lyricType })}
          onDelete={() => removeLyricField(index)}
          onUp={() => move(index, -1)}
          onDown={() => move(index, 1)}
        />
      ))}
      <Pressable
        onPress={addLyricField}
        accessibilityRole="button"
        className="flex-row items-center justify-center gap-2 h-11 rounded-xl border border-dashed border-stone-300 dark:border-stone-600 transition-colors duration-150 hover:bg-stone-100 active:bg-stone-200 dark:hover:bg-stone-800 dark:active:bg-stone-700"
      >
        <Feather name="plus" size={16} color={muted} />
        <Text className="text-sm font-semibold text-muted-light dark:text-muted-dark">Add section</Text>
      </Pressable>
    </View>
  );
};

export default LyricsCreator;
