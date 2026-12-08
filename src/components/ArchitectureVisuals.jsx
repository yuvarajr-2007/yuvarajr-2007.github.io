import {
  Layers,
  Cpu,
  Database,
  Sparkles,
  Activity,
  ShieldCheck,
  GraduationCap,
  BrainCircuit,
} from 'lucide-react';

/**
 * Custom dark obsidian + crimson/coral isometric SVG illustration for the About section.
 */
export function AboutArchitectureIllustration() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07070a]/90 p-5">
      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-red-600/15 blur-3xl pointer-events-none" />
      <div className="absolute -left-10 -bottom-10 h-32 w-32 rounded-full bg-orange-500/10 blur-3xl pointer-events-none" />

      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] tracking-[0.2em] text-red-400 uppercase">
          SYSTEM TOPOLOGY
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
          <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
          FULL-STACK · AI · GEO
        </span>
      </div>

      <svg
        viewBox="0 0 420 220"
        className="w-full h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="isoGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EF4444" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#F97316" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="isoFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#18181F" />
            <stop offset="100%" stopColor="#0B0B0F" />
          </linearGradient>
        </defs>

        {/* Perspective base grid */}
        <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
          <path d="M40 165 L210 95 L380 165 L210 212 Z" />
          <path d="M95 142 L265 189" />
          <path d="M150 119 L320 166" />
          <path d="M150 189 L320 142" />
          <path d="M95 166 L265 119" />
        </g>

        {/* Glowing pipeline paths */}
        <path
          d="M115 112 L210 72 L305 112"
          stroke="url(#isoGlow)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
        <path
          d="M115 122 L210 162 L305 122"
          stroke="rgba(239,68,68,0.45)"
          strokeWidth="1.6"
        />
        <path d="M210 72 L210 162" stroke="rgba(249,115,22,0.45)" strokeWidth="1.4" />

        {/* Left Isometric Server Cube: Frontend / React + Three.js */}
        <g transform="translate(72, 78)">
          <polygon points="43,0 86,20 43,40 0,20" fill="#1b1b24" stroke="#ef4444" strokeOpacity="0.7" />
          <polygon points="0,20 43,40 43,78 0,58" fill="#101016" stroke="rgba(255,255,255,0.12)" />
          <polygon points="43,40 86,20 86,58 43,78" fill="#0c0c10" stroke="rgba(255,255,255,0.08)" />
          <circle cx="43" cy="20" r="4" fill="#ef4444" />
          <text x="43" y="94" textAnchor="middle" fill="#a1a1aa" fontSize="9" fontFamily="monospace">
            UI / 3D
          </text>
        </g>

        {/* Top Center Cube: Agentic AI / APIs */}
        <g transform="translate(167, 24)">
          <polygon points="43,0 86,20 43,40 0,20" fill="#231217" stroke="#f97316" strokeOpacity="0.85" />
          <polygon points="0,20 43,40 43,76 0,56" fill="#141015" stroke="rgba(239,68,68,0.35)" />
          <polygon points="43,40 86,20 86,56 43,76" fill="#0d0a0e" stroke="rgba(239,68,68,0.22)" />
          <circle cx="43" cy="20" r="5" fill="#f97316" />
          <text x="43" y="-6" textAnchor="middle" fill="#fca5a5" fontSize="9" fontFamily="monospace">
            FASTAPI · LANGGRAPH
          </text>
        </g>

        {/* Right Isometric Cylinder/Cube: Oracle / MySQL / DEM */}
        <g transform="translate(262, 78)">
          <polygon points="43,0 86,20 43,40 0,20" fill="#1b1b24" stroke="#ef4444" strokeOpacity="0.7" />
          <polygon points="0,20 43,40 43,78 0,58" fill="#101016" stroke="rgba(255,255,255,0.12)" />
          <polygon points="43,40 86,20 86,58 43,78" fill="#0c0c10" stroke="rgba(255,255,255,0.08)" />
          <circle cx="43" cy="20" r="4" fill="#ef4444" />
          <text x="43" y="94" textAnchor="middle" fill="#a1a1aa" fontSize="9" fontFamily="monospace">
            ORACLE · SQL
          </text>
        </g>

        {/* Bottom Center Node: Deploy & Telemetry */}
        <g transform="translate(167, 134)">
          <polygon points="43,0 86,18 43,36 0,18" fill="url(#isoFill)" stroke="rgba(255,255,255,0.18)" />
          <circle cx="43" cy="18" r="3.5" fill="#ef4444" />
          <text x="43" y="54" textAnchor="middle" fill="#d4d4d8" fontSize="9" fontFamily="monospace">
            DOCKER · PRODUCTION
          </text>
        </g>
      </svg>
    </div>
  );
}

