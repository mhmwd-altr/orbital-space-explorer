import type { SpaceFact } from '@/data/facts';

interface FactDiagramProps {
  type: SpaceFact['diagramType'];
}

export function FactDiagram({ type }: FactDiagramProps) {
  switch (type) {
    case 'venus-orbit':
      return (
        <svg
          viewBox="0 0 280 180"
          fill="none"
          aria-hidden="true"
          className="h-auto w-full max-w-[280px]"
        >
          {/* Solar Orbit Path */}
          <ellipse
            cx="140"
            cy="90"
            rx="112"
            ry="58"
            stroke="#38D9FF"
            strokeOpacity="0.28"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />
          {/* Sun */}
          <circle cx="140" cy="90" r="14" fill="#F5C06A" fillOpacity="0.22" />
          <circle cx="140" cy="90" r="6" fill="#F5C06A" />
          {/* Venus on Orbit */}
          <circle
            cx="236"
            cy="64"
            r="16"
            fill="#0C1220"
            stroke="#38D9FF"
            strokeWidth="1.4"
          />
          {/* Retrograde Rotation Arc */}
          <path
            d="M226 52 A16 16 0 0 1 248 54"
            stroke="#8B6CFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M245 49 L250 54 L244 57" stroke="#8B6CFF" strokeWidth="1.5" />
          <text
            x="140"
            y="168"
            textAnchor="middle"
            fill="#647087"
            fontSize="9"
            fontFamily="var(--font-mono)"
            letterSpacing="1.6"
          >
            ORBIT 225D · RETROGRADE SPIN 243D
          </text>
        </svg>
      );

    case 'neutron-density':
      return (
        <svg
          viewBox="0 0 280 180"
          fill="none"
          aria-hidden="true"
          className="h-auto w-full max-w-[280px]"
        >
          {/* Spacetime Gravity Funnel */}
          <path
            d="M24 44 Q112 48 130 132 Q140 164 150 132 Q168 48 256 44"
            stroke="#38D9FF"
            strokeOpacity="0.7"
            strokeWidth="1.4"
          />
          <path
            d="M42 36 Q116 42 132 114 Q140 140 148 114 Q164 42 238 36"
            stroke="#8B6CFF"
            strokeOpacity="0.45"
            strokeWidth="1.1"
          />
          <ellipse
            cx="140"
            cy="44"
            rx="116"
            ry="18"
            stroke="#F2F5FA"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <ellipse
            cx="140"
            cy="82"
            rx="38"
            ry="8"
            stroke="#38D9FF"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
          {/* Neutron Core */}
          <circle cx="140" cy="126" r="14" fill="#38D9FF" fillOpacity="0.18" />
          <circle cx="140" cy="126" r="5.5" fill="#F2F5FA" />
          <text
            x="140"
            y="168"
            textAnchor="middle"
            fill="#647087"
            fontSize="9"
            fontFamily="var(--font-mono)"
            letterSpacing="1.6"
          >
            ~20 KM DIAMETER · 1.4–2.0 SOLAR MASSES
          </text>
        </svg>
      );

    case 'saturn-buoyancy':
      return (
        <svg
          viewBox="0 0 280 180"
          fill="none"
          aria-hidden="true"
          className="h-auto w-full max-w-[280px]"
        >
          {/* Water Density Datum Line */}
          <line
            x1="20"
            y1="106"
            x2="260"
            y2="106"
            stroke="#38D9FF"
            strokeOpacity="0.55"
            strokeDasharray="5 4"
            strokeWidth="1.2"
          />
          <text
            x="256"
            y="121"
            textAnchor="end"
            fill="#38D9FF"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
          >
            1.00 g/cm³ H₂O
          </text>
          {/* Saturn Buoyant Above Line */}
          <ellipse
            cx="132"
            cy="84"
            rx="62"
            ry="16"
            transform="rotate(-14 132 84)"
            stroke="#E5C687"
            strokeOpacity="0.8"
            strokeWidth="2"
          />
          <circle
            cx="132"
            cy="84"
            r="26"
            fill="#0C1220"
            stroke="#E5C687"
            strokeWidth="1.5"
          />
          <ellipse
            cx="132"
            cy="84"
            rx="48"
            ry="12"
            transform="rotate(-14 132 84)"
            stroke="#F2F5FA"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <text
            x="140"
            y="168"
            textAnchor="middle"
            fill="#647087"
            fontSize="9"
            fontFamily="var(--font-mono)"
            letterSpacing="1.6"
          >
            SATURN BULK DENSITY: 0.687 G/CM³
          </text>
        </svg>
      );

    case 'galactic-orbit':
      return (
        <svg
          viewBox="0 0 280 180"
          fill="none"
          aria-hidden="true"
          className="h-auto w-full max-w-[280px]"
        >
          {/* Galactic Disk & Spiral Arcs */}
          <ellipse
            cx="140"
            cy="86"
            rx="108"
            ry="52"
            stroke="#8B6CFF"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <ellipse
            cx="140"
            cy="86"
            rx="72"
            ry="34"
            stroke="#38D9FF"
            strokeOpacity="0.55"
            strokeDasharray="3 3"
            strokeWidth="1.3"
          />
          <ellipse
            cx="140"
            cy="86"
            rx="34"
            ry="16"
            stroke="#F2F5FA"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
          {/* Galactic Core */}
          <circle cx="140" cy="86" r="9" fill="#8B6CFF" fillOpacity="0.35" />
          <circle cx="140" cy="86" r="3.5" fill="#F2F5FA" />
          {/* Sol Position */}
          <circle cx="204" cy="70" r="6" fill="#38D9FF" fillOpacity="0.25" />
          <circle cx="204" cy="70" r="2.8" fill="#38D9FF" />
          <text
            x="215"
            y="64"
            fill="#38D9FF"
            fontSize="8.5"
            fontFamily="var(--font-mono)"
          >
            SOL
          </text>
          <text
            x="140"
            y="168"
            textAnchor="middle"
            fill="#647087"
            fontSize="9"
            fontFamily="var(--font-mono)"
            letterSpacing="1.6"
          >
            ~230 KM/S · ONE GALACTIC YEAR
          </text>
        </svg>
      );

    case 'cosmic-horizon':
      return (
        <svg
          viewBox="0 0 280 180"
          fill="none"
          aria-hidden="true"
          className="h-auto w-full max-w-[280px]"
        >
          {/* Expanding Comoving Horizon Rings */}
          <circle
            cx="140"
            cy="84"
            r="68"
            stroke="#38D9FF"
            strokeOpacity="0.5"
            strokeWidth="1.3"
          />
          <circle
            cx="140"
            cy="84"
            r="46"
            stroke="#8B6CFF"
            strokeOpacity="0.45"
            strokeDasharray="3 4"
            strokeWidth="1.1"
          />
          <circle
            cx="140"
            cy="84"
            r="24"
            stroke="#F2F5FA"
            strokeOpacity="0.28"
            strokeWidth="1"
          />
          <line
            x1="72"
            y1="84"
            x2="208"
            y2="84"
            stroke="#F2F5FA"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <circle cx="140" cy="84" r="3" fill="#38D9FF" />
          <text
            x="140"
            y="168"
            textAnchor="middle"
            fill="#647087"
            fontSize="9"
            fontFamily="var(--font-mono)"
            letterSpacing="1.6"
          >
            COMOVING DIAMETER ~93 BILLION LY
          </text>
        </svg>
      );
  }
}
