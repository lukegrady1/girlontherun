"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";

type Review = { name: string; quote: string };

/*
  The "More from the chair" rail: a swipeable, scroll-snapping row of cards
  with previous / next buttons that step one card at a time. The buttons
  grey out at either end. Without JS it's still a plain swipeable rail.
*/
export function ReviewRail({ header, items }: { header: React.ReactNode; items: Review[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft <= 4);
      setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Step by one card plus the gap between cards.
  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  };

  const btn =
    "focus-ring flex h-12 w-12 items-center justify-center rounded-full border border-ink/20 bg-card text-ink transition hover:border-red hover:bg-red hover:text-white disabled:pointer-events-none disabled:opacity-35";

  return (
    <div className="mt-16">
      {header}
      <ul
        ref={track}
        className="no-scrollbar mx-auto mt-8 flex max-w-7xl snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 sm:scroll-px-6 sm:gap-5 sm:px-6"
        aria-label="Client reviews"
      >
        {items.map((r) => (
          <li
            key={r.name}
            className="flex w-[82vw] max-w-sm shrink-0 snap-start flex-col justify-between rounded-[1.75rem] bg-card p-7 shadow-[0_1px_0_var(--color-line),0_20px_40px_-28px_rgb(61_11_23/0.35)]"
          >
            <blockquote className="leading-relaxed text-ink-soft">“{r.quote}”</blockquote>
            <p className="t-display mt-6 text-2xl italic text-red">{r.name}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-center gap-3">
        <button type="button" className={btn} onClick={() => step(-1)} disabled={atStart} aria-label="Previous review">
          <ArrowLeft size={20} weight="bold" />
        </button>
        <button type="button" className={btn} onClick={() => step(1)} disabled={atEnd} aria-label="Next review">
          <ArrowRight size={20} weight="bold" />
        </button>
      </div>
    </div>
  );
}