/**
 * Custom dark obsidian + crimson 3D envelope & paper-plane SVG for the Contact section.
 */
export function ContactEnvelopeIllustration() {
  return (
    <div className="relative flex items-center justify-center rounded-2xl border border-white/[0.07] bg-[#07070b]/80 p-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_35%,rgba(220,38,38,0.16),transparent_65%)] pointer-events-none" />
      <svg viewBox="0 0 320 175" className="w-full max-w-[290px] h-auto" fill="none">
        <defs>
          <linearGradient id="envRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#F97316" />
          </linearGradient>
          <linearGradient id="envBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#16161d" />
            <stop offset="100%" stopColor="#09090d" />
          </linearGradient>
        </defs>

        {/* Trajectory arc */}
        <path
          d="M95 118 C135 90, 175 68, 232 34"
          stroke="url(#envRim)"
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />

        {/* Glossy dark envelope */}
        <g transform="translate(46, 58)">
          <rect
            x="0"
            y="14"
            width="142"
            height="86"
            rx="10"
            fill="url(#envBody)"
            stroke="url(#envRim)"
            strokeOpacity="0.65"
            strokeWidth="1.3"
          />
          <path
            d="M4 20 L71 64 L138 20"
            stroke="url(#envRim)"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M6 94 L50 54" stroke="rgba(255,255,255,0.1)" strokeWidth="1.1" />
          <path d="M136 94 L92 54" stroke="rgba(255,255,255,0.1)" strokeWidth="1.1" />
        </g>

        {/* Paper plane launching */}
        <g transform="translate(205, 16)">
          <polygon
            points="0,28 66,0 44,48 26,33"
            fill="#191922"
            stroke="url(#envRim)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <polygon points="26,33 66,0 32,42" fill="#ef4444" fillOpacity="0.35" />
          <circle cx="66" cy="0" r="3.5" fill="#f97316" />
        </g>
      </svg>
    </div>
  );
}

const DIAGRAM_ICONS = {
  geospatial: Layers,
  'agentic-ml': BrainCircuit,
  langgraph: Sparkles,
  'oracle-fullstack': Database,
  'battery-ml': Activity,
  'django-geo': ShieldCheck,
  'erp-portal': GraduationCap,
  'nlp-pipeline': Cpu,
};

/**
 * Bespoke dark-obsidian & crimson architecture flow diagram for Project cards and details modal.
 */
export function ProjectArchitectureDiagram({ diagram, compact = false }) {
  const Icon = DIAGRAM_ICONS[diagram?.type] || Layers;
  const nodes = diagram?.nodes || [];

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#08080c] ${
        compact ? 'min-h-[12.5rem] sm:min-h-[12rem] p-4' : 'rounded-xl border border-white/10 p-5 sm:p-6'
      }`}
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-red-600/15 blur-2xl pointer-events-none" />

      <div className="relative z-10 flex h-full flex-col justify-between gap-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-red-500/25 bg-red-500/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-red-300">
            <Icon className="h-3 w-3 text-red-400" />
            Architecture Flow
          </span>
          {!compact && (
            <span className="font-mono text-[10px] text-zinc-500">4-STAGE PIPELINE</span>
          )}
        </div>

        <div className="my-auto grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-2 pt-3">
          {nodes.map((node, index) => (
            <div key={node} className="relative flex flex-col justify-between rounded-lg border border-white/[0.09] bg-[#111117]/90 p-2.5 shadow-inner">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-[9px] font-semibold text-red-400">
                  0{index + 1}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-red-500 to-orange-400" />
              </div>
              <p className="text-[11px] font-medium leading-snug text-zinc-200 line-clamp-2">
                {node}
              </p>
              {index < nodes.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -right-2 top-1/2 -translate-y-1/2 h-[1.5px] w-2 bg-red-500/70"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
