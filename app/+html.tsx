import { ScrollViewStyleReset } from "expo-router/html";
import React, { type PropsWithChildren } from "react";

// Light is the default theme; dark only applies when chosen in Settings.
// Applies the saved color scheme and font size before first paint, so there is no light/dark flash on load.
const restorePreferences = `
(function () {
  try {
    var scheme = localStorage.getItem("colorScheme");
    if (scheme === "dark") document.documentElement.classList.add("dark");
    var fontSize = localStorage.getItem("fontSize");
    if (fontSize) document.documentElement.style.fontSize = fontSize;
  } catch (e) {}
})();
`;

export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no, viewport-fit=cover" />
        <script dangerouslySetInnerHTML={{ __html: restorePreferences }} />
        <ScrollViewStyleReset />
      </head>
      <body>{children}</body>
    </html>
  );
}
