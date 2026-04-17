// Abstract technological vector illustrations.
// Accent green applied exclusively to strokes / micro details — never as fill block.

type VectorProps = {
  className?: string
  strokeWidth?: number
}

/* ============================================================
   LAYER ILLUSTRATIONS (4) — one per ISAR-P layer
   Designed to sit in their own contained space, small-to-medium.
   ============================================================ */

/* 01 — TerrainContour : mapping / territory */
export function TerrainContour({ className, strokeWidth = 1 }: VectorProps) {
  return (
    <svg
      viewBox="0 0 320 240"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden
    >
      {/* faint coord grid */}
      <g opacity="0.25">
        {Array.from({ length: 7 }).map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={30 + i * 30}
            x2="320"
            y2={30 + i * 30}
            strokeDasharray="2 4"
          />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={40 + i * 32}
            y1="0"
            x2={40 + i * 32}
            y2="240"
            strokeDasharray="2 4"
          />
        ))}
      </g>

      {/* contour lines */}
      <path d="M0 170 Q 60 130 140 150 T 320 120" strokeWidth={strokeWidth * 1.2} />
      <path d="M0 180 Q 60 142 140 162 T 320 134" opacity="0.8" />
      <path d="M0 192 Q 60 156 140 176 T 320 150" opacity="0.6" />
      <path d="M0 206 Q 60 172 140 192 T 320 168" opacity="0.4" />
      <path d="M0 220 Q 60 188 140 208 T 320 186" opacity="0.25" />

      {/* coordinate markers */}
      <g>
        <circle cx="88" cy="142" r="3" fill="currentColor" />
        <line x1="88" y1="142" x2="88" y2="110" opacity="0.6" />
        <text
          x="92"
          y="108"
          fontSize="8"
          fill="currentColor"
          fontFamily="ui-monospace, monospace"
          letterSpacing="2"
        >
          04.71°N
        </text>

        <circle cx="232" cy="124" r="3" fill="currentColor" />
        <line x1="232" y1="124" x2="232" y2="94" opacity="0.6" />
        <text
          x="236"
          y="92"
          fontSize="8"
          fill="currentColor"
          fontFamily="ui-monospace, monospace"
          letterSpacing="2"
        >
          74.07°W
        </text>
      </g>

      {/* corner brackets */}
      <g stroke="currentColor" strokeWidth={strokeWidth}>
        <path d="M4 4 h10 M4 4 v10" />
        <path d="M316 4 h-10 M316 4 v10" />
        <path d="M4 236 h10 M4 236 v-10" />
        <path d="M316 236 h-10 M316 236 v-10" />
      </g>
    </svg>
  )
}

/* 02 — ThreatRadial : radial vectors emanating out */
export function ThreatRadial({ className, strokeWidth = 1 }: VectorProps) {
  return (
    <svg
      viewBox="0 0 320 240"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden
    >
      {/* concentric rings */}
      <g>
        <circle cx="160" cy="120" r="30" opacity="0.3" />
        <circle cx="160" cy="120" r="55" opacity="0.5" />
        <circle cx="160" cy="120" r="85" opacity="0.35" />
        <circle cx="160" cy="120" r="110" opacity="0.2" strokeDasharray="2 3" />
      </g>

      {/* directional threat vectors (arrows) */}
      <g strokeWidth={strokeWidth * 1.1}>
        {/* N */}
        <line x1="160" y1="60" x2="160" y2="15" />
        <path d="M155 22 L160 15 L165 22" />
        {/* NE */}
        <line x1="201" y1="78" x2="232" y2="48" />
        <path d="M227 52 L232 48 L231 54" />
        {/* E */}
        <line x1="218" y1="120" x2="270" y2="120" />
        <path d="M264 115 L270 120 L264 125" />
        {/* SE */}
        <line x1="200" y1="162" x2="232" y2="192" />
        <path d="M226 188 L232 192 L227 194" />
        {/* SW */}
        <line x1="118" y1="160" x2="88" y2="192" />
        <path d="M93 188 L88 192 L94 194" />
        {/* W */}
        <line x1="100" y1="120" x2="50" y2="120" />
        <path d="M56 115 L50 120 L56 125" />
      </g>

      {/* bearing ticks */}
      <g opacity="0.6">
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i * 15 * Math.PI) / 180
          const r1 = 112
          const r2 = 118
          return (
            <line
              key={i}
              x1={160 + r1 * Math.cos(a)}
              y1={120 + r1 * Math.sin(a)}
              x2={160 + r2 * Math.cos(a)}
              y2={120 + r2 * Math.sin(a)}
            />
          )
        })}
      </g>

      {/* center marker */}
      <g>
        <circle cx="160" cy="120" r="4" fill="currentColor" />
        <circle cx="160" cy="120" r="10" opacity="0.6" />
      </g>

      {/* sweep line */}
      <g opacity="0.8">
        <line
          x1="160"
          y1="120"
          x2="160"
          y2="20"
          stroke="currentColor"
          strokeWidth={strokeWidth * 0.7}
          strokeDasharray="1 3"
        />
      </g>
    </svg>
  )
}

