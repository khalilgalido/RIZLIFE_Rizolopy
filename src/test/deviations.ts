import type { Deviation } from "./reference";

/**
 * Every place where our rules knowingly differ from reference/Rizalopoly.html.
 * An empty list means the port plays exactly like the original. See docs/DECISIONS.md.
 */
export const DEVIATIONS: Deviation[] = [
  {
    why: "An owner collects only what a bankrupt visitor has. The original paid the owner in full.",
    from: `up(n=>{n.ps[me].cash-=r;n.ps[o].cash+=r;n.st[o].rent+=r;say(n,\`\${p.n} paid \${r} Piso in rent to \${n.ps[o].n} for \${s.n}.\`);n.modal=set.nRent?{k:"rent",i,o,r,me}:null;`,
    to: `const paid=Math.min(r,p.cash);up(n=>{n.ps[me].cash-=r;n.ps[o].cash+=paid;n.st[o].rent+=paid;say(n,\`\${p.n} paid \${paid<r?"only "+paid+" of "+r:r} Piso in rent to \${n.ps[o].n} for \${s.n}.\`);n.modal=set.nRent?{k:"rent",i,o,r,me,...(paid<r?{paid}:{})}:null;`,
  },
];
