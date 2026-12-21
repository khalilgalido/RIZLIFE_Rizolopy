import type { Deviation } from "./reference";

/**
 * Every place where our rules knowingly differ from reference/Rizalopoly.html.
 * Everything else must stay the same as the original. See docs/DECISIONS.md.
 */
export const DEVIATIONS: Deviation[] = [
  {
    why: "An owner collects only what a bankrupt visitor has. The original paid the owner in full.",
    from: `up(n=>{n.ps[me].cash-=r;n.ps[o].cash+=r;n.st[o].rent+=r;say(n,\`\${p.n} paid \${r} Piso in rent to \${n.ps[o].n} for \${s.n}.\`);n.modal=set.nRent?{k:"rent",i,o,r,me}:null;`,
    to: `const paid=Math.min(r,p.cash);up(n=>{n.ps[me].cash-=r;n.ps[o].cash+=paid;n.st[o].rent+=paid;say(n,\`\${p.n} paid \${paid<r?"only "+paid+" of "+r:r} Piso in rent to \${n.ps[o].n} for \${s.n}.\`);n.modal=set.nRent?{k:"rent",i,o,r,me,...(paid<r?{paid}:{})}:null;`,
  },
];

/** Corrections to historical texts, and new quiz questions. Sources: docs/FACT_CHECK.md. */
export const CONTENT: Deviation[] = [
  {
    why: "The project is called Rizolopy.",
    from: 'n:"Rizalopoly Champion"',
    to: 'n:"Rizolopy Champion"',
  },
  {
    why: "Bracken was born in Hong Kong.",
    from: "Irish-born companion of Rizal during his exile in Dapitan.",
    to: "Companion of Rizal in Dapitan, born in Hong Kong to an Irish family.",
  },
  {
    why: "They met when he was about 18 and she about 13.",
    from: "Rizal’s childhood sweetheart from Camiling, Tarlac.",
    to: "Rizal’s longtime sweetheart, from Camiling, Tarlac.",
  },
  {
    why: "Paciano lived with Burgos; he studied at the Colegio de San José.",
    from: "He studied in Manila under Fr. José Burgos, helped",
    to: "As a student in Manila he lived with Fr. José Burgos. He helped",
  },
  {
    why: "As above.",
    from: "Paciano had studied under Fr. José Burgos, whom Rizal later honored",
    to: "As a student Paciano lived in the house of Fr. José Burgos, whom Rizal later honored",
  },
  {
    why: "A judgement we cannot source.",
    from: "are a key source about Rizal’s life abroad",
    to: "tell us about his life abroad",
  },
  {
    why: "Sources give both 1890 and 1891 for the marriage.",
    from: "In 1891 she married Henry Kipping, an English engineer, and she died in 1893.",
    to: "She married Henry Kipping, an English engineer, in 1890 or 1891 (sources differ), and died in 1893.",
  },
  {
    why: "We found no source for ‘well’ after.",
    from: "came into use well after the novel; the dress",
    to: "came into use after the novel; the dress",
  },
  {
    why: "The commission recommended a ban; sources disagree on whether it took effect.",
    from: "The Noli was banned by colonial authorities, and its portrayal",
    to: "A colonial censorship commission recommended banning the Noli in 1887, and its portrayal",
  },
  {
    why: "Sources give June 1869 or 1870 for his start in Biñan.",
    from: "and in 1870 he was sent to school in Biñan.",
    to: "and at about the age of nine he was sent to school in Biñan.",
  },
  {
    why: "As above.",
    from: '["1870","Begins schooling in Biñan under Justiniano Aquino Cruz."]',
    to: '["c. 1870","Goes to school in Biñan under Justiniano Aquino Cruz."]',
  },
  {
    why: "As above.",
    from: "Rizal studied here from 1870 under the teacher",
    to: "As a boy Rizal studied here under the teacher",
  },
  {
    why: "Viola’s loan paid for the printing, not the writing.",
    from: "Where he finished the Noli with a loan from his friend Máximo Viola and had it printed.",
    to: "Where he finished the Noli and, with a loan from his friend Máximo Viola, had it printed.",
  },
  {
    why: "The name is now a synonym of Draco guentheri.",
    from: "A species of flying lizard, Draco rizali, was named for him.",
    to: "A flying lizard was named Draco rizali for him in 1900; today it is classed as Draco guentheri.",
  },
  {
    why: "The novel gives Simoun a house on the Escolta, not a shop.",
    from: "Binondo is a real district of Manila. Simoun’s jewelry shop, which the game uses, is fiction set there.",
    to: "Binondo is a real district of Manila. In the novel the jeweler Simoun, a fictional character, has a house on the Escolta, a commercial street there.",
  },
  {
    why: "Arrested at sea on 30 September; jailed in Barcelona in October.",
    from: "Rizal is arrested in October and returned to Manila in November.",
    to: "Rizal is arrested on the way to Spain and returned to Manila in November.",
  },
  {
    why: "As for Binondo in the archive.",
    from: "Simoun’s jewelry shop was set in Binondo, Manila.",
    to: "In the novel the jeweler Simoun has a house on the Escolta, in Binondo.",
  },
  {
    why: "Six more questions; the original has only five.",
    from: 'It was printed in Ghent, Belgium, in 1891."}',
    to: 'It was printed in Ghent, Belgium, in 1891."},{"q":"In which town was Rizal born?","o":["Biñan","Camiling","Calamba","Dapitan"],"a":2,"x":"He was born in Calamba, Laguna, on 19 June 1861."},{"q":"Who lent Rizal the money to print Noli Me Tangere?","o":["Máximo Viola","Ferdinand Blumentritt","José Burgos","Otto Becker"],"a":0,"x":"His friend Máximo Viola paid for the printing in Berlin in 1887."},{"q":"To whom did Rizal dedicate El Filibusterismo?","o":["His mother","Leonor Rivera","The students of Madrid","The priests Gómez, Burgos and Zamora"],"a":3,"x":"The three priests, known as GomBurZa, were executed in Manila in 1872."},{"q":"Whose history of the Philippines did Rizal annotate and publish in 1890?","o":["Louis de Wecker","Antonio de Morga","George Taufer","Paciano Rizal"],"a":1,"x":"Morga’s Sucesos de las Islas Filipinas first appeared in 1609. Rizal copied it at the British Museum."},{"q":"Which society did Rizal found in Manila in July 1892?","o":["The Katipunan","La Solidaridad","La Liga Filipina","The Ateneo"],"a":2,"x":"He founded La Liga Filipina in Tondo on 3 July 1892. Within days he was arrested and sent to Dapitan."},{"q":"What did Rizal build in the plaza of Dapitan?","o":["A relief map of Mindanao","A lighthouse","A theater","A printing press"],"a":0,"x":"He made the large relief map with his former teacher, Fr. Francisco de Paula Sánchez. It is still there."}',
  },
];

/** Everything together: what the original would be with our changes made to it. */
export const ALL: Deviation[] = [...DEVIATIONS, ...CONTENT];
