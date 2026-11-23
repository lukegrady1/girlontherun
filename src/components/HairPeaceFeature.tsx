import Image from "next/image";
import Link from "next/link";
import { BookButton } from "./BookButton";
import { formatPrice, photos, serviceGroups } from "@/lib/site";

const pieces = serviceGroups.find((g) => g.id === "hairpeace")!.services;
const hero = pieces.filter((p) => p.name === "TheGarter" || p.name === "ThePanty");

/*
  HairPeace on wine damask with a blush accent and a scalloped lace edge
  at the bottom, like the hem of a slip. Two photos in overlapping arches.
*/
export function HairPeaceFeature({ compact = false }: { compact?: boolean }) {
  return (
    <section className="damask scallop-b relative pb-6 text-paper">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="min-w-0">
          <p className="t-tag text-blush/85">The HairCloset · Patent pending</p>
          <h2 className="t-display mt-5 text-7xl text-blush sm:text-8xl lg:text-[7.5rem]">
            Hair<em>Peace</em>
          </h2>
          <p className="t-display mt-3 text-3xl italic text-paper/85">Hair lingerie, sewn by hand.</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80">
            One-peace clip-ins of 100% Remy human hair, sewn by Tam onto feather-light black lace
            with the finest silk thread and snag-proof clips. Small, medium, or large; 14, 16, or
            18 inches; light, medium, or dark, then color-blended to you. About a three-minute
            application.
          </p>

          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {hero.map((p) => (
              <li key={p.name} className="rounded-[1.5rem] border border-blush/30 bg-wine-deep/50 p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="t-display text-3xl text-blush">{p.name}</span>
                  <span className="font-serif text-2xl">{formatPrice(p)}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-paper/70">{p.description}</p>
              </li>
            ))}
          </ul>

          {!compact && (
            <p className="mt-4 text-sm text-paper/65">
              Also: POP Peace, L7s, DreadHead, and FauxCut, the short-hair fix with no grow-out.
            </p>
          )}

          <div className="mt-9 flex flex-wrap gap-3">
            <BookButton className="btn btn-red-on-dark">Book a measuring</BookButton>
            <Link href="/hairpeace/" className="btn btn-line-light focus-ring">
              Discover HairPeace
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-lg pb-16">
          <div className="arch relative aspect-[4/5] w-[78%] border-[6px] border-blush/90">
            <Image src={photos.hairCloset.src} alt={photos.hairCloset.alt} fill sizes="(min-width: 1024px) 26rem, 75vw" className="object-cover" />
          </div>
          <div className="arch absolute bottom-0 right-0 w-[46%] border-[6px] border-blush/90 bg-blush">
            <div className="relative aspect-[488/800]">
              <Image src={photos.popPeace.src} alt={photos.popPeace.alt} fill sizes="15rem" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
