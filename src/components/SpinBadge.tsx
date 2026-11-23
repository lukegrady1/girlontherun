import { useId } from "react";
import { XMark } from "./XMark";

/*
  Round badge with text set on a circle and the X in the middle. The ring
  turns slowly (still for reduced motion). Decorative; the text it carries
  is repeated elsewhere on the page. Callers position it (absolute).
*/
export function SpinBadge({
  text = "Girls run the world · Since 2001 · ",
  className = "",
  tone = "red",
}: {
  text?: string;
  className?: string;
  tone?: "red" | "blush";
}) {
  const id = useId();
  const fill = tone === "red" ? "bg-red text-white" : "bg-blush text-wine";
  return (
    <div className={`arch-full grid place-items-center ${fill} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="animate-spin-slow absolute inset-0 h-full w-full">
        <defs>
          <path id={id} d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0" />
        </defs>
        <text fill="currentColor" style={{ fontSize: 15, textTransform: "uppercase", fontWeight: 600 }}>
          {/* textLength stretches the string to exactly one lap of the circle. */}
          <textPath href={`#${id}`} textLength="452" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <XMark className="h-[28%] w-[28%]" />
    </div>
  );
}
