export const piso = (n: number): string => "₱ " + n.toLocaleString() + ".00";
export const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
export const fmt = (ms: number): string => {
  const s = Math.round(ms / 1000);
  return Math.floor(s / 60) + "m " + (s % 60) + "s";
};
