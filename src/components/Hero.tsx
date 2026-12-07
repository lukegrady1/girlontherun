import Link from "next/link";
import { Star } from "@phosphor-icons/react/dist/ssr";
import { BookButton } from "./BookButton";
import { OpenNow } from "./OpenNow";
import { site } from "@/lib/site";

/*
  Editorial cover: a centered serif headline, intro, and book button.
  The row of three arched photos (and the spinning badge on the middle
  one) is removed for now; restore it from git history (commit 532c52d).
*/
export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 text-center sm:px-6 sm:pb-24 sm:pt-16">
        <OpenNow className="text-muted" />

        {/*
          SEO: the H1 leads with what and where people search for ("hair
          salon" + "Shrewsbury, NJ") in a small line, then the slogan as the
          big display type. Both live inside the one H1, so search engines
          read "Hair Salon & Extensions in Shrewsbury, NJ: Girls run the world."
        */}
        <h1 className="mt-5">
          <span className="t-tag block text-red">
            Hair Salon &amp; Extensions in {site.address.city}, {site.address.state}
            <span className="sr-only">:</span>
          </span>{" "}
          <span className="t-display mx-auto mt-5 block max-w-5xl text-[3.7rem] leading-[0.92] sm:text-8xl lg:text-[8.5rem]">
            Girls <em className="text-red">run</em> the world.
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-ink-soft">
          <strong className="font-semibold text-ink">{site.name}</strong> is a private hair suite on
          Broad Street in {site.address.city}, New Jersey, serving Monmouth County with haircuts,
          hair color and balayage, keratin smoothing, hair extensions, and brows. Plus HairPeace,
          handmade lace clip-ins by <span className="italic">{site.owner}</span>, a licensed
          cosmetologist since {site.since}.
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

    </section>
  );
}
