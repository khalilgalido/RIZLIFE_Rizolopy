import type { CharDossier, Ch } from "./types";

export const CH: Ch[] = [
  {
    id: "rizal",
    n: "José Rizal",
    e: "🎓",
    c: "#6d1a2a",
    real: true,
    d: "Physician, writer and national hero from Calamba, Laguna.",
  },
  {
    id: "bracken",
    n: "Josephine Bracken",
    e: "🌹",
    c: "#1f4d36",
    real: true,
    d: "Companion of Rizal in Dapitan, born in Hong Kong to an Irish family.",
  },
  {
    id: "paciano",
    n: "Paciano",
    e: "🌾",
    c: "#7a4a2b",
    real: true,
    d: "Rizal’s elder brother and lifelong supporter.",
  },
  {
    id: "leonor",
    n: "Leonor Rivera",
    e: "🎻",
    c: "#e58fb4",
    real: true,
    d: "Rizal’s longtime sweetheart, from Camiling, Tarlac.",
  },
  {
    id: "ibarra",
    n: "Crisostomo Ibarra",
    e: "📜",
    c: "#1f3a7a",
    real: false,
    d: "Fictional idealist who returns from Europe in Noli Me Tangere.",
  },
  {
    id: "clara",
    n: "Maria Clara",
    e: "🌸",
    c: "#b8913a",
    real: false,
    d: "Fictional heroine of the Noli, Ibarra’s beloved.",
  },
  {
    id: "elias",
    n: "Elias",
    e: "🛶",
    c: "#2f7f8f",
    real: false,
    d: "Fictional boatman and rebel, loyal friend of Ibarra.",
  },
  {
    id: "damaso",
    n: "Padre Damaso",
    e: "⛪",
    c: "#3a2a2a",
    real: false,
    d: "Fictional domineering friar, antagonist of the Noli.",
  },
];

