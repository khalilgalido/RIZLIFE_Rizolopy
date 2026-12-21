import type { ArchChapter, TimelineEntry } from "./types";

export const ARCH: ArchChapter[] = [
  {
    id: "early",
    t: "Early Life",
    g: "br",
    ov: "José Protasio Rizal Mercado y Alonso Realonda was born on 19 June 1861 in Calamba, Laguna, the seventh of eleven children. His mother, Teodora Alonso, taught him his first lessons, and at about the age of nine he was sent to school in Biñan.",
    ev: [
      ["1861", "Born in Calamba, Laguna."],
      ["c. 1870", "Goes to school in Biñan under Justiniano Aquino Cruz."],
      ["1872", "The priests Gómez, Burgos and Zamora (GomBurZa) are executed in Manila."],
    ],
    pl: [
      ["Calamba", 0, "His birthplace and family home, a town on the shore of Laguna de Bay."],
      ["Biñan", 0, "As a boy Rizal studied here under the teacher Justiniano Aquino Cruz."],
    ],
    ft: [
      "Rizal’s mother was well educated for her time and was his first teacher.",
      "Rizal later dedicated El Filibusterismo to the three priests executed in 1872.",
    ],
  },
  {
    id: "manila",
    t: "Manila Education",
    g: "lb",
    ov: "Rizal entered the Ateneo Municipal de Manila in 1872 and earned his Bachelor of Arts in 1877. He then studied at the University of Santo Tomas, first philosophy and letters and then medicine, before leaving for Spain in 1882. In his day, both schools stood inside the walled city of Intramuros.",
    ev: [
      ["1872", "Enters the Ateneo Municipal de Manila."],
      ["1877", "Receives his Bachelor of Arts from the Ateneo."],
      ["1877–78", "Enrolls at UST: philosophy and letters, then medicine."],
      ["1882", "Leaves for Spain to continue his studies."],
    ],
    pl: [
      ["Ateneo", 0, "The Jesuit-run school where he excelled in his studies and wrote poetry."],
      ["UST", 0, "The Dominican-run university where he studied until 1882."],
      [
        "Intramuros",
        0,
        "The walled colonial city, seat of Spanish government and church, which housed both schools in his time.",
      ],
    ],
    ft: [
      "UST moved from Intramuros to its present Sampaloc campus in the 1920s.",
      "Rizal sailed for Spain in 1882 to pursue medicine in Madrid.",
    ],
  },
  {
    id: "europe",
    t: "European Travels",
    g: "pk",
    ov: "Rizal arrived in Barcelona in 1882 and enrolled at the Universidad Central de Madrid, completing his medical studies in 1884. In 1885–86 he trained in ophthalmology in Paris. He began writing Noli Me Tangere during these years.",
    ev: [
      ["1882", "Arrives in Barcelona, then enrolls in Madrid."],
      ["1884", "Completes his medical studies in Madrid."],
      ["1885", "Moves to Paris to train under Dr. Louis de Wecker."],
    ],
    pl: [
      ["Madrid", 0, "Where he studied and met other Filipino students and reformers."],
      ["Barcelona", 0, "His first stop in Spain after the voyage from Manila in 1882."],
      ["Paris", 0, "Where he worked in the eye clinic of Dr. Louis de Wecker in 1885–86."],
    ],
    ft: [
      "Rizal began drafting Noli Me Tangere while studying in Madrid.",
      "His 1882 voyage passed through the Suez Canal and ports such as Singapore and Naples.",
    ],
  },
  {
    id: "germany",
    t: "Germany and Austria",
    g: "or",
    ov: "In February 1886 Rizal went to Heidelberg to continue ophthalmology under Dr. Otto Becker. He moved to Berlin in November 1886, where he finished Noli Me Tangere and had it printed in March 1887. That May he visited Leitmeritz, in Bohemia (now Litoměřice, Czech Republic), to meet his friend Ferdinand Blumentritt.",
    ev: [
      ["1886", "Arrives in Heidelberg (February) and moves to Berlin (November)."],
      ["1887", "The Noli is printed in Berlin (March); Rizal meets Blumentritt in Leitmeritz (May)."],
    ],
    pl: [
      [
        "Heidelberg",
        0,
        "Rizal studied eye surgery under Dr. Otto Becker and wrote a poem to the flowers of Heidelberg.",
      ],
      [
        "Berlin",
        0,
        "Where he finished the Noli and, with a loan from his friend Máximo Viola, had it printed.",
      ],
      [
        "Leitmeritz",
        0,
        "Home of the teacher and scholar Ferdinand Blumentritt, with whom Rizal had long corresponded.",
      ],
    ],
    ft: [
      "Blumentritt later wrote the prologue to Rizal’s annotated edition of Morga (1890).",
      "Máximo Viola lent Rizal money to print the Noli.",
    ],
  },
  {
    id: "travels",
    t: "International Travels",
    g: "rd",
    ov: "After the Noli appeared, Rizal returned to the Philippines in 1887 and left again in 1888. He traveled through Hong Kong, Japan and the United States to London, where he annotated Antonio de Morga’s history of the Philippines at the British Museum. El Filibusterismo was printed in Ghent in 1891. He then lived in Hong Kong until June 1892, practicing medicine.",
    ev: [
      ["1887", "Returns to the Philippines (August)."],
      ["1888", "Leaves again; reaches London after stops in Hong Kong, Japan and the United States."],
      ["1890", "His annotated edition of Morga is published."],
      ["1891", "El Filibusterismo is printed in Ghent (September)."],
      ["1891–92", "Lives and practices medicine in Hong Kong."],
      ["1892", "Returns to Manila (June) and founds La Liga Filipina (July)."],
    ],
    pl: [
      ["London", 0, "Rizal lived here in 1888–89 and studied at the British Museum."],
      ["Ghent", 0, "The Belgian city where El Filibusterismo was printed in 1891, where costs were lower."],
      ["Hong Kong", 0, "He opened an eye clinic here and drafted rules for La Liga Filipina."],
    ],
    ft: ["Rizal spent several weeks in Japan in 1888.", "El Filibusterismo is dedicated to GomBurZa."],
  },
  {
    id: "dapitan",
    t: "Exile in Dapitan",
    g: "yl",
    ov: "On 17 July 1892 Rizal arrived in Dapitan, in Mindanao, where he was exiled for four years. He practiced medicine, taught boys, farmed at Talisay and collected scientific specimens. In 1895 he met Josephine Bracken, who had come to Dapitan with her adoptive father.",
    ev: [
      ["1892", "Arrives in Dapitan (17 July)."],
      ["1892–96", "Practices medicine, farms and teaches boys."],
      ["1895", "Josephine Bracken arrives in Dapitan."],
      ["1896", "Leaves Dapitan (31 July) on his way to serve as a doctor in Cuba."],
    ],
    pl: [
      [
        "Relief Map",
        0,
        "Rizal made a large relief map of Mindanao in Dapitan, still a landmark associated with him.",
      ],
      ["Talisay Home", 0, "His farm and house at Talisay, where he lived during his exile."],
      ["Dapitan School", 0, "Rizal taught local boys languages, sciences and practical skills."],
    ],
    ft: [
      "A flying lizard was named Draco rizali for him in 1900; today it is classed as Draco guentheri.",
      "He helped build a water system for Dapitan.",
    ],
  },
  {
    id: "works",
    t: "Literary Works",
    g: "gr",
    ov: "Rizal wrote two novels, Noli Me Tangere (1887) and El Filibusterismo (1891), criticizing abuses in the colonial Philippines. Their characters and the town of San Diego are fiction, though some settings, such as Manila’s Binondo district, are real places.",
    ev: [
      ["1887", "Noli Me Tangere is printed in Berlin."],
      ["1890", "His essay on the Filipino’s supposed indolence appears in La Solidaridad."],
      ["1891", "El Filibusterismo is printed in Ghent."],
    ],
    pl: [
      [
        "Noli: San Diego",
        1,
        "A fictional town invented for the Noli. Readers often compare it to Rizal’s own Calamba.",
      ],
      [
        "Fili: Binondo",
        2,
        "Binondo is a real district of Manila. In the novel the jeweler Simoun, a fictional character, has a house on the Escolta, a commercial street there.",
      ],
      [
        "Ibarra’s School",
        1,
        "The school Ibarra plans for San Diego’s children is a fictional project in the Noli.",
      ],
    ],
    ft: [
      "Noli Me Tangere is Latin for ‘Touch me not’, words from the Gospel of John.",
      "Both novels were written in Spanish.",
    ],
  },
  {
    id: "final",
    t: "Final Days",
    g: "db",
    ov: "Rizal left Dapitan in July 1896. After the Philippine Revolution began in August, he was arrested while sailing to Spain, held in Barcelona, and sent back to Manila. He was tried by a military court, imprisoned in Fort Santiago, and executed at Bagumbayan on 30 December 1896, aged 35.",
    ev: [
      [
        "1896",
        "The Revolution begins in late August; Rizal is arrested on the way to Spain and returned to Manila in November.",
      ],
      ["26 Dec 1896", "A court-martial finds him guilty of rebellion and sentences him to death."],
      ["30 Dec 1896", "Executed by firing squad at Bagumbayan."],
    ],
    pl: [
      [
        "Fort Santiago",
        0,
        "The old Spanish fort in Intramuros where Rizal was imprisoned and wrote his last poem.",
      ],
      ["Bagumbayan", 0, "The field, now part of Rizal Park in Manila, where he was executed."],
    ],
    ft: [
      "Rizal did not title his last poem; the name Mi Último Adiós was added later.",
      "Rizal Day is observed each year on 30 December.",
    ],
  },
];

export const TL: TimelineEntry[] = [
  [1861, "Born in Calamba", 0],
  [1872, "Enters the Ateneo", 1],
  [1877, "B.A. from the Ateneo", 1],
  [1882, "Sails for Spain", 2],
  [1886, "Heidelberg and Berlin", 3],
  [1887, "Noli printed", 3],
  [1888, "London", 4],
  [1891, "El Fili printed", 4],
  [1892, "Exiled to Dapitan", 5],
  [1895, "Bracken arrives", 5],
  [1896, "Executed at Bagumbayan", 7],
];
