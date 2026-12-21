/** Returns a number in [0, 1). Rules take one as an argument so tests can force dice, cards and quizzes. */
export type Rng = () => number;

/** Looks Math.random up on every call, so replacing it (as the browser tests do) takes effect. */
export const defaultRng: Rng = () => Math.random();

export const pick = <T>(a: readonly T[], rng: Rng): T => a[Math.floor(rng() * a.length)];
export const rollDie = (rng: Rng): number => 1 + Math.floor(rng() * 6);