/* 03 — PulseWave : expanding protocol arcs with nodes */
export function PulseWave({ className, strokeWidth = 1 }: VectorProps) {
  return (
    <svg
      viewBox="0 0 320 240"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden
    >
      {/* base line */}
      <line x1="0" y1="200" x2="320" y2="200" opacity="0.4" strokeDasharray="3 3" />

      {/* expanding arcs from bottom-left origin */}
      <path d="M30 200 A 40 40 0 0 1 110 200" strokeWidth={strokeWidth * 1.2} />
      <path d="M30 200 A 80 80 0 0 1 190 200" opacity="0.75" />
      <path d="M30 200 A 120 120 0 0 1 270 200" opacity="0.55" />
      <path d="M30 200 A 160 160 0 0 1 350 200" opacity="0.35" />
      <path d="M30 200 A 200 200 0 0 1 430 200" opacity="0.2" strokeDasharray="2 4" />

      {/* protocol nodes on each arc */}
      <g>
        <circle cx="70" cy="178" r="3" fill="currentColor" />
        <circle cx="110" cy="140" r="3" fill="currentColor" />
        <circle cx="180" cy="108" r="3.5" fill="currentColor" />
        <circle cx="250" cy="112" r="3" fill="currentColor" />
      </g>

      {/* connector lines between nodes */}
      <g opacity="0.6">
        <line x1="70" y1="178" x2="110" y2="140" strokeWidth={strokeWidth * 0.8} />
        <line x1="110" y1="140" x2="180" y2="108" strokeWidth={strokeWidth * 0.8} />
        <line x1="180" y1="108" x2="250" y2="112" strokeWidth={strokeWidth * 0.8} />
      </g>

      {/* origin pulse marker */}
      <g>
        <circle cx="30" cy="200" r="4" fill="currentColor" />
        <circle cx="30" cy="200" r="9" opacity="0.5" />
      </g>

      {/* endpoint */}
      <g transform="translate(250,112)">
        <path d="M-6 -6 h12 v12 h-12 z" opacity="0.6" />
      </g>

      {/* axis tick labels */}
      <g opacity="0.6">
        <text
          x="30"
          y="222"
          fontSize="7"
          fill="currentColor"
          fontFamily="ui-monospace, monospace"
          letterSpacing="2"
        >
          T0
        </text>
        <text
          x="245"
          y="222"
          fontSize="7"
          fill="currentColor"
          fontFamily="ui-monospace, monospace"
          letterSpacing="2"
        >
          T+n
        </text>
      </g>
    </svg>
  )
}

/* 04 — CapacityBars : vertical resource bars + ticks */
export function CapacityBars({ className, strokeWidth = 1 }: VectorProps) {
  const BARS = [0.45, 0.72, 0.58, 0.9, 0.38, 0.68, 0.82, 0.52]
  return (
    <svg
      viewBox="0 0 320 240"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden
    >
      {/* horizontal gauge lines */}
      <g opacity="0.3" strokeDasharray="2 4">
        <line x1="30" y1="50" x2="300" y2="50" />
        <line x1="30" y1="100" x2="300" y2="100" />
        <line x1="30" y1="150" x2="300" y2="150" />
      </g>

      {/* axis */}
      <line x1="30" y1="200" x2="300" y2="200" strokeWidth={strokeWidth * 1.2} />
      <line x1="30" y1="30" x2="30" y2="200" opacity="0.5" />

      {/* gauge ticks */}
      <g opacity="0.6">
        <line x1="24" y1="50" x2="30" y2="50" />
        <line x1="24" y1="100" x2="30" y2="100" />
        <line x1="24" y1="150" x2="30" y2="150" />
        <line x1="24" y1="200" x2="30" y2="200" />
      </g>

      {/* bars */}
      <g>
        {BARS.map((h, i) => {
          const x = 50 + i * 30
          const barH = h * 150
          const y = 200 - barH
          const filled = h > 0.6
          return (
            <g key={i}>
              {/* bar frame */}
              <rect x={x} y={y} width="16" height={barH} opacity="0.9" />
              {/* fill for strong ones */}
              {filled && (
                <rect
                  x={x}
                  y={y}
                  width="16"
                  height={barH}
                  fill="currentColor"
                  opacity="0.18"
                  stroke="none"
                />
              )}
              {/* top tick */}
              <line
                x1={x - 4}
                y1={y}
                x2={x + 20}
                y2={y}
                strokeWidth={strokeWidth * 1.2}
              />
              {/* bar index */}
              <text
                x={x + 8}
                y="215"
                fontSize="7"
                fill="currentColor"
                textAnchor="middle"
                fontFamily="ui-monospace, monospace"
                letterSpacing="1.5"
                opacity="0.7"
              >
                {String(i + 1).padStart(2, "0")}
              </text>
            </g>
          )
        })}
      </g>

      {/* axis labels */}
      <g opacity="0.6">
        <text
          x="0"
          y="54"
          fontSize="7"
          fill="currentColor"
          fontFamily="ui-monospace, monospace"
          letterSpacing="2"
        >
          MAX
        </text>
        <text
          x="0"
          y="204"
          fontSize="7"
          fill="currentColor"
          fontFamily="ui-monospace, monospace"
          letterSpacing="2"
        >
          000
        </text>
      </g>
    </svg>
  )
}

