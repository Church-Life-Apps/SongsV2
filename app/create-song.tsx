import { CreateSongForm } from "../components/forms/CreateSongForm";
import { useNavigation } from "expo-router";
import React, { useEffect } from "react";
import { ScrollView, Text, View } from "react-native";
import Screen, { CONTAINER } from "../components/Screen";

export default function Page() {
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({ title: "Propose a Song" });
  }, []);

  return (
    <Screen>
      <ScrollView className="flex-1" contentContainerClassName={CONTAINER.wide + " pt-6 pb-16 animate-fade-in"}>
        <View className="self-start mb-4 rounded-full border border-accent-light dark:border-accent-dark px-3 py-1">
          <Text className="text-xs font-semibold text-accent-light dark:text-accent-dark">Coming soon!</Text>
        </View>
        {/* Proposals aren't supported yet: without onSubmit, the form's submit button is disabled. */}
        <CreateSongForm />
      </ScrollView>
    </Screen>
  );
}
