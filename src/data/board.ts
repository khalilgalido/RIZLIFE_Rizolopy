import type { Group, Sq } from "./types";

export const GR: Record<string, Group> = {
  br: ["Early Life", "#7a4a2b", 60],
  lb: ["Manila Schooling", "#7ec8e3", 100],
  pk: ["Europe", "#e58fb4", 140],
  or: ["Germany & Austria", "#e8883a", 180],
  rd: ["Travels", "#c0392b", 220],
  yl: ["Exile in Dapitan", "#f0c93c", 260],
  gr: ["His Novels", "#2e7d4f", 300],
  db: ["Final Days", "#1f3a7a", 350],
};

const cnt: Record<string, number> = {};
const P = (n: string, g: string, ic: string, d: string): Sq => {
  const k = (cnt[g] = (cnt[g] || 0) + 1);
  return { t: "p", n, g, ic, d, pr: GR[g][2] + (k - 1) * 10 };
};
const N: Sq = { t: "n", n: "NOLI", ic: "📖" },
  F: Sq = { t: "f", n: "FILI", ic: "🗡️" };
const C = (n: string, ic: string, d: string): Sq => ({ t: "c", n, ic, d });

export const SQ: Sq[] = [
  C("START", "🚩", "Pass Start to collect 200 Piso."),
  P("Calamba", "br", "🏡", "Rizal’s birthplace, born 19 June 1861 in this Laguna town."),
  N,
  P("Biñan", "br", "✏️", "He studied here under Maestro Justiniano Cruz as a boy."),
  P("Ateneo", "lb", "🎓", "He earned his Bachelor of Arts at the Ateneo Municipal de Manila."),
  P("UST", "lb", "🏛️", "He studied at the University of Santo Tomas before leaving for Spain."),
  F,
  P("Intramuros", "lb", "🏰", "The walled city at the heart of Spanish-era Manila."),
  C("Dapitan Exile", "🏝️", "A quiet rest by the sea."),
  P("Madrid", "pk", "🏙️", "He studied medicine and philosophy at the Universidad Central."),
  P("Barcelona", "pk", "⛵", "His first stop in Spain after sailing from Manila in 1882."),
  N,
  P("Paris", "pk", "🗼", "He worked in ophthalmology under Dr. Louis de Wecker in 1885–86."),
  P("Heidelberg", "or", "🌸", "He trained in eye surgery here under Dr. Otto Becker in 1886."),
  P("Berlin", "or", "🖋️", "He finished Noli Me Tangere here; it was published in 1887."),
  P("Leitmeritz", "or", "🤝", "Home of his close friend Ferdinand Blumentritt."),
  C("Café Rest", "☕", "Rest and chat with fellow Filipinos abroad."),
  P("London", "rd", "🎡", "He annotated Morga’s history at the British Museum."),
  F,
  P("Ghent", "rd", "📕", "El Filibusterismo was printed here in 1891."),
  P("Hong Kong", "rd", "⚓", "He practiced as an eye doctor here in 1891–92."),
  P("Relief Map", "yl", "🗺️", "He built a relief map of Mindanao in Dapitan’s plaza."),
  P("Talisay Home", "yl", "🏠", "His farmhouse near the shore during his exile in Dapitan."),
  P("Dapitan School", "yl", "🍎", "He taught local boys in Dapitan."),
  C("Quiz Corner", "❓", "Answer a Rizal question for bonus Piso!"),
  N,
  P("Noli: San Diego", "gr", "⛲", "The fictional town where Noli Me Tangere takes place."),
  P("Fili: Binondo", "gr", "💎", "In the novel the jeweler Simoun has a house on the Escolta, in Binondo."),
  F,
  P("Ibarra’s School", "gr", "🏫", "Ibarra’s dream school for San Diego’s children."),
  P("Fort Santiago", "db", "🏯", "Rizal’s final prison, where he wrote Mi Último Adiós."),
  P("Bagumbayan", "db", "🌅", "Where Rizal was executed on 30 December 1896."),
];
