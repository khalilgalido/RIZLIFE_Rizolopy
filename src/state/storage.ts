/** localStorage as JSON. Every call tolerates blocked or full storage and unreadable values. */
export const LS = {
  get<T>(k: string, d: T): T {
    try {
      const v = localStorage.getItem(k);
      return v ? (JSON.parse(v) as T) : d;
    } catch {
      return d;
    }
  },
  set(k: string, v: unknown): void {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {
      /* storage blocked or full: the game still works, it just isn't remembered */
    }
  },
  del(k: string): void {
    try {
      localStorage.removeItem(k);
    } catch {
      /* see set */
    }
  },
};

export const KEY = {
  settings: "rz_set",
  profile: "rz_prof",
  progress: "rz_prog",
  achievements: "rz_ach",
  games: "rz_games",
  last: "rz_last",
  save: "rz_save",
} as const;

/** Removes this app's data only. The legacy game's keys start with "rizalopoly-" or "rizolopy-". */
export const clearAll = (): void => {
  try {
    Object.keys(localStorage)
      .filter((k) => k.startsWith("rz_"))
      .forEach((k) => localStorage.removeItem(k));
  } catch {
    /* storage blocked */
  }
};
