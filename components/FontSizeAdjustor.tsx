import React, { useEffect, useState } from "react";
import SegmentedControl from "./SegmentedControl";
import { DEFAULT_FONT_SIZE, FONT_SIZES } from "../utils/Constants";
import { applyFontSize, loadFontSize, saveFontSize } from "../utils/Preferences";

const FontSizeAdjustor = ({ className }: { className?: string }) => {
  const [fontSize, setFontSize] = useState<string>(DEFAULT_FONT_SIZE);

  useEffect(() => {
    loadFontSize().then(setFontSize);
  }, []);

  const onChange = (newFontSize: string) => {
    setFontSize(newFontSize);
    applyFontSize(newFontSize);
    saveFontSize(newFontSize);
  };

  return (
    <SegmentedControl
      options={FONT_SIZES}
      value={fontSize}
      onChange={onChange}
      accessibilityLabel="Font size"
      className={className}
    />
  );
};

export default FontSizeAdjustor;
