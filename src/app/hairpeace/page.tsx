import type { Metadata } from "next";
import Image from "next/image";
import { BookButton } from "@/components/BookButton";
import { SpinBadge } from "@/components/SpinBadge";
import { XMark } from "@/components/XMark";
import { formatPrice, photos, reviews, serviceGroups } from "@/lib/site";

export const metadata: Metadata = {
  title: "HairPeace Lace Clip-In Extensions",
  description:
    "HairPeace by tam.i.am: handmade one-peace clip-in extensions of 100% Remy human hair sewn onto black lace. TheGarter, ThePanty, POP Peace, L7s, FauxCut. Patent pending. Shrewsbury, NJ.",
  alternates: { canonical: "/hairpeace/" },
};

const pieces = serviceGroups.find((g) => g.id === "hairpeace")!.services;
const meredith = reviews.find((r) => r.name === "Meredith P.")!;

const SPECS = [
  { label: "Sizes", value: "Small · Medium · Large" },
  { label: "Length", value: "14″ · 16″ · 18″" },
  { label: "Shades", value: "Light · Medium · Dark" },
  { label: "Application", value: "About 3 minutes" },
] as const;

/*
  HairPeace gets its own mood: wine damask, blush type, scalloped hem.
  Reads like a lingerie lookbook rather than a price list.
*/
export default function HairPeacePage() {
  return (
    <>
      <section className="damask scallop-b relative pb-6 text-paper">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-20 pt-14 sm:px-6 sm:pb-28 sm:pt-20 lg:grid-cols-[1.3fr_1fr]">
          <div className="min-w-0">
            <p className="t-tag flex flex-wrap items-center gap-3 text-blush/85">
              <span className="rounded-full bg-blush px-2.5 py-0.5 text-wine">New</span>
              Patent pending · Pre-order soon
            </p>
            <h1 className="t-display mt-6 text-[4.2rem] leading-[0.9] text-blush sm:text-[8rem] lg:text-[9.5rem]">
              Hair<em>Peace</em>
            </h1>
            <p className="t-display mt-4 text-3xl italic text-paper/85 sm:text-4xl">
              Lingerie, for your hair.
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80">
              A black lace, lingerie-inspired clip-in collection. Remy human hair, silk thread,
              snag-proof clips, sewn by hand by tam.i.am.
            </p>
            <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-x-8 sm:grid-cols-4">
              {SPECS.map((s) => (
                <div key={s.label} className="border-t border-blush/25 py-4">
                  <dt className="t-tag text-blush/70">{s.label}</dt>
                  <dd className="mt-1.5 text-sm">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10">
              <BookButton className="btn btn-red-on-dark">Book a consultation &amp; measuring</BookButton>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="arch relative aspect-[488/800] border-[6px] border-blush/90">
              <Image src={photos.popPeace.src} alt={photos.popPeace.alt} fill priority sizes="24rem" className="object-cover" />
            </div>
            <SpinBadge tone="blush" text="Handmade · Patent pending · " className="absolute -left-6 bottom-10 h-28 w-28 sm:h-32 sm:w-32" />
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="t-tag text-center text-red">The collection</p>
          <h2 className="t-display mt-4 text-center text-5xl sm:text-7xl">
            Every <em className="text-red">peace</em>, sewn by hand.
          </h2>
          <ul className="mt-16 border-t border-ink/20">
            {pieces.map((p, i) => (
              <li
                key={p.name}
                className="grid gap-3 border-b border-ink/20 py-8 sm:grid-cols-[4rem_1fr_auto] sm:items-baseline sm:gap-8"
              >
                <span className="t-display text-2xl italic text-muted">0{i + 1}</span>
                <div className="min-w-0">
                  <h3 className="t-display text-4xl [overflow-wrap:anywhere] sm:text-5xl">{p.name}</h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-muted">
                    {p.description ?? "Ask Tam at your HairChat."}
                  </p>
                </div>
                <span className={`font-serif text-3xl ${p.price === 0 ? "italic text-red" : ""}`}>{formatPrice(p)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-blush py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="arch relative mx-auto aspect-[4/5] w-full max-w-md border-[6px] border-paper">
            <Image
              src={photos.hairCloset.src}
              alt={photos.hairCloset.alt}
              fill
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="object-cover"
            />
          </div>
          <figure className="min-w-0">
            <XMark className="h-7 w-7 text-red" />
            <blockquote className="t-display mt-7 text-4xl leading-[1.08] sm:text-5xl">“{meredith.quote}”</blockquote>
            <figcaption className="t-tag mt-7 text-ink-soft">{meredith.name} · Vagaro review</figcaption>
            <div className="mt-10">
              <BookButton>Book a measuring</BookButton>
            </div>
          </figure>
        </div>
      </section>
    </>
  );
}
