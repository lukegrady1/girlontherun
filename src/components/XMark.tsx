/*
  The crossed-arrows X from Tam's GirlOnTheRun logo, redrawn as a single
  SVG. In this direction it is used sparingly: the wordmark, the favicon,
  and small ornaments between sections.
*/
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
      <path d="M22 14 L86 78 L78 86 L14 22 Z" />
      <path d="M78 14 L86 22 L22 86 L14 78 Z" />
      <path d="M2 2 L34 6 L6 34 Z" />
      <path d="M98 2 L94 34 L66 6 Z" />
      <path d="M2 98 L6 66 L34 94 Z" />
      <path d="M98 98 L66 94 L94 66 Z" />
    </svg>
  );
}

/* Wordmark: the name set in the serif, "OnThe" in italic, X tucked after. */
export function Wordmark({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <span className={`t-display text-[1.7rem] leading-none sm:text-[1.9rem] ${light ? "text-paper" : "text-ink"}`}>
        Girl<em className="text-red">OnThe</em>Run
      </span>
      <XMark className="h-4 w-4 shrink-0 text-red" />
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