export const CHD: Record<string, CharDossier> = {
  rizal: {
    cls: "Historical figure · The national hero",
    bio: "José Rizal (1861–1896) was born in Calamba, Laguna. A physician, writer and reformer, he studied in Manila, Madrid, Paris and Heidelberg, wrote the novels Noli Me Tangere and El Filibusterismo, and was executed at Bagumbayan on 30 December 1896.",
    rizal:
      "He is the heart of the game: every property on the board marks a place in his life or in his novels.",
    ctx: "Rizal belonged to the Propaganda Movement, a circle of Filipinos in Spain who argued for reforms in the colony.",
    fact: "Besides medicine and writing, Rizal also practiced sculpture, painting and poetry.",
    note: "Documented: his dates, travels and writings. Popular portrayal: the dark-coated image comes from photographs; this portrait is a stylized engraving, not a likeness.",
  },
  bracken: {
    cls: "Historical figure · Rizal’s companion in Dapitan",
    bio: "Josephine Bracken was born in Hong Kong in 1876 to Irish parents. In 1895 she came to Dapitan with her adoptive father, George Taufer, who sought treatment for his eyes, and she stayed to live with Rizal. She later left the Philippines and died in Hong Kong in 1902.",
    rizal: "She was Rizal’s companion during the last part of his exile in Dapitan.",
    ctx: "Some accounts say they were married shortly before his execution; historians debate whether a ceremony took place.",
    fact: "Accounts say Rizal gave her a copy of the Imitation of Christ as a keepsake before his death.",
    note: "Documented: her stay in Dapitan and her bond with Rizal. Debated: any marriage. Portrayals vary; this portrait is imagined from period dress.",
  },
  paciano: {
    cls: "Historical figure · Rizal’s elder brother",
    bio: "Paciano Rizal Mercado (1851–1930) was about ten years older than José. As a student in Manila he lived with Fr. José Burgos. He helped manage the family’s lands, and later served in the revolutionary army in Laguna.",
    rizal:
      "He encouraged Rizal’s studies and supported his journey to Spain. Rizal’s letters to him tell us about his life abroad.",
    ctx: "The 1872 execution of Fr. Burgos and two other priests (GomBurZa) shaped both brothers’ outlook.",
    fact: "As a student Paciano lived in the house of Fr. José Burgos, whom Rizal later honored in his dedication of El Filibusterismo.",
    note: "Documented: his role as brother and supporter. Few portraits exist, so this illustration is imagined from period dress.",
  },
  leonor: {
    cls: "Historical figure · Rizal’s sweetheart",
    bio: "Leonor Rivera (1867–1893) came from Camiling, Tarlac. She and Rizal were sweethearts for years and kept in touch by letter while he studied in Europe. She married Henry Kipping, an English engineer, in 1890 or 1891 (sources differ), and died in 1893.",
    rizal:
      "Rizal wrote to her from Europe; accounts say her mother intercepted letters and discouraged the match.",
    ctx: "Many readers believe she inspired Maria Clara in the Noli. That is a popular belief, not a proven fact.",
    fact: "Rizal reportedly met Leonor while living at her family’s home during his student years in Manila.",
    note: "Documented: the relationship and her later marriage. Popular portrayal: the claim that she is the ‘real’ Maria Clara.",
  },
  ibarra: {
    cls: "Fictional character · Noli Me Tangere (1887)",
    bio: "Crisostomo Ibarra returns to the fictional town of San Diego after seven years of study in Europe. He plans to build a school, but his enemies turn the town against him and he is accused of rebellion. In El Filibusterismo, the jeweler Simoun is revealed to be Ibarra in disguise.",
    rizal:
      "Ibarra is Rizal’s creation. Some see echoes of Rizal’s European education and reformist ideas in him, but he is not Rizal.",
    ctx: "His story shows the clash between peaceful reform and radical action that runs through both novels.",
    fact: "His planned school reflects the belief in education as a path to progress that Rizal himself held.",
    note: "Fictional. Ibarra never existed; the portrait is imagined as a Europe-educated gentleman in mourning clothes.",
  },
  clara: {
    cls: "Fictional character · Noli Me Tangere",
    bio: "María Clara is Ibarra’s beloved. Raised as the daughter of Capitán Tiago, she is in fact the secret daughter of Padre Dámaso. After Ibarra is condemned, she enters a convent.",
    rizal: "A creation of Rizal. The popular belief that Leonor Rivera inspired her is not proven.",
    ctx: "The name later became shorthand for a demure ideal of Filipina womanhood, and for a formal style of dress.",
    fact: "The term ‘María Clara gown’ came into use after the novel; the dress style itself was worn earlier.",
    note: "Fictional. The portrait is imagined from the novel and 19th-century fashion.",
  },
  elias: {
    cls: "Fictional character · Noli Me Tangere",
    bio: "Elías is a mysterious boatman and fugitive who saves Ibarra’s life and becomes his friend. He believes Spanish rule demands radical change, while Ibarra at first favors reform. Near the end of the Noli he is wounded and dies after helping Ibarra escape.",
    rizal: "A creation of Rizal who stands for a more radical answer to injustice.",
    ctx: "Through Elías the novel explores the question of reform versus revolution.",
    fact: "Elías dies hoping for a dawn he will not live to see, one of the Noli’s best-known passages.",
    note: "Fictional. The portrait is imagined: a rural boatman of the 1880s.",
  },
  damaso: {
    cls: "Fictional character · Noli Me Tangere",
    bio: "Padre Dámaso Verdolagas is a Franciscan friar and former parish priest of San Diego. He is Ibarra’s enemy, treats townspeople arrogantly, and is later revealed to be María Clara’s biological father.",
    rizal:
      "Rizal created him to illustrate the friars’ abuses of power as he saw them; the novel angered the religious orders and colonial authorities.",
    ctx: "A colonial censorship commission recommended banning the Noli in 1887, and its portrayal of friars drew strong reactions.",
    fact: "In the Noli, Dámaso is succeeded as parish priest of San Diego by Padre Salví.",
    note: "Fictional. Dámaso is not a portrait of one real friar; he represents Rizal’s criticism of friar abuses.",
  },
};
