interface ConstructionDiagramProps {
  kind: string
}

export function ConstructionDiagram({ kind }: ConstructionDiagramProps) {
  if (kind === 'straight-vs-tapered') {
    return (
      <figure className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <svg
          viewBox="0 0 440 200"
          className="mx-auto h-auto w-full max-w-md text-[var(--color-ink)]"
          role="img"
          aria-label="Diagram comparing straight fit parallel leg lines against tapered fit narrowing ankle lines"
        >
          {/* Straight Fit */}
          <text x="105" y="20" textAnchor="middle" className="fill-current font-mono text-[11px]">
            STRAIGHT FIT
          </text>
          <path
            d="M 65 36 L 145 36 L 142 168 L 112 168 L 105 92 L 98 168 L 68 168 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line x1="62" y1="102" x2="148" y2="102" stroke="#a3a3a3" strokeDasharray="3 3" />
          <text x="105" y="186" textAnchor="middle" className="fill-[#737373] font-mono text-[10px]">
            Knee ≈ Hem width
          </text>

          {/* Divider */}
          <line x1="220" y1="24" x2="220" y2="184" stroke="#e5e5e2" />

          {/* Tapered Fit */}
          <text x="335" y="20" textAnchor="middle" className="fill-current font-mono text-[11px]">
            TAPERED FIT
          </text>
          <path
            d="M 290 36 L 380 36 L 364 168 L 341 168 L 335 92 L 329 168 L 306 168 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line x1="288" y1="102" x2="382" y2="102" stroke="#a3a3a3" strokeDasharray="3 3" />
          <text x="335" y="186" textAnchor="middle" className="fill-[#737373] font-mono text-[10px]">
            Narrows knee → ankle
          </text>
        </svg>
        <figcaption className="mt-2 border-t border-[var(--color-border)] pt-2.5 font-mono text-[11.5px] text-[var(--color-ink-faint)]">
          Diagram: Lower-leg geometry below the knee line (dashed).
        </figcaption>
      </figure>
    )
  }

  if (kind === 'oxford-vs-derby') {
    return (
      <figure className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <svg
          viewBox="0 0 440 185"
          className="mx-auto h-auto w-full max-w-md text-[var(--color-ink)]"
          role="img"
          aria-label="Diagram comparing Oxford closed lacing versus Derby open lacing"
        >
          {/* Oxford */}
          <text x="105" y="20" textAnchor="middle" className="fill-current font-mono text-[11px]">
            OXFORD (CLOSED LACING)
          </text>
          <path
            d="M 55 135 C 55 70, 75 45, 105 45 C 135 45, 155 70, 155 135 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          {/* Closed V throat */}
          <path d="M 86 58 L 105 110 L 124 58" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <line x1="92" y1="70" x2="118" y2="70" stroke="currentColor" strokeWidth="1.2" />
          <line x1="96" y1="84" x2="114" y2="84" stroke="currentColor" strokeWidth="1.2" />
          <line x1="100" y1="98" x2="110" y2="98" stroke="currentColor" strokeWidth="1.2" />
          <text x="105" y="162" textAnchor="middle" className="fill-[#737373] font-mono text-[10px]">
            Quarters sewn under vamp
          </text>

          <line x1="220" y1="24" x2="220" y2="170" stroke="#e5e5e2" />

          {/* Derby */}
          <text x="335" y="20" textAnchor="middle" className="fill-current font-mono text-[11px]">
            DERBY (OPEN LACING)
          </text>
          <path
            d="M 285 135 C 285 70, 305 45, 335 45 C 365 45, 385 70, 385 135 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          {/* Open flaps */}
          <path d="M 314 58 L 323 110 L 302 114" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M 356 58 L 347 110 L 368 114" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <line x1="318" y1="70" x2="352" y2="70" stroke="currentColor" strokeWidth="1.2" />
          <line x1="320" y1="84" x2="350" y2="84" stroke="currentColor" strokeWidth="1.2" />
          <line x1="322" y1="98" x2="348" y2="98" stroke="currentColor" strokeWidth="1.2" />
          <text x="335" y="162" textAnchor="middle" className="fill-[#737373] font-mono text-[10px]">
            Quarters sewn on top of vamp
          </text>
        </svg>
        <figcaption className="mt-2 border-t border-[var(--color-border)] pt-2.5 font-mono text-[11.5px] text-[var(--color-ink-faint)]">
          Diagram: Top-down throat view showing closed V-lacing vs open quarter flaps.
        </figcaption>
      </figure>
    )
  }

  if (kind === 'knit-vs-weave') {
    return (
      <figure className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <svg
          viewBox="0 0 440 175"
          className="mx-auto h-auto w-full max-w-md text-[var(--color-ink)]"
          role="img"
          aria-label="Diagram contrasting woven warp and weft grid with knitted interlocking loops"
        >
          <text x="105" y="20" textAnchor="middle" className="fill-current font-mono text-[11px]">
            WOVEN (TWILL / POPLIN)
          </text>
          {[50, 75, 100, 125].map((y) => (
            <line key={`h-${y}`} x1="55" y1={y} x2="155" y2={y} stroke="currentColor" strokeWidth="2" />
          ))}
          {[70, 95, 120, 145].map((x) => (
            <line key={`v-${x}`} x1={x} y1="38" x2={x} y2="138" stroke="#737373" strokeWidth="2" />
          ))}
          <text x="105" y="158" textAnchor="middle" className="fill-[#737373] font-mono text-[10px]">
            Crisscrossed warp &amp; weft
          </text>

          <line x1="220" y1="24" x2="220" y2="162" stroke="#e5e5e2" />

          <text x="335" y="20" textAnchor="middle" className="fill-current font-mono text-[11px]">
            KNITTED (JERSEY / TERRY)
          </text>
          {[55, 85, 115].map((y) => (
            <path
              key={`k-${y}`}
              d={`M 275 ${y} Q 290 ${y - 16} 305 ${y} T 335 ${y} T 365 ${y} T 395 ${y}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            />
          ))}
          <text x="335" y="158" textAnchor="middle" className="fill-[#737373] font-mono text-[10px]">
            Interlocking loops (natural give)
          </text>
        </svg>
        <figcaption className="mt-2 border-t border-[var(--color-border)] pt-2.5 font-mono text-[11.5px] text-[var(--color-ink-faint)]">
          Diagram: Woven fabrics use perpendicular threads; knits use continuous interlocking loops.
        </figcaption>
      </figure>
    )
  }

  if (kind === 'fit-spectrum') {
    return (
      <figure className="rounded-md border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
        <svg
          viewBox="0 0 540 190"
          className="mx-auto h-auto w-full max-w-lg text-[var(--color-ink)]"
          role="img"
          aria-label="Diagram comparing Slim Fit, Regular Fit, and Oversized Fit torso and shoulder proportions"
        >
          {/* Slim Fit */}
          <text x="90" y="20" textAnchor="middle" className="fill-current font-mono text-[11px]">
            SLIM FIT
          </text>
          <path
            d="M 55 44 L 125 44 L 138 72 L 122 76 L 116 62 L 114 148 L 66 148 L 64 62 L 58 76 L 42 72 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <text x="90" y="170" textAnchor="middle" className="fill-[#737373] font-mono text-[10px]">
            Tapered waist, minimal ease
          </text>

          <line x1="180" y1="24" x2="180" y2="176" stroke="#e5e5e2" />

          {/* Regular Fit */}
          <text x="270" y="20" textAnchor="middle" className="fill-current font-mono text-[11px]">
            REGULAR FIT
          </text>
          <path
            d="M 230 44 L 310 44 L 326 76 L 308 81 L 303 64 L 303 148 L 237 148 L 237 64 L 232 81 L 214 76 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <text x="270" y="170" textAnchor="middle" className="fill-[#737373] font-mono text-[10px]">
            Balanced straight torso
          </text>

          <line x1="360" y1="24" x2="360" y2="176" stroke="#e5e5e2" />

          {/* Oversized Fit */}
          <text x="450" y="20" textAnchor="middle" className="fill-current font-mono text-[11px]">
            OVERSIZED FIT
          </text>
          <path
            d="M 398 44 L 502 44 L 520 84 L 498 90 L 492 68 L 492 152 L 408 152 L 408 68 L 402 90 L 380 84 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <text x="450" y="170" textAnchor="middle" className="fill-[#737373] font-mono text-[10px]">
            Dropped shoulder, wide box
          </text>
        </svg>
        <figcaption className="mt-2 border-t border-[var(--color-border)] pt-2.5 font-mono text-[11.5px] text-[var(--color-ink-faint)]">
          Diagram: Upper-body ease and shoulder seam placement across fits.
        </figcaption>
      </figure>
    )
  }

  return null
}
