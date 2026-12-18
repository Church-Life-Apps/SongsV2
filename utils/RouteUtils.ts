/**
 * The static export renders the not-found page by visiting "/+not-found", which Expo Router matches to
 * /[songbookId]. That route has to render the not-found page itself, or the exported HTML would be a songbook page.
 */
export function isNotFoundPrerender(params: object | undefined): boolean {
  return !!params && "songbookId" in params && params.songbookId === "+not-found";
}
