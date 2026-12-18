import { useLocalSearchParams, useNavigation } from "expo-router";
import React, { useState, useEffect } from "react";
import { ScrollView, Text } from "react-native";
import { SongWithLyrics } from "../../../../models/SongsApiModels";
import { fetchSongDetails, fetchSongbookMetadata } from "../../../../services/SongsApi";
import { CreateSongForm } from "../../../../components/forms/CreateSongForm";
import { songWithLyricsToSongFormInput } from "../../../../utils/SongFormUtils";
import Screen, { CONTAINER } from "../../../../components/Screen";
import LoadingSpinner from "../../../../components/LoadingSpinner";

export default function Page() {
  const { songbookId, songNumber: songNumberStr }: { songbookId: string; songNumber: string } = useLocalSearchParams();
  const songNumber = parseInt(songNumberStr, 10);
  const [song, setSong] = useState<SongWithLyrics>();
  const navigation = useNavigation();

  useEffect(() => {
    fetchSongDetails(songbookId, songNumber)
      .then(setSong)
      .catch(() => {});
    fetchSongbookMetadata(songbookId)
      .then((meta) => navigation.setOptions({ title: `Editing ${meta.fullName} #${songNumber}` }))
      .catch(() => {});
  }, [songbookId, songNumber]);

  return (
    <Screen>
      {!song ? (
        <LoadingSpinner />
      ) : (
        <ScrollView className="flex-1" contentContainerClassName={CONTAINER.wide + " pt-6 pb-16 animate-fade-in"}>
          <Text className="mb-4 text-sm font-medium text-accent-light dark:text-accent-dark">
            Note: Song editing disabled until login is implemented
          </Text>
          {/* Without onSubmit, the form's submit button is disabled. */}
          <CreateSongForm defaultValues={songWithLyricsToSongFormInput(song)} submitLabel="Save changes" />
        </ScrollView>
      )}
    </Screen>
  );
}
