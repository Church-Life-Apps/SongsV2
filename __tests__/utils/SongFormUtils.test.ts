import { LyricType, SongWithLyrics } from "../../models/SongsApiModels";
import { TEST_LYRIC_V1, TEST_LYRIC_V2, TEST_SONG_WITH_LYRIC } from "../../models/TempApiObjects";
import { songFormInputToPendingSong, songWithLyricsToSongFormInput } from "../../utils/SongFormUtils";

const editAndSave = (song: SongWithLyrics) => songFormInputToPendingSong(songWithLyricsToSongFormInput(song));
const textByNumber = (song: { lyrics: SongWithLyrics["lyrics"] }) =>
  Object.fromEntries(song.lyrics.map((l) => [`${l.lyricType}:${l.verseNumber}`, l.lyrics]));

test("Saving an unchanged song keeps its details and lyrics", () => {
  const saved = editAndSave(TEST_SONG_WITH_LYRIC);
  expect(saved.music).toBe(TEST_SONG_WITH_LYRIC.music);
  expect(saved.author).toBe(TEST_SONG_WITH_LYRIC.author);
  expect(saved.presentationOrder).toBe(TEST_SONG_WITH_LYRIC.presentationOrder);
  expect(textByNumber(saved)).toEqual(textByNumber(TEST_SONG_WITH_LYRIC));
});

test("Verses keep their numbers when they are sung out of order", () => {
  const song = { ...TEST_SONG_WITH_LYRIC, presentationOrder: "v2 c1 v1 v3" };
  expect(textByNumber(editAndSave(song))).toEqual(textByNumber(song));
});

test("Added sections are numbered within their own type", () => {
  const form = songWithLyricsToSongFormInput({
    ...TEST_SONG_WITH_LYRIC,
    presentationOrder: "v1 v2",
    lyrics: [TEST_LYRIC_V1, TEST_LYRIC_V2],
  });
  form.lyrics.push({ lyricType: LyricType.LYRIC_TYPE_CHORUS, text: "chorus" });
  form.lyrics.push({ lyricType: LyricType.LYRIC_TYPE_VERSE, text: "third" });
  const saved = textByNumber(songFormInputToPendingSong(form));
  expect(saved["LYRIC_TYPE_CHORUS:1"]).toBe("chorus");
  expect(saved["LYRIC_TYPE_VERSE:3"]).toBe("third");
});
