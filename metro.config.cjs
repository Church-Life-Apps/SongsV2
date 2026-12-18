// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname, { isCSSEnabled: true });

// inlineRem: false keeps rem sizes dynamic on native, so the text size setting works there too.
module.exports = withNativeWind(config, { input: "./styles/tailwind-styles.css", inlineRem: false });
