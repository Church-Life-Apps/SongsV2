import AsyncStorage from "@react-native-async-storage/async-storage";
import { rem } from "nativewind";
import { applyFontSize, loadColorScheme, loadFontSize, saveColorScheme, saveFontSize } from "../../utils/Preferences";

jest.mock("@react-native-async-storage/async-storage", () =>
  jest.requireActual("@react-native-async-storage/async-storage/jest/async-storage-mock")
);

beforeEach(() => AsyncStorage.clear());

test("Defaults are used when nothing is stored", async () => {
  expect(await loadColorScheme()).toBe("light");
  expect(await loadFontSize()).toBe("16px");
});

test("Saved preferences are loaded back", async () => {
  await saveColorScheme("dark");
  await saveFontSize("20px");
  expect(await loadColorScheme()).toBe("dark");
  expect(await loadFontSize()).toBe("20px");
});

test("Invalid stored values fall back to the defaults", async () => {
  await AsyncStorage.setItem("colorScheme", "purple");
  await AsyncStorage.setItem("fontSize", "999px");
  expect(await loadColorScheme()).toBe("light");
  expect(await loadFontSize()).toBe("16px");
});

test("Storage failures don't throw", async () => {
  jest.mocked(AsyncStorage.getItem).mockRejectedValueOnce(new Error("blocked"));
  jest.mocked(AsyncStorage.setItem).mockRejectedValueOnce(new Error("blocked"));
  expect(await loadColorScheme()).toBe("light");
  await expect(saveFontSize("20px")).resolves.toBeUndefined();
});

test("The base size starts at the default and follows the chosen size", () => {
  expect(rem.get()).toBe(16);
  applyFontSize("20px");
  expect(rem.get()).toBe(20);
});
