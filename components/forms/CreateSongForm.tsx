import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import Button from "../Button";
import { TextInputGroup } from "./components";
import { useForm, Controller } from "react-hook-form";
import LyricsCreator from "./components/LyricsCreator";
import { LyricField } from "./components/VerseCreator";
import SelectField from "./components/SelectField";
import { fetchSongbooks } from "../../services/SongsApi";
import { LyricType, PendingSong, Songbook, SongWithLyrics } from "../../models/SongsApiModels";
import LyricComponent from "../LyricComponent";
import { SectionLabel } from "../Screen";
import { songFormInputToPendingSong, songFormInputToSongWithLyrics } from "../../utils/SongFormUtils";

interface CreateSongFormProps {
  /** Resolve to true on success; the form shows an inline status either way. Omit to disable submitting. */
  onSubmit?: (data: PendingSong) => Promise<boolean>;
  defaultValues?: ICreateSongFormInput;
  submitLabel?: string;
}

export interface ICreateSongFormInput {
  bookId: string;
  number: string;
  title: string;
  songwriter: string;
  composer: string;
  presentationOrder: string;
  imageUrl: string;
  lyrics: LyricField[];
}

const REQUIRED = "Required";

export const CreateSongForm = ({ onSubmit, defaultValues, submitLabel = "Submit song" }: CreateSongFormProps) => {
  const [songbooks, setSongbooks] = useState<Songbook[]>([]);
  const [songPreview, setSongPreview] = useState<SongWithLyrics>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const {
    control,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<ICreateSongFormInput>({
    defaultValues: {
      bookId: defaultValues?.bookId || "sfog",
      number: defaultValues?.number || "",
      title: defaultValues?.title || "",
      songwriter: defaultValues?.songwriter || "",
      composer: defaultValues?.composer || "",
      presentationOrder: defaultValues?.presentationOrder || "",
      imageUrl: defaultValues?.imageUrl || "",
      lyrics: defaultValues?.lyrics || [{ lyricType: LyricType.LYRIC_TYPE_VERSE, text: "" }],
    },
  });

  useEffect(() => {
    fetchSongbooks()
      .then(setSongbooks)
      .catch(() => {});

    if (defaultValues !== undefined) {
      setSongPreview(songFormInputToSongWithLyrics(defaultValues));
    }

    const watchSubscription = watch((value) =>
      setSongPreview(songFormInputToSongWithLyrics(value as ICreateSongFormInput))
    );
    return () => watchSubscription.unsubscribe();
  }, [watch]);

  const submit = handleSubmit((data) => {
    if (!onSubmit) return;
    setStatus("idle");
    setIsSubmitting(true);
    onSubmit(songFormInputToPendingSong(data))
      .then((ok) => setStatus(ok ? "success" : "error"))
      .catch(() => setStatus("error"))
      .finally(() => setIsSubmitting(false));
  });

  const hasPreviewContent = !!songPreview && (songPreview.title !== "" || songPreview.lyrics.some((l) => l.lyrics));

  return (
    <View className="flex-col lg:flex-row gap-8 lg:items-start">
      {/* Form column */}
      <View className="flex-1 min-w-0">
        <SectionLabel>Details</SectionLabel>
        <View className="flex-col sm:flex-row sm:gap-3">
          <Controller
            control={control}
            rules={{ required: REQUIRED }}
            name="bookId"
            render={({ field: { onChange, value } }) => (
              <SelectField
                label="Book"
                value={value}
                onChange={onChange}
                options={songbooks.map((book) => ({ label: book.fullName, value: book.id }))}
                className="flex-1"
              />
            )}
          />
          <Controller
            control={control}
            rules={{ required: REQUIRED, pattern: { value: /^\d+$/, message: "Numbers only" } }}
            name="number"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInputGroup
                label="Number"
                inputMode="numeric"
                keyboardType="numeric"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.number?.message}
                containerClassName="sm:w-32"
              />
            )}
          />
        </View>
        <Controller
          control={control}
          rules={{ required: REQUIRED }}
          name="title"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInputGroup
              label="Title"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.title?.message}
            />
          )}
        />
        <View className="flex-col sm:flex-row sm:gap-3">
          <Controller
            control={control}
            rules={{ maxLength: { value: 100, message: "100 characters max" } }}
            name="songwriter"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInputGroup
                label="Songwriter"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.songwriter?.message}
                containerClassName="flex-1"
              />
            )}
          />
          <Controller
            control={control}
            rules={{ maxLength: { value: 100, message: "100 characters max" } }}
            name="composer"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInputGroup
                label="Composer"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.composer?.message}
                containerClassName="flex-1"
              />
            )}
          />
        </View>
        <Controller
          control={control}
          rules={{ required: REQUIRED }}
          name="presentationOrder"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInputGroup
              label="Presentation order"
              placeholder="v1 c1 v2 c1"
              helperText="Section shorthands in the order they're sung: v = verse, c = chorus, p = pre-chorus, b = bridge."
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.presentationOrder?.message}
              autoCapitalize="none"
            />
          )}
        />
        <Controller
          control={control}
          name="imageUrl"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInputGroup
              label="Sheet music image URL(s)"
              placeholder="https://…"
              helperText="Optional. Separate multiple URLs with a semicolon."
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              autoCapitalize="none"
              inputMode="url"
            />
          )}
        />

        <SectionLabel className="mt-4">Lyrics</SectionLabel>
        <Controller
          control={control}
          rules={{ required: true }}
          name="lyrics"
          render={({ field: { onChange, value } }) => (
            <LyricsCreator value={value as LyricField[]} onChange={onChange} />
          )}
        />

        <View className="mt-8 flex-col-reverse sm:flex-row sm:items-center justify-end gap-3">
          {status === "success" && (
            <Text className="text-sm font-medium text-green-700 dark:text-green-400 animate-fade-in">Saved.</Text>
          )}
          {status === "error" && (
            <Text className="text-sm font-medium text-red-600 dark:text-red-400 animate-fade-in">
              Couldn&apos;t save the song. Please try again.
            </Text>
          )}
          {Object.keys(errors).length > 0 && status === "idle" && (
            <Text className="text-sm text-red-600 dark:text-red-400">Please fix the highlighted fields.</Text>
          )}
          {!onSubmit && (
            <Text className="text-sm font-medium text-accent-light dark:text-accent-dark">Coming soon!</Text>
          )}
          <Button variant="primary" title={submitLabel} loading={isSubmitting} disabled={!onSubmit} onPress={submit} />
        </View>
      </View>

      {/* Live preview column */}
      <View className="w-full lg:w-[400px] lg:sticky lg:top-6">
        <SectionLabel>Preview</SectionLabel>
        <View className="rounded-xl border border-line-light dark:border-line-dark bg-surface-light dark:bg-surface-dark px-5 py-6">
          {hasPreviewContent && songPreview ? (
            <LyricComponent songData={songPreview} removeDuplicates={false} displayChords={false} linkAuthor={false} />
          ) : (
            <Text className="text-sm text-center text-muted-light dark:text-muted-dark py-8">
              Start typing to see a preview.
            </Text>
          )}
        </View>
      </View>
    </View>
  );
};
