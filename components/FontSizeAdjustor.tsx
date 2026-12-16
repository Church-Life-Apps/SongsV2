import React, { useEffect, useState } from "react";
import SegmentedControl from "./SegmentedControl";
import { DEFAULT_FONT_SIZE, FONT_SIZES } from "../utils/Constants";

const FontSizeAdjustor = ({ className }: { className?: string }) => {
  const [fontSize, setFontSize] = useState<string>(DEFAULT_FONT_SIZE);

  useEffect(() => {
    const stored = window.localStorage.getItem("fontSize");
    if (stored && FONT_SIZES.some((size) => size.value === stored)) {
      setFontSize(stored);
    }
  }, []);

  const onChange = (newFontSize: string) => {
    setFontSize(newFontSize);
    document.documentElement.style.setProperty("font-size", newFontSize);
    window.localStorage.setItem("fontSize", newFontSize);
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
