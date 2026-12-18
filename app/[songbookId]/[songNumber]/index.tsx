import { useLocalSearchParams, useNavigation } from "expo-router";
import React, { useState, useEffect } from "react";
import { ScrollView, View } from "react-native";
import LyricComponent from "../../../components/LyricComponent";
import { SongWithLyrics } from "../../../models/SongsApiModels";
import { fetchSongDetails, fetchSongbookMetadata } from "../../../services/SongsApi";
import SheetMusicComponent from "../../../components/SheetMusicComponent";
import SegmentedControl from "../../../components/SegmentedControl";
import Screen, { CONTAINER } from "../../../components/Screen";
import LoadingSpinner from "../../../components/LoadingSpinner";
import { EmptyState } from "../../../components/SongList";

export default function Page() {
  const { songbookId, songNumber: songNumberStr }: { songbookId: string; songNumber: string } = useLocalSearchParams();
  const songNumber = parseInt(songNumberStr, 10);
  const [song, setSong] = useState<SongWithLyrics>();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [hasError, setHasError] = useState<boolean>(false);
  const [index, setIndex] = useState(0);
  const navigation = useNavigation();

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
    setIndex(0);
    fetchSongDetails(songbookId, songNumber)
      .then(setSong)
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false));
    fetchSongbookMetadata(songbookId)
      .then((meta) => {
        navigation.setOptions({ title: meta.fullName });
      })
      .catch(() => {});
  }, [songbookId, songNumber]);

  const imageUrls = (song?.imageUrl ?? "").split(";").filter((url) => url.trim() !== "");
  const tabs = [
    { label: "Lyrics", value: 0 },
    ...imageUrls.map((_, i) => ({ label: imageUrls.length > 1 ? `Music ${i + 1}` : "Music", value: i + 1 })),
  ];

  if (isLoading) {
    return (
      <Screen>
        <LoadingSpinner />
      </Screen>
    );
  }

  if (hasError || !song) {
    return (
      <Screen>
        <EmptyState icon="music" text="This song couldn't be loaded." />
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView className="flex-1" contentContainerClassName="pb-12">
        {tabs.length > 1 && (
          <View className={CONTAINER.list + " items-center pt-4"}>
            <SegmentedControl
              options={tabs}
              value={index}
              onChange={setIndex}
              accessibilityLabel="Song view"
              className="w-full sm:w-auto"
            />
          </View>
        )}
        {/* key forces a remount so each tab switch gets a subtle fade-in */}
        <View key={index} className="animate-fade-in pt-6 sm:pt-8">
          {index === 0 ? (
            <View className={CONTAINER.reading}>
              <LyricComponent songData={song} removeDuplicates={false} displayChords={false} />
            </View>
          ) : (
            <View className="px-4">
              <SheetMusicComponent imageUrl={imageUrls[index - 1]} />
            </View>
          )}
        </View>
      </ScrollView>
    </Screen>
  );
}
