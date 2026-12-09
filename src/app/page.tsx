import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { CategoryCards } from "@/components/CategoryCards";
import { CtaBand } from "@/components/CtaBand";
import { GalleryGrid } from "@/components/GalleryGrid";
import { HairPeaceFeature } from "@/components/HairPeaceFeature";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { Reviews } from "@/components/Reviews";
import { VisitBlock } from "@/components/VisitBlock";
import { LogoMark, Ornament } from "@/components/XMark";
import { about, gallery, photos, site } from "@/lib/site";

/* Words for the "every..." line under the hero; set as a quiet serif row. */
const PROMISES = ["Every gender", "Every hair type", "Every texture", "Every age"] as const;

function SectionHead({
  label,
  title,
  children,
  center = false,
}: {
  label: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="t-tag text-red">{label}</p>
      <h2 className="t-display mt-4 text-5xl sm:text-7xl">{title}</h2>
      {children && <div className="mt-5 text-lg leading-relaxed text-ink-soft">{children}</div>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Hero />

      <section className="border-y border-line bg-card py-7">
        <ul className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 text-center">
          {PROMISES.map((p, i) => (
            <li key={p} className="t-display flex items-center gap-8 text-2xl italic sm:text-3xl">
              {i > 0 && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-red" />}
              {p}
            </li>
          ))}
        </ul>
      </section>

      {/* Meet Tam */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-2 lg:order-1">
            <div className="arch relative mx-auto aspect-[4/5] w-full max-w-md bg-paper-deep">
              <Image src={photos.tam.src} alt={photos.tam.alt} fill sizes="(min-width: 1024px) 28rem, 90vw" className="object-cover object-[50%_25%]" />
            </div>
            <div className="arch-full absolute -bottom-6 left-2 grid h-36 w-36 place-items-center border-[6px] border-paper bg-white text-ink sm:left-6 sm:h-44 sm:w-44">
              <LogoMark className="h-[62%] w-[62%]" title={photos.logoSign.alt} />
            </div>
          </Reveal>
          <Reveal delay={100} className="order-1 min-w-0 lg:order-2">
            <SectionHead
              label={`Meet ${site.ownerShort}`}
              title={
                <>
                  Stylist, seamstress, <em className="text-red">and</em> your hair person since{" "}
                  {site.since}.
                </>
              }
            >
              <p>{about.bio[0]}</p>
            </SectionHead>
            <ul className="mt-10 space-y-5">
              {about.pillars.map((p, i) => (
                <li key={p.title} className="flex gap-5 border-t border-line pt-5">
                  <span className="t-display text-3xl italic text-red">{["i", "ii", "iii"][i]}</span>
                  <div>
                    <p className="font-semibold">{p.title}</p>
                    <p className="mt-1 text-[0.95rem] leading-relaxed text-muted">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/about/" className="link-draw focus-ring mt-9 inline-flex items-center gap-2 font-medium">
              Read Tam’s story <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Menu */}
      <section className="bg-paper-deep py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead
            center
            label="The menu"
            title={
              <>
                Something for <em className="text-red">every</em> visit.
              </>
            }
          >
            <p>
              Eleven categories, every price listed. Not sure where to start? Book a free{" "}
              <Link href="/services/#hairchat" className="text-red underline decoration-1 underline-offset-4">
                HairChat
              </Link>{" "}
              first.
            </p>
          </SectionHead>
          <div className="mt-16">
            <CategoryCards />
          </div>
        </div>
      </section>

      <HairPeaceFeature compact />

      {/* Work */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead
              label="The work"
              title={
                <>
                  Fresh out of <em className="text-red">the chair.</em>
                </>
              }
            />
            <Link href="/gallery/" className="btn btn-line focus-ring">
              See the full gallery
            </Link>
          </div>
          <div className="mt-14">
            <GalleryGrid items={gallery.slice(0, 8)} />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-paper-deep py-24 sm:py-32">
        <p className="t-tag mb-10 text-center text-red">Kind words</p>
        <Reviews limit={8} />
      </section>

      {/* Visit */}
      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHead
            center
            label="Visit"
            title={
              <>
                1026 Broad Street, <em className="text-red">Shrewsbury.</em>
              </>
            }
          />
          <Ornament className="mb-14 mt-10 text-ink" />
          <VisitBlock />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
