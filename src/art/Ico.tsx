import { G } from "./glyphs";

export function Ico({ k }: { k: string }) {
  return (
    <svg className="ico" viewBox="0 0 32 32" aria-hidden="true">
      <path
        d={G[k]}
        fill="rgba(176,138,69,.3)"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}
