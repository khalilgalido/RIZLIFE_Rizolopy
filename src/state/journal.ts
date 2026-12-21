export type LogKind = "rent" | "buy" | "card" | "bankrupt" | "quiz" | "plain";

/** Which kind of event a journal line describes; the journal colours lines by it. */
export const logKind = (l: string): LogKind =>
  / went bankrupt!$/.test(l)
    ? "bankrupt"
    : / Piso in rent to /.test(l)
      ? "rent"
      : / purchased .+ Piso\.$| completed .+ rent is doubled!$/.test(l)
        ? "buy"
        : / drew a (NOLI|FILI) card /.test(l)
          ? "card"
          : / the quiz | answered correctly /.test(l)
            ? "quiz"
            : "plain";
