import { CreateSongForm } from "../components/forms/CreateSongForm";
import { useNavigation } from "expo-router";
import React, { useEffect } from "react";
import { ScrollView } from "react-native";
import { PendingSong } from "../models/SongsApiModels";
import { createSong } from "../services/SongsApi";
import Screen, { CONTAINER } from "../components/Screen";

export default function Page() {
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({ title: "Propose a Song" });
  }, []);

  const onSubmit = (data: PendingSong) => createSong(data).then((response) => response.status === 201);

  return (
    <Screen>
      <ScrollView className="flex-1" contentContainerClassName={CONTAINER.wide + " pt-6 pb-16 animate-fade-in"}>
        <CreateSongForm onSubmit={onSubmit} />
      </ScrollView>
    </Screen>
  );
}
