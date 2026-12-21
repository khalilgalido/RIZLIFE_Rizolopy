/** Measures time spent actually playing: it can be paused, and starts from the time already played. */
export function playClock(played = 0, now: () => number = Date.now) {
  let total = played,
    since: number | null = now();
  const read = () => total + (since == null ? 0 : Math.max(0, now() - since));
  return {
    read,
    pause() {
      total = read();
      since = null;
    },
    resume() {
      since ??= now();
    },
  };
}
