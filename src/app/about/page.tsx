import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SpinBadge } from "@/components/SpinBadge";
import { XMark } from "@/components/XMark";
import { about, photos, site, visit } from "@/lib/site";

export const metadata: Metadata = {
  title: "About tam.i.am",
  description:
    "Meet tam.i.am, licensed cosmetologist since 2001 and creator of Girl On The Run and HairPeace lace clip-ins. A private suite on Broad Street in Shrewsbury, NJ.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        index="About"
        eyebrow="The girl on the run"
        title={
          <>
            Meet <em className="text-red">{site.owner}</em>
          </>
        }
        intro={`Licensed cosmetologist since ${site.since}. Hair artist, seamstress, and the hairdresser some clients have had since they were in a stroller.`}
        image={{ src: photos.tam.src, alt: photos.tam.alt, position: "object-[50%_20%]" }}
      />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
            <h2 className="t-display text-center text-5xl sm:text-7xl">
              Hair artistry <em className="text-red">meets</em> seamstressing.
            </h2>
            <div className="mt-12 space-y-6 text-lg leading-relaxed text-ink-soft">
              {about.bio.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-blush py-24 sm:py-28">
        <figure className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <XMark className="mx-auto h-6 w-6 text-red" />
          <blockquote className="t-display mt-8 text-5xl leading-[1.05] sm:text-7xl">
            “{about.promise}”
          </blockquote>
          <figcaption className="t-tag mt-8 text-ink-soft">{site.owner}</figcaption>
        </figure>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="t-display text-center text-5xl sm:text-7xl">
            What you <em className="text-red">can expect</em>
          </h2>
          <ol className="mt-16 grid gap-6 md:grid-cols-3">
            {about.pillars.map((p, i) => (
              <li key={p.title} className="rounded-[2rem] bg-card p-8 text-center shadow-[0_1px_0_var(--color-line)]">
                <span className="t-display text-6xl italic text-red">{["i", "ii", "iii"][i]}</span>
                <h3 className="t-display mt-4 text-3xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="damask py-24 text-paper sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
          <div className="min-w-0">
            <p className="t-tag text-blush/85">The suite</p>
            <h2 className="t-display mt-5 text-6xl sm:text-7xl">
              Cozy. Private. <em className="text-blush">Very chic.</em>
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/80">
              Damask walls, red shelves, a vintage dryer hood, a Brow Bar, and the HairCloset. One
              chair, one client, no salon-floor noise.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {[visit.parking, ...visit.amenities].map((a) => (
                <li key={a} className="rounded-full border border-blush/30 px-3.5 py-1.5 text-sm text-paper/90">
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="arch relative aspect-[4/5] w-[80%] border-[6px] border-blush/90">
              <Image src={photos.suite.src} alt={photos.suite.alt} fill sizes="(min-width: 1024px) 30rem, 80vw" className="object-cover" />
            </div>
            <div className="arch-full absolute bottom-6 right-0 aspect-square w-[42%] border-[6px] border-blush/90">
              <Image src={photos.suiteDetails[0].src} alt={photos.suiteDetails[0].alt} fill sizes="14rem" className="object-cover" />
            </div>
            <SpinBadge tone="blush" className="absolute right-[30%] top-4 h-24 w-24 sm:h-28 sm:w-28" text="Shrewsbury · New Jersey · " />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
