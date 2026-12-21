import { G } from "./glyphs";

export function WorldMap() {
  return (
    <svg aria-hidden="true" className="map" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <pattern id="wv" width="6" height="3" patternUnits="userSpaceOnUse">
          <path
            d="M0 1.5Q1.5 0 3 1.5T6 1.5"
            stroke="#463329"
            strokeOpacity=".22"
            fill="none"
            strokeWidth=".3"
          />
        </pattern>
      </defs>
      <rect width="100" height="100" fill="url(#wv)" />
      <rect x="2" y="2" width="96" height="96" fill="none" stroke="#B08A45" strokeWidth=".6" />
      <rect x="3.2" y="3.2" width="93.6" height="93.6" fill="none" stroke="#463329" strokeWidth=".3" />
      <g fill="#E6D5B8" stroke="#463329" strokeWidth=".5" strokeLinejoin="round">
        <path d="M48 8L53 6 58 10 56 15 60 19 58 25 53 24 52 30 47 28 44 32 40 29 45 25 42 21 38 22 37 15 42 11Z" />
        <ellipse cx="40" cy="36" rx="3" ry="4" />
        <path d="M22 44L25 44 35 62 33 64Z" />
        <ellipse cx="43" cy="45" rx="4" ry="3.5" />
        <path d="M50 43L54 46 52 56 49 52Z" />
        <ellipse cx="57" cy="49" rx="1.5" ry="5" />
        <ellipse cx="62" cy="45" rx="2.5" ry="5" />
        <ellipse cx="66" cy="38" rx="4" ry="5" />
        <circle cx="58" cy="55" r="2" />
        <path d="M44 60L56 58 66 60 74 64 72 74 66 80 58 78 52 82 48 74 42 68Z" />
        <circle cx="36" cy="70" r="1" />
        <circle cx="32" cy="74" r="1" />
        <circle cx="28" cy="78" r="1" />
      </g>
      <path d="M46 25Q34 46 46 64" fill="none" stroke="#702F36" strokeWidth=".6" strokeDasharray="1.6 1.2" />
      <path d="M38 17Q22 10 8 18" fill="none" stroke="#702F36" strokeWidth=".6" strokeDasharray="1.6 1.2" />
      <path d="M9 16.5L6.5 18.5 10 19.5" fill="none" stroke="#702F36" strokeWidth=".6" />
      <g fontFamily="IM Fell English SC,serif" fill="#463329" fontStyle="italic" fontSize="2.3">
        <text x="50" y="19" fontSize="2.6" textAnchor="middle">
          LUZON
        </text>
        <text x="54" y="42" textAnchor="middle">
          VISAYAS
        </text>
        <text x="58" y="70" fontSize="2.6" textAnchor="middle">
          MINDANAO
        </text>
        <text x="38" y="26" textAnchor="end">
          Calamba
        </text>
        <text x="43" y="64" textAnchor="end">
          Dapitan
        </text>
        <text x="7" y="23" fontSize="1.9">
          to Europe
        </text>
      </g>
      <g transform="translate(83 82)">
        <circle r="10.5" fill="none" stroke="#B08A45" strokeWidth=".5" />
        <circle r="8" fill="none" stroke="#463329" strokeWidth=".25" />
        <path d="M0-10L2 -2 10 0 2 2 0 10-2 2-10 0-2-2Z" fill="#702F36" stroke="#29251F" strokeWidth=".3" />
        <path d="M0-6L1-1 6 0 1 1 0 6-1 1-6 0-1-1Z" fill="#B08A45" transform="rotate(45)" />
        <text y="-11.5" textAnchor="middle" fontSize="3" fontFamily="Playfair Display,serif" fill="#702F36">
          N
        </text>
      </g>
      <g transform="translate(7 8) scale(.34)" opacity=".75" fill="none" stroke="#702F36" strokeWidth="3">
        <path d={G.rose} />
      </g>
      <g
        transform="translate(8 80) scale(.4)"
        opacity=".8"
        fill="none"
        stroke="#463329"
        strokeWidth="2.6"
        strokeLinecap="round"
      >
        <path d={G.quill} />
      </g>
    </svg>
  );
}
