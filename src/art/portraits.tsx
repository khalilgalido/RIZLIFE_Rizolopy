import type { ReactNode } from "react";
import { CH } from "../data/characters";

const K = "#1d1a17";

export const PD: Record<string, { bg: string; sk: string; rx?: number; b: ReactNode; f: ReactNode }> = {
  rizal: {
    bg: "#29483B",
    sk: "#E2B78F",
    b: (
      <>
        <path d="M6 100Q6 70 36 66L50 80 64 66Q94 70 94 100Z" fill={K} />
        <path d="M40 66L50 84 60 66Z" fill="#F1EAD8" />
        <path d="M44 71L50 73 44 76ZM56 71L50 73 56 76Z" fill={K} />
      </>
    ),
    f: (
      <>
        <path d="M34 44Q32 23 50 23Q68 23 66 44Q63 32 52 31Q41 32 34 44Z" fill={K} />
        <path d="M43 53Q50 50 57 53Q50 55 43 53Z" fill={K} />
      </>
    ),
  },
  paciano: {
    bg: "#463329",
    sk: "#D9A982",
    b: (
      <>
        <path d="M6 100Q6 70 34 66L50 76 66 68Q94 72 94 100Z" fill="#3B2A20" />
        <path d="M42 63V70L50 75 58 70V63Z" fill="#F1EAD8" />
        <path d="M48 72H52L51 84H49Z" fill={K} />
      </>
    ),
    f: (
      <>
        <path d="M34 43Q33 25 50 25Q67 25 66 43Q64 33 50 32Q36 33 34 43Z" fill="#3A3632" />
        <path d="M42 53Q50 49 58 53Q50 56 42 53Z" fill="#3A3632" />
        <path d="M45 60Q50 68 55 60Q50 63 45 60Z" fill="#3A3632" />
      </>
    ),
  },
  bracken: {
    bg: "#4D6A7A",
    sk: "#EFCFB0",
    b: (
      <>
        <ellipse cx="50" cy="19" rx="11" ry="8" fill="#6B4528" />
        <path d="M6 100Q6 72 34 67L50 74 66 67Q94 72 94 100Z" fill="#EFE6D0" />
        <path d="M35 67Q50 78 65 67" stroke="#BDB192" fill="none" strokeWidth="3" strokeDasharray="2 2" />
        <circle cx="50" cy="77" r="2.5" fill="#B08A45" />
      </>
    ),
    f: <path d="M33 45Q30 24 50 23Q70 24 67 45Q65 32 50 31Q35 32 33 45Z" fill="#6B4528" />,
  },
  leonor: {
    bg: "#8A5A6B",
    sk: "#E5BF98",
    b: (
      <>
        <path d="M32 40Q27 80 34 88L42 70H58L66 88Q73 80 68 40Z" fill="#2A1D17" />
        <path d="M6 100Q6 72 34 67L50 76 66 67Q94 72 94 100Z" fill="#9FB3C4" />
        <path d="M37 67Q50 83 63 67Z" fill="#F3EAD6" />
      </>
    ),
    f: (
      <>
        <path d="M34 43Q32 23 50 23Q68 23 66 43Q58 30 50 30Q42 30 34 43Z" fill="#2A1D17" />
        <path d="M50 24L41 18V29ZM50 24L59 18V29Z" fill="#702F36" />
        <circle cx="50" cy="24" r="2.2" fill="#B08A45" />
      </>
    ),
  },
  ibarra: {
    bg: "#34363D",
    sk: "#E0B68E",
    b: (
      <>
        <path d="M6 100Q6 70 34 66L50 78 66 66Q94 70 94 100Z" fill={K} />
        <path d="M42 66L50 80 58 66Z" fill="#F1EAD8" />
        <path d="M45 67H55L52 77H48Z" fill="#000" />
      </>
    ),
    f: (
      <>
        <path d="M34 42Q33 31 36 30L37 49ZM66 42Q67 31 64 30L63 49Z" fill="#2A1D17" />
        <path d="M27 31H73L70 34H30Z" fill={K} />
        <rect x="36" y="9" width="28" height="22" rx="2" fill={K} />
        <rect x="36" y="25" width="28" height="4" fill="#702F36" />
      </>
    ),
  },
  clara: {
    bg: "#7C4B52",
    sk: "#E1B58B",
    b: (
      <>
        <ellipse cx="50" cy="19" rx="10" ry="9" fill="#1B1410" />
        <path d="M37 16Q50 2 63 16" stroke="#B08A45" fill="none" strokeWidth="2.5" />
        <path d="M4 100Q8 72 34 67L50 76 66 67Q92 72 96 100Z" fill="#F1E7CF" />
        <path d="M30 68L50 96 70 68Q50 77 30 68Z" fill="#FBF5E4" stroke="#BDB192" strokeWidth=".8" />
        <path d="M42 67Q50 75 58 67" stroke="#B08A45" fill="none" strokeWidth="1.2" />
      </>
    ),
    f: (
      <>
        <path d="M34 44Q32 24 50 24Q68 24 66 44Q60 31 50 31Q40 31 34 44Z" fill="#1B1410" />
        <circle cx="34.5" cy="52" r="1.8" fill="#B08A45" />
        <circle cx="65.5" cy="52" r="1.8" fill="#B08A45" />
      </>
    ),
  },
  elias: {
    bg: "#2F6B6B",
    sk: "#B98558",
    b: (
      <>
        <path d="M84 22L62 94" stroke="#6B4A2A" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="85" cy="15" rx="4" ry="9" transform="rotate(14 85 15)" fill="#6B4A2A" />
        <path d="M32 42Q27 70 34 80H66Q73 70 68 42Z" fill="#17120E" />
        <path d="M6 100Q6 72 34 67L50 76 66 67Q94 72 94 100Z" fill="#D3C29A" />
        <path d="M42 67L50 86 58 67Z" fill="#B98558" />
      </>
    ),
    f: (
      <>
        <path d="M33 39Q33 22 50 22Q67 22 67 39Q50 31 33 39Z" fill="#702F36" />
        <path d="M66 33L75 29 73 41Z" fill="#702F36" />
      </>
    ),
  },
  damaso: {
    bg: "#8A7A55",
    sk: "#D8A07A",
    rx: 18,
    b: (
      <>
        <path d="M12 100Q8 62 50 58Q92 62 88 100Z" fill="#46301D" />
        <path d="M6 100Q6 72 34 68L50 74 66 68Q94 72 94 100Z" fill="#5E3B22" />
        <path d="M30 100L50 80 70 100" stroke="#E8DCC0" fill="none" strokeWidth="2.5" />
        <path d="M40 69L50 76 60 69Z" fill="#EFE8D2" />
        <path d="M50 80V92M45 84H55" stroke="#B08A45" strokeWidth="2.5" />
      </>
    ),
    f: (
      <>
        <path d="M31 46Q29 38 33 33Q35 44 37 50ZM69 46Q71 38 67 33Q65 44 63 50Z" fill="#6A645C" />
        <path d="M38 38L47 41M62 38L53 41" stroke="#3a2a22" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M36 54Q40 63 50 63Q60 63 64 54" stroke="#29251F" fill="none" strokeWidth=".8" />
      </>
    ),
  },
};

