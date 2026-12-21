import type { Card } from "./types";

export const NOLI: Card[] = [
  {
    t: "You finished a chapter in Berlin. Collect 200 Piso.",
    a: 200,
    f: "Rizal finished Noli Me Tangere in Berlin in 1887.",
  },
  {
    t: "Your work on Noli Me Tangere gained recognition. Collect 100 Piso.",
    a: 100,
    f: "The Noli was printed in Berlin with financial help from Máximo Viola.",
  },
  {
    t: "A letter of support arrives from Leitmeritz. Collect 75 Piso.",
    a: 75,
    f: "Rizal and Ferdinand Blumentritt wrote to each other for years.",
  },
  {
    t: "You tutored fellow students. Collect 50 Piso.",
    a: 50,
    f: "Rizal was a polyglot who learned many languages.",
  },
];

export const FILI: Card[] = [
  {
    t: "Your letter was intercepted. Pay 50 Piso.",
    a: -50,
    f: "Rizal’s writings and letters were closely watched by Spanish authorities.",
  },
  {
    t: "Your plans encountered unexpected obstacles. Pay 100 Piso.",
    a: -100,
    f: "Printing El Filibusterismo in Ghent was delayed by lack of funds.",
  },
  {
    t: "A land dispute hits the family in Calamba. Pay 75 Piso.",
    a: -75,
    f: "Rizal’s family was caught up in a land dispute with the friar estate in Calamba.",
  },
  {
    t: "Passage fare to Hong Kong. Pay 25 Piso.",
    a: -25,
    f: "Rizal left for Hong Kong in 1891 and returned to Manila in 1892.",
  },
];
