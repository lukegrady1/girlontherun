"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "@phosphor-icons/react";
import type { GalleryItem } from "@/lib/site";

/*
  Masonry of work (CSS columns, so each photo keeps its own shape) with
  soft rounded corners and the tag as a little pill. Tapping opens a
  <dialog> lightbox (native focus trap, Escape to close, arrow keys step).
*/
export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  const open = (i: number) => {
    setIndex(i);
    ref.current?.showModal();
  };
  const step = useCallback(
    (d: number) => setIndex((i) => (i + d + items.length) % items.length),
    [items.length],
  );

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    const onKey = (e: KeyboardEvent) => {
      if (!dlg.open) return;
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  const current = items[index];

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-5 md:columns-3 lg:columns-4">
        {items.map((g, i) => (
          <li key={g.src} className="mb-3 break-inside-avoid sm:mb-5">
            <button
              type="button"
              onClick={() => open(i)}
              className={`focus-ring group relative block w-full overflow-hidden bg-paper-deep ${i % 5 === 0 ? "arch" : "rounded-[1.5rem]"}`}
              aria-label={`View larger: ${g.alt}`}
            >
              <span className={`relative block ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"}`}>
                <Image
                  src={g.src}
                  alt={g.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
              </span>
              <span className="absolute bottom-3 left-3 rounded-full bg-paper/90 px-2.5 py-1 text-[0.7rem] font-medium text-ink backdrop-blur">
                {g.tag}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={ref}
        className="m-auto max-h-[92dvh] w-[min(92vw,56rem)] bg-transparent p-0 backdrop:bg-wine/90"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div className="relative overflow-hidden rounded-[1.5rem] bg-wine-deep">
          <div className="relative h-[78dvh]">
            <Image src={current.src} alt={current.alt} fill sizes="92vw" className="object-contain" />
          </div>
          <div className="flex items-center justify-between gap-3 bg-paper px-3 py-2">
            <p className="text-sm text-ink">
              <span className="t-display mr-2 text-lg italic text-red">{current.tag}</span>
              {current.alt}
            </p>
            <div className="flex shrink-0 gap-1">
              <button type="button" onClick={() => step(-1)} className="focus-ring p-2" aria-label="Previous photo">
                <ArrowLeft size={20} />
              </button>
              <button type="button" onClick={() => step(1)} className="focus-ring p-2" aria-label="Next photo">
                <ArrowRight size={20} />
              </button>
              <button type="button" onClick={() => ref.current?.close()} className="focus-ring p-2" aria-label="Close">
                <X size={20} />
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
