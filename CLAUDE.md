# CLAUDE.md

## Project context

SongsV2 is a hymnal app ("Hymns and Spiritual Songs"): browse songbooks, search songs, read lyrics and view sheet music. Expo 54, React Native 0.81, React 19, expo-router 6, TypeScript (strict), NativeWind 4 on Tailwind 3. It targets web, iOS and Android from one codebase. There is no backend here; all data comes from an external REST API.

### Commands

- **Setup:** `npm install`, then copy `.env.example` to `.env.local` and set `EXPO_PUBLIC_API_URL` and `EXPO_PUBLIC_API_KEY`.
- **Run:** `npm run web`, `npm run ios`, `npm run android`, or `npm start`.
- **Type check:** `npx tsc --noEmit`
- **Format:** `npx prettier --check app components hooks models services utils __tests__ styles` (120 columns, double quotes, 2 spaces). Currently clean; keep it that way.
- **Lint:** `npx eslint .`
- **Tests:** `npm test` (runs once), or `npm run test:watch`. Config is in `jest.config.cjs`; packages that ship only ES modules, like `uuid`, must be allowed in `transformIgnorePatterns` there.
- **Deploy:** EAS; commands are in `README.md`. Never run `eas update` or `eas build` unless asked. `expo-updates` isn't installed, so `eas update` (still mentioned in the README) can't reach installed apps; every native release needs a new EAS build.

### Layout

- `app/`: routes. Pages own data fetching, loading/error state and navigation.
- `components/`: shared UI. `components/forms/` holds the react-hook-form forms, with their fields in `components/forms/components/`.
- `services/`: all API calls (`SongsApi.ts`, `FeedbackApi.ts`). Don't call the API with `fetch` elsewhere.
- `models/`: `SongsApiModels.ts` has API shapes, `LocalModels.ts` has display-only shapes, `TempApiObjects.ts` has test fixtures.
- `utils/`: helpers. Lyric parsing is in `LyricUtils.ts`; form/API conversion is in `SongFormUtils.ts`; saved theme and text size are in `Preferences.ts`.
- `hooks/useThemeColors.ts`: raw theme colors for the current color scheme.

Imports are relative; there is no path alias.

### Routes

| Path | File | Purpose |
| --- | --- | --- |
| `/` | `app/index.tsx` | Songbook list |
| `/[songbookId]` | `app/[songbookId]/index.tsx` | Song list and search within a book |
| `/[songbookId]/[songNumber]` | `app/[songbookId]/[songNumber]/index.tsx` | Lyrics and sheet music tabs |
| `/[songbookId]/[songNumber]/edit` | `app/[songbookId]/[songNumber]/edit/index.tsx` | Edit a song (disabled until login exists) |
| `/authors/[authorName]` | `app/authors/[authorName]/index.tsx` | An author's songs, grouped by book |
| `/create-song` | `app/create-song.tsx` | Propose a song (coming soon; can't submit) |
| `/settings` | `app/settings.tsx` | Theme, text size, feedback form |
| anything else | `app/+not-found.tsx` | Page not found |

- `/create-song` and the edit page aren't linked from the UI; they are reached by URL.
- `app/_layout.tsx` holds the Stack, header buttons, navigation theme and preference restore. `app/+html.tsx` is the web HTML shell.
- Opening a page directly puts `/` underneath it with a copy of that page's params. `app/index.tsx` clears them so the back arrow returns to a clean `/`; keep that if you edit it.
- Pages with dynamic titles call `navigation.setOptions({ title })`.

### Data and API

- Read functions in `services/` return parsed JSON without checking the HTTP status. Write functions return the raw `Response`, and callers check it.
- **Writes are real.** The feedback form sends data to whatever `EXPO_PUBLIC_API_URL` points to. Don't submit it while testing without permission.
- `/create-song` and the edit page can't submit: they render `CreateSongForm` without `onSubmit`, which disables the button. Song writes were removed from the app until login exists, so `EXPO_PUBLIC_API_KEY` is currently unused. `proposeSong` is unused and has a placeholder token.
- `EXPO_PUBLIC_*` values are bundled into the client, so they aren't secret. Never put a real secret in one.
- Songs are addressed in URLs by `songbookId` plus `number`; `id` is a UUID.
- `imageUrl` can hold several sheet music URLs separated by `;`. Each becomes a tab.
- Book covers are local files mapped by uppercase songbook id in `components/BookItem.tsx`; the API's `Songbook.imageUrl` isn't used. A new cover needs an entry there.

### Lyrics

- `presentationOrder` is a space-separated list such as `v1 c1 v2 c1`: `v` verse, `c` chorus, `p` pre-chorus, `b` bridge. Punctuation is stripped, not treated as a separator, so `v1,c1` without a space breaks.
- Sections missing from `presentationOrder` are appended at the end; unknown shorthands are skipped.
- Chords are inline in the lyric text, e.g. `[Eb]Great is Thy`. `parseLyricsWithChords` separates them. `LyricComponent` can show them, but every caller currently passes `displayChords={false}`.
- The form doesn't cover every song field. When edit saving returns, carry over the song's `id` (also each lyric's `songId`) and `audioUrl`, or saving will erase them.
- The form numbers sections of each type by position, so `convertSongToLyricFields` lists them in ascending verse number.

### Styling

- Use NativeWind `className` with the semantic tokens in `tailwind.config.js`: `background`, `surface`, `line`, `typography`, `muted`, `accent`. Each has `-light` and `-dark`, so always pair them: `bg-surface-light dark:bg-surface-dark`.
- For props that need a raw color (icons, `ActivityIndicator`, placeholders), use `useThemeColors()`. Also use its `isDark` rather than NativeWind's `colorScheme` when rendering; it avoids a hydration mismatch that leaves parts of the page light after a reload.
- Theme colors are duplicated. If you change one, update `tailwind.config.js`, `THEME` in `utils/Constants.ts`, the body colors in `styles/tailwind-styles.css`, and `iconColors` in `components/Button.tsx`.
- Wrap pages in `Screen` and use `CONTAINER.list`, `.reading` or `.wide` for content width (`components/Screen.tsx`).
- Reuse `Button`, `SegmentedControl`, `LoadingSpinner`, `EmptyState`, `SectionLabel`, `TextInputGroup` and `SelectField` before adding new UI. Icons are Feather, from `@expo/vector-icons`.
- Keep `accessibilityRole` and `accessibilityLabel` on interactive elements.
- Light is the default theme; dark is opt-in from Settings and doesn't follow the system.

### Platform differences

- Web is built with static output, so `window`, `document` and `localStorage` don't exist during prerender. Only use them in effects or event handlers.
- Theme and text size go through `utils/Preferences.ts`, which uses AsyncStorage. On web that is `localStorage`, and `app/+html.tsx` reads the same keys (`colorScheme`, `fontSize`) before first paint, so keep them in sync.
- Text size changes NativeWind's `rem` base. `inlineRem: false` in `metro.config.cjs` is what makes that work on native; don't remove it. Use rem-based classes, not fixed pixel sizes, for text.
- Exported HTML must match the browser's first render, or React logs hydration error #418 (only visible in an exported build, not the dev server; `npx expo export --platform web --dev` gives the full message). `app/_layout.tsx` loads the icon font for this reason, and `utils/RouteUtils.ts` handles the not-found page.
- Sheet music download only works on web.
- Guard new browser-only code with `Platform.OS === "web"`.

### Checking your work

Run the type check, lint, the Prettier check and the tests; all of them should pass. For UI changes, also look at the page with `npm run web`, in light and dark, at phone and desktop widths.

## Guidelines

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.