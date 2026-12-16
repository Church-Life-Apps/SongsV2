import React from "react";
import { View, Text, Pressable } from "react-native";
import { SongWithLyrics } from "../models/SongsApiModels";
import { convertSongToLyricBlocks, expandChordMap } from "../utils/LyricUtils";
import { useRouter } from "expo-router";

interface LyricComponentProps {
  songData: SongWithLyrics;
  removeDuplicates: boolean;
  displayChords: boolean;
  /** Disable navigation (e.g. inside the editor preview). */
  linkAuthor?: boolean;
}

const LyricComponent: React.FC<LyricComponentProps> = ({
  songData,
  removeDuplicates,
  displayChords,
  linkAuthor = true,
}) => {
  const lyricBlocks = convertSongToLyricBlocks(songData, removeDuplicates);
  const router = useRouter();

  function navigateToAuthor(author: string) {
    router.push({ pathname: "/authors/[authorName]", params: { authorName: author } });
  }

  return (
    <View>
      <View className="mb-8">
        {songData.number ? (
          <Text className="self-end text-xl sm:text-2xl font-semibold tabular-nums text-typography-light dark:text-typography-dark">
            {songData.number}
          </Text>
        ) : null}
        <Text className="mt-1 text-2xl sm:text-3xl font-semibold leading-tight text-typography-light dark:text-typography-dark">
          {songData.title}
        </Text>
      </View>

      {lyricBlocks.map((lyric, lyricIndex) => {
        return (
          <View key={`block-${lyricIndex}`} className="mb-7">
            <Text className="text-xs mb-2 font-semibold uppercase tracking-wider text-muted-light dark:text-muted-dark">
              {lyric.verseTitle}
            </Text>
            <View>
              {lyric.lyrics.map((lineWithChords, lineIndex) => (
                <View key={`${lyric.verseShorthand}:${lineIndex}`}>
                  {displayChords && lineWithChords.chords.length > 0 ? (
                    <Text className="text-base font-mono text-accent-light dark:text-accent-dark">
                      {expandChordMap(lineWithChords)}
                    </Text>
                  ) : null}
                  <Text className="text-lg leading-relaxed text-typography-light dark:text-typography-dark">
                    {lineWithChords.line}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        );
      })}

      {songData.author?.length > 0 && (
        <View className="mt-2 pt-4 border-t border-line-light dark:border-line-dark flex-row flex-wrap items-baseline">
          <Text className="text-sm text-muted-light dark:text-muted-dark">Words by </Text>
          {linkAuthor ? (
            <Pressable onPress={() => navigateToAuthor(songData.author)} accessibilityRole="link">
              <Text className="text-sm font-semibold text-accent-light dark:text-accent-dark hover:underline">
                {songData.author}
              </Text>
            </Pressable>
          ) : (
            <Text className="text-sm font-semibold text-typography-light dark:text-typography-dark">
              {songData.author}
            </Text>
          )}
        </View>
      )}
    </View>
  );
};

export default LyricComponent;