/* ============================================================
   DECORATIVE VECTORS (hero / contact / chrome)
   ============================================================ */

/* OrbWire — wireframe sphere with meridians (hero) */
export function OrbWire({ className, strokeWidth = 1 }: VectorProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden
    >
      <circle cx="100" cy="100" r="80" />
      <ellipse cx="100" cy="100" rx="80" ry="24" />
      <ellipse cx="100" cy="100" rx="80" ry="48" opacity="0.6" />
      <ellipse cx="100" cy="100" rx="24" ry="80" opacity="0.6" />
      <ellipse cx="100" cy="100" rx="48" ry="80" opacity="0.4" />
      <line x1="20" y1="100" x2="180" y2="100" opacity="0.5" />
      <line x1="100" y1="20" x2="100" y2="180" opacity="0.5" />
      <circle cx="100" cy="100" r="2" fill="currentColor" />
    </svg>
  )
}

/* Crosshair — tactical target reticle */
export function Crosshair({ className, strokeWidth = 1 }: VectorProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden
    >
      <circle cx="40" cy="40" r="28" />
      <circle cx="40" cy="40" r="14" opacity="0.6" />
      <line x1="40" y1="0" x2="40" y2="24" />
      <line x1="40" y1="56" x2="40" y2="80" />
      <line x1="0" y1="40" x2="24" y2="40" />
      <line x1="56" y1="40" x2="80" y2="40" />
      <circle cx="40" cy="40" r="1.5" fill="currentColor" />
    </svg>
  )
}

/* ChevronLattice — tessellated X pattern */
export function ChevronLattice({
  className,
  strokeWidth = 1,
}: VectorProps) {
  return (
    <svg
      viewBox="0 0 600 600"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden
    >
      <defs>
        <pattern
          id="chevron-tile"
          x="0"
          y="0"
          width="120"
          height="120"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 0 L60 60 L0 120" />
          <path d="M120 0 L60 60 L120 120" />
          <path d="M60 0 L120 60 L60 120" opacity="0.5" />
          <path d="M60 0 L0 60 L60 120" opacity="0.5" />
        </pattern>
      </defs>
      <rect width="600" height="600" fill="url(#chevron-tile)" />
    </svg>
  )
}

/* BracketMark — small tactical corner bracket */
export function BracketMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      aria-hidden
    >
      <path d="M2 2 H8 M2 2 V8" />
      <path d="M22 2 H16 M22 2 V8" />
      <path d="M2 22 H8 M2 22 V16" />
      <path d="M22 22 H16 M22 22 V16" />
    </svg>
  )
}

/* AccentDot — pulsing micro marker */
export function AccentDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`pulse-dot inline-block h-1.5 w-1.5 bg-accent ${className ?? ""}`}
    />
  )
}

/* ArrowRight — clean horizontal arrow */
export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 12"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      aria-hidden
    >
      <line x1="0" y1="6" x2="22" y2="6" />
      <path d="M16 1 L22 6 L16 11" />
    </svg>
  )
}

/* CornerBrackets — large full-box brackets for framed CTA */
export function CornerBrackets({
  className,
  size = 14,
}: {
  className?: string
  size?: number
}) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className ?? ""}`} aria-hidden>
      <svg
        className="absolute left-0 top-0 text-accent"
        width={size}
        height={size}
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M0 0 H14 M0 0 V14" />
      </svg>
      <svg
        className="absolute right-0 top-0 text-accent"
        width={size}
        height={size}
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M14 0 H0 M14 0 V14" />
      </svg>
      <svg
        className="absolute bottom-0 left-0 text-accent"
        width={size}
        height={size}
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M0 14 H14 M0 14 V0" />
      </svg>
      <svg
        className="absolute bottom-0 right-0 text-accent"
        width={size}
        height={size}
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path d="M14 14 H0 M14 14 V0" />
      </svg>
    </div>
  )
}
