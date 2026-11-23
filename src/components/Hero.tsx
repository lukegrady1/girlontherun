import Image from "next/image";
import Link from "next/link";
import { Star } from "@phosphor-icons/react/dist/ssr";
import { BookButton } from "./BookButton";
import { OpenNow } from "./OpenNow";
import { SpinBadge } from "./SpinBadge";
import { gallery, photos, site } from "@/lib/site";

/*
  Editorial cover. A centered serif headline over a row of three arches:
  platinum waves, Tam in the middle (tallest), and rose-pink ends.
  The spinning badge overlaps the middle arch. On phones only the center
  arch shows, so the cover stays one screen.
*/
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 pt-12 text-center sm:px-6 sm:pt-16">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-muted">
          <span className="t-tag">
            {site.address.city}, New Jersey
          </span>
          <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-current sm:block" />
          <OpenNow />
        </div>

        <h1 className="t-display mx-auto mt-6 max-w-5xl text-[3.7rem] leading-[0.92] sm:text-8xl lg:text-[8.5rem]">
          Girls <em className="text-red">run</em> the world.
        </h1>

        <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-ink-soft">
          A private hair suite on Broad Street. Cuts, color, extensions, and HairPeace, the
          handmade lace clip-ins, by <span className="italic">{site.owner}</span>, licensed
          since {site.since}.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <BookButton />
          <Link href="/services/" className="btn btn-line focus-ring">
            Explore the menu
          </Link>
        </div>

        <a
          href={site.vagaro.reviews}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring mt-6 inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
        >
          <span className="flex text-red" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} size={14} weight="fill" />
            ))}
          </span>
          {site.rating.value} from {site.rating.count} reviews on {site.rating.source}
        </a>
      </div>

      <div className="relative mx-auto mt-14 grid max-w-6xl grid-cols-1 items-end gap-5 px-4 sm:px-6 md:grid-cols-[1fr_1.25fr_1fr]">
        <div className="arch relative hidden aspect-[3/4] bg-paper-deep md:block">
          <Image src={gallery[3].src} alt={gallery[3].alt} fill priority sizes="22rem" className="object-cover" />
        </div>
        <div className="relative">
          <div className="arch relative mx-auto aspect-[4/5] max-w-sm bg-paper-deep md:aspect-[3/4] md:max-w-none">
            <Image
              src={photos.tam.src}
              alt={photos.tam.alt}
              fill
              priority
              sizes="(min-width: 768px) 28rem, 90vw"
              className="object-cover object-bottom"
            />
          </div>
          <SpinBadge className="absolute -top-8 right-2 h-28 w-28 sm:right-[-1.5rem] sm:h-32 sm:w-32" />
        </div>
        <div className="arch relative hidden aspect-[3/4] bg-paper-deep md:block">
          <Image src={gallery[12].src} alt={gallery[12].alt} fill priority sizes="22rem" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