export function Portrait({ id }: { id: string }) {
  const d = PD[id];
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      width="100%"
      height="100%"
      role="img"
      aria-label={"Portrait of " + CH.find((c) => c.id === id)?.n}
    >
      <rect width="100" height="100" fill={d.bg} />
      <circle cx="50" cy="45" r="46" fill="#F3E9D2" opacity=".12" />
      {d.b}
      <rect x="43" y="56" width="14" height="11" fill={d.sk} />
      <path d="M43 62Q50 68 57 62V67H43Z" fill="#000" opacity=".15" />
      <ellipse cx="35" cy="45" rx="2.5" ry="4" fill={d.sk} />
      <ellipse cx="65" cy="45" rx="2.5" ry="4" fill={d.sk} />
      <ellipse cx="50" cy="43" rx={d.rx || 15} ry="18" fill={d.sk} stroke="#29251F" strokeWidth=".7" />
      <g stroke="#29251F" fill="none" strokeWidth="1" strokeLinecap="round">
        <path d="M40 39Q44 37 47 39M53 39Q56 37 60 39" />
        <path d="M50 45L48.5 51Q50 52.5 51.5 51" strokeWidth=".8" />
        <path d="M45.5 56Q50 58.5 54.5 56" />
      </g>
      <circle cx="43.5" cy="43" r="1.3" fill="#29251F" />
      <circle cx="56.5" cy="43" r="1.3" fill="#29251F" />
      {d.f}
    </svg>
  );
}
