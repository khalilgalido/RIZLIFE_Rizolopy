/** Sound effects and music, synthesized with WebAudio. Nothing plays until the browser allows audio. */
let ctx: AudioContext | null = null;
const audio = (): AudioContext | null => {
  try {
    ctx = ctx || new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
};

/** Plays a tone of `f` Hz fading out over `d` seconds, starting `at` seconds from now. */
export const tone = (f: number, d: number, v = 0.05, type: OscillatorType = "sine", at = 0): void => {
  const a = audio();
  if (!a) return;
  const o = a.createOscillator(),
    g = a.createGain();
  o.type = type;
  o.frequency.value = f;
  g.gain.setValueAtTime(v, a.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + at + d);
  o.connect(g);
  g.connect(a.destination);
  o.start(a.currentTime + at);
  o.stop(a.currentTime + at + d);
};

let sfxOn = true;
export const setSfx = (on: boolean): void => void (sfxOn = on);

export type Sound = "dice" | "coin" | "card";
export const snd = (k: Sound): void => {
  if (!sfxOn) return;
  if (k === "dice") for (let i = 0; i < 4; i++) tone(180 + i * 40, 0.08, 0.05, "square", i * 0.07);
  if (k === "coin") {
    tone(880, 0.12, 0.06, "triangle");
    tone(1320, 0.2, 0.06, "triangle", 0.1);
  }
  if (k === "card") tone(520, 0.25, 0.05);
};

let timer: ReturnType<typeof setInterval> | null = null;
export const music = (on: boolean): void => {
  if (timer) clearInterval(timer);
  timer = null;
  if (!on) return;
  const sc = [220, 247, 262, 330, 392, 330, 262, 247];
  let i = 0;
  timer = setInterval(() => {
    tone(sc[i++ % 8], 1.4, 0.025);
    if (i % 4 === 0) tone(sc[(i + 3) % 8] / 2, 2, 0.02);
  }, 900);
};
