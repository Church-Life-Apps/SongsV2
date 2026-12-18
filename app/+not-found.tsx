import React from "react";
import Screen from "../components/Screen";
import { EmptyState } from "../components/SongList";

export default function Page() {
  return (
    <Screen>
      <EmptyState icon="music" text="Page not found." />
    </Screen>
  );
}
