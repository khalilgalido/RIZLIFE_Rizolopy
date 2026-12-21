export const ROUTES = [
  "home",
  "play",
  "rules",
  "people",
  "archive",
  "honors",
  "profile",
  "prefs",
  "game",
  "results",
] as const;
export type Route = (typeof ROUTES)[number];
/** What a page is opened with: a character id (people), a chapter index (archive) or "resume" (game). */
export type RouteArg = string | number | null;
export type Go = (s: Route, a?: RouteArg) => void;

export const routeFromHash = (hash: string): Route => ROUTES.find((r) => r === hash.slice(1)) ?? "home";
