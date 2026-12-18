const expoPreset = require("jest-expo/jest-preset");

module.exports = {
  preset: "jest-expo",
  // uuid only ships ES modules, so Babel has to transform it along with the packages jest-expo already allows.
  transformIgnorePatterns: expoPreset.transformIgnorePatterns.map((pattern) =>
    pattern.replace("/node_modules/(?!(", "/node_modules/(?!(uuid|")
  ),
};
