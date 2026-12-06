// Hand-drawn accents, inline SVG so they cost no requests. All decorative.

/** A loose brush underline that draws itself once. Sits under a word set inline-block and relative. */
export function Squiggle({ className = "", color = "currentColor", delay = "700ms" }: { className?: string; color?: string; delay?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 300 18" preserveAspectRatio="none" className={`pointer-events-none absolute left-0 w-full ${className}`}>
      <path
        d="M3 12 C 50 4, 96 15, 146 9 S 246 3, 297 10"
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        pathLength={1}
        className="draw"
        style={{ ["--len" as string]: 1, ["--delay" as string]: delay }}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** A hand-drawn curved arrow pointing down and to the right. */
export function HandArrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 60" className={`pointer-events-none ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8 C 22 6, 44 14, 54 34 C 58 42, 60 48, 62 52" />
      <path d="M52 46 L 62 53 L 68 42" />
    </svg>
  );
}

/** A round rubber stamp: "SOF MARKET · LEONARDTOWN, MD · EST. 2018". */
export function Stamp({ id = "stamp", className = "", center = "2018", top = "Est." }: { id?: string; className?: string; center?: string; top?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className={`pointer-events-none ${className}`}>
      <defs>
        <path id={`${id}-ring`} d="M60 60 m -43 0 a 43 43 0 1 1 86 0 a 43 43 0 1 1 -86 0" />
      </defs>
      <g fill="none" stroke="currentColor">
        <circle cx="60" cy="60" r="56" strokeWidth="2.5" />
        <circle cx="60" cy="60" r="30" strokeWidth="1.25" />
      </g>
      <text fill="currentColor" style={{ font: "600 10.5px var(--font-sans)", letterSpacing: "0.18em" }}>
        <textPath href={`#${id}-ring`} startOffset="0">
          SOF MARKET · LEONARDTOWN, MD · DUKE STREET ·
        </textPath>
      </text>
      <text x="60" y="56" textAnchor="middle" fill="currentColor" style={{ font: "600 8px var(--font-sans)", letterSpacing: "0.2em", textTransform: "uppercase" }}>
        {top}
      </text>
      <text x="60" y="73" textAnchor="middle" fill="currentColor" style={{ font: "700 17px var(--font-display)" }}>
        {center}
      </text>
    </svg>
  );
}

/** A row of string lights along a sagging wire (Brudergarten). */
export function StringLights({ className = "" }: { className?: string }) {
  const bulbs = Array.from({ length: 15 }, (_, i) => i);
  // Two sagging spans across a 1200-wide box.
  const y = (x: number) => {
    const span = x < 600 ? x : x - 600;
    return 14 + 34 * Math.sin((span / 600) * Math.PI);
  };
  return (
    <svg aria-hidden="true" viewBox="0 0 1200 80" preserveAspectRatio="xMidYMin slice" className={`pointer-events-none ${className}`}>
      <path d="M0 14 Q 300 82 600 14 Q 900 82 1200 14" fill="none" stroke="rgba(239,230,211,0.28)" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
      {bulbs.map((i) => {
        const x = 40 + i * 80;
        return (
          <g key={i}>
            <circle cx={x} cy={y(x) + 7} r="11" fill="rgba(242,169,59,0.18)" className="bulb" style={{ animationDelay: `${(i % 5) * 0.7}s` }} />
            <circle cx={x} cy={y(x) + 7} r="3.6" fill="#F7C26B" />
          </g>
        );
      })}
    </svg>
  );
}
