import React from "react";
import { LyricType } from "../../../models/SongsApiModels";
import SelectField from "./SelectField";

interface LyricTypePickerProps {
  value?: LyricType;
  onValueChange?: (type: LyricType) => void;
  label?: string;
  className?: string;
}

export const friendlyVerseName: Record<LyricType, string> = {
  [LyricType.LYRIC_TYPE_VERSE]: "Verse",
  [LyricType.LYRIC_TYPE_CHORUS]: "Chorus",
  [LyricType.LYRIC_TYPE_PRECHORUS]: "Pre-Chorus",
  [LyricType.LYRIC_TYPE_BRIDGE]: "Bridge",
};

const options = Object.values(LyricType).map((type) => ({ label: friendlyVerseName[type], value: type }));

const LyricTypePicker = ({
  value = LyricType.LYRIC_TYPE_VERSE,
  onValueChange = () => {},
  label,
  className,
}: LyricTypePickerProps) => (
  <SelectField label={label} value={value} options={options} onChange={onValueChange} className={className} />
);

export default LyricTypePicker;
