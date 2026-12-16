import React, { useEffect, useState } from "react";
import { Image, Platform, useWindowDimensions, View } from "react-native";
import ImageModal from "react-native-image-modal";
import Button from "./Button";

interface SheetMusicComponentProps {
  imageUrl: string;
}

const MAX_WIDTH = 720;
const HORIZONTAL_PADDING = 32;
const FALLBACK_RATIO = 1.4; // typical portrait hymn page (height / width)

const SheetMusicComponent: React.FC<SheetMusicComponentProps> = ({ imageUrl }) => {
  const { width: windowWidth } = useWindowDimensions();
  const [ratio, setRatio] = useState<number>(FALLBACK_RATIO);
  const width = Math.min(windowWidth - HORIZONTAL_PADDING, MAX_WIDTH);

  useEffect(() => {
    Image.getSize(
      imageUrl,
      (w, h) => w > 0 && setRatio(h / w),
      () => setRatio(FALLBACK_RATIO)
    );
  }, [imageUrl]);

  const handleDownload = async () => {
    if (Platform.OS !== "web") return; // TODO: support native platforms
    const blob = await fetch(imageUrl).then((response) => response.blob());
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.download = imageUrl.replace(/^.*[\\/]/, "");
    a.href = blobUrl;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(blobUrl);
  };

  return (
    <View className="items-center">
      <View className="rounded-lg overflow-hidden border border-line-light dark:border-line-dark bg-white">
        <ImageModal source={{ uri: imageUrl }} style={{ width, height: width * ratio }} resizeMode="contain" />
      </View>
      <Button onPress={handleDownload} variant="secondary" title="Download" icon="download" className="mt-4" />
    </View>
  );
};

export default SheetMusicComponent;
