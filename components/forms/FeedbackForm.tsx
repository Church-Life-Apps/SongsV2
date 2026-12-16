import React from "react";
import { Controller, useForm } from "react-hook-form";
import { View, Text } from "react-native";
import { Feather } from "@expo/vector-icons";
import { submitFeedback } from "../../services/FeedbackApi";
import { TextInputGroup } from "./components";
import Button from "../Button";

export interface Feedback {
  title: string;
  from: string;
  message: string;
}

export const FeedbackForm = () => {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [status, setStatus] = React.useState<"idle" | "success" | "error">("idle");
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Feedback>({
    defaultValues: { title: "", from: "", message: "" },
  });

  const onSubmit = handleSubmit((data) => {
    setStatus("idle");
    setIsSubmitting(true);
    submitFeedback(data)
      .then((response) => {
        if (response.ok) {
          setStatus("success");
          reset();
        } else {
          setStatus("error");
        }
      })
      .catch(() => setStatus("error"))
      .finally(() => setIsSubmitting(false));
  });

  return (
    <View>
      <Text className="text-sm text-muted-light dark:text-muted-dark mb-4">
        Request a feature or report a lyric correction. We read every message.
      </Text>
      <Controller
        name="from"
        control={control}
        rules={{ required: "Please enter your name" }}
        disabled={isSubmitting}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInputGroup
            label="Name"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.from?.message}
            autoComplete="name"
          />
        )}
      />
      <Controller
        name="title"
        control={control}
        rules={{ required: "Please add a subject" }}
        disabled={isSubmitting}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInputGroup
            label="Subject"
            placeholder="e.g. Typo in SHL #12, verse 2"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.title?.message}
          />
        )}
      />
      <Controller
        name="message"
        control={control}
        rules={{ required: "Please write a message" }}
        disabled={isSubmitting}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInputGroup
            label="Message"
            inputMode="text"
            multiline
            numberOfLines={4}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.message?.message}
          />
        )}
      />
      <View className="flex-col-reverse sm:flex-row sm:items-center justify-end gap-3">
        {status === "success" && (
          <View className="flex-row items-center gap-2 animate-fade-in">
            <Feather name="check-circle" size={16} color="#16a34a" />
            <Text className="text-sm font-medium text-green-700 dark:text-green-400">Thanks for your feedback!</Text>
          </View>
        )}
        {status === "error" && (
          <Text className="text-sm font-medium text-red-600 dark:text-red-400 animate-fade-in">
            Something went wrong. Please try again later.
          </Text>
        )}
        <Button variant="primary" title="Send feedback" loading={isSubmitting} onPress={onSubmit} />
      </View>
    </View>
  );
};
