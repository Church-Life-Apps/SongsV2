import { useLocalSearchParams, useNavigation } from "expo-router";
import React, { useState, useEffect } from "react";
import { ScrollView } from "react-native";
import { PendingSong, SongWithLyrics } from "../../../../models/SongsApiModels";
import { createSong, fetchSongDetails, fetchSongbookMetadata } from "../../../../services/SongsApi";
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

  const onSubmit = (data: PendingSong) => {
    data.id = song!.id;
    data.lyrics = data.lyrics.map((lyric) => ({ ...lyric, songId: song!.id }));
    return createSong(data).then((response) => response.status === 200);
  };

  return (
    <Screen>
      {!song ? (
        <LoadingSpinner />
      ) : (
        <ScrollView className="flex-1" contentContainerClassName={CONTAINER.wide + " pt-6 pb-16 animate-fade-in"}>
          <CreateSongForm
            onSubmit={onSubmit}
            defaultValues={songWithLyricsToSongFormInput(song)}
            submitLabel="Save changes"
          />
        </ScrollView>
      )}
    </Screen>
  );
}
