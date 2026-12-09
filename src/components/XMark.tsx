/*
  The crossed arrows from Tam's Girl On The Run logo (the red-and-black
  arrow design, 2026-12), redrawn as one SVG: two diagonal bars with an
  L-shaped bracket at each corner. Used as a bullet, ornament and badge
  center; LogoMark below adds the G·O·T·R letters for the full logo.
*/
const X_PATHS = [
  "M8 16 L16 8 L92 84 L84 92 Z",
  "M84 8 L92 16 L16 92 L8 84 Z",
  "M0 0 H34 V11 H11 V34 H0 Z",
  "M100 0 V34 H89 V11 H66 V0 Z",
  "M0 100 V66 H11 V89 H34 V100 Z",
  "M100 100 H66 V89 H89 V66 H100 Z",
];

export function XMark({
  className = "",
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="currentColor"
    >
      {X_PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/*
  Full logo: the red X laid over the letters G (top), O (right), T (bottom,
  upside down) and R (left), each facing out from the center, as on Tam's
  sculpture. Letters take currentColor, so they read black on paper and
  white on dark bands.
*/
export function LogoMark({ className = "", title }: { className?: string; title?: string }) {
  const letter = { fontFamily: "var(--font-sans), Arial, sans-serif", fontWeight: 700, fontSize: 24 };
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <g fill="currentColor" textAnchor="middle" dominantBaseline="central" style={letter}>
        <text x="50" y="27">G</text>
        <text x="50" y="27" transform="rotate(90 50 50)">O</text>
        <text x="50" y="27" transform="rotate(180 50 50)">T</text>
        <text x="50" y="27" transform="rotate(-90 50 50)">R</text>
      </g>
      <g fill="var(--color-red, #d0111e)">
        {X_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}

/* Wordmark: the logo, then the name in the serif with "On The" in red italic. */
export function Wordmark({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark className={`h-9 w-9 shrink-0 sm:h-10 sm:w-10 ${light ? "text-paper" : "text-ink"}`} />
      <span className={`t-display whitespace-nowrap text-[1.6rem] leading-none sm:text-[1.85rem] ${light ? "text-paper" : "text-ink"}`}>
        Girl <em className="text-red">On The</em> Run
      </span>
    </span>
  );
}

/* A centered hairline with the X in the middle, used between sections. */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-16 bg-current opacity-30" />
      <XMark className="h-3.5 w-3.5 text-red" />
      <span className="h-px w-16 bg-current opacity-30" />
    </div>
  );
}
