import Image from "next/image";
import Link from "next/link";
import { Star } from "@phosphor-icons/react/dist/ssr";
import { BookButton } from "./BookButton";
import { OpenNow } from "./OpenNow";
import { photos, site } from "@/lib/site";

/*
  Editorial cover over a photo of Tam's suite (damask cabinets, red stool,
  styling chair) under a black overlay, so the white type reads. Centered
  serif slogan, intro, and book button.
*/
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-wine text-paper">
      <Image
        src={photos.suite.src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[50%_60%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/70 to-black/85" />
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-16 text-center sm:px-6 sm:pb-28 sm:pt-24">
        <OpenNow className="text-paper/75" />

        {/*
          SEO: the H1 is what and where people search for ("hair salon" +
          "Shrewsbury, NJ"). The slogan below is display type, not a heading.
        */}
        <h1 className="t-tag mt-5 text-paper">
          Hair Salon &amp; Extensions in {site.address.city}, {site.address.state}
        </h1>
        <p className="t-display mx-auto mt-5 max-w-5xl text-[3.7rem] leading-[0.92] sm:text-8xl lg:text-[8.5rem]">
          <span className="block">
            Run <em className="text-red">For Your Life</em>…
          </span>
          <span className="block">Not From It</span>
        </p>

        <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-paper/85">
          <strong className="font-semibold text-paper">{site.name}</strong> is a private hair suite on
          Broad Street in {site.address.city}, New Jersey, serving Monmouth County with haircuts,
          hair color and balayage, keratin smoothing, hair extensions, and brows. Plus HairPeace,
          handmade lace clip-ins by <span className="italic">{site.owner}</span>, a licensed
          cosmetologist since {site.since}.
        </p>
        <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-paper/30 px-4 py-1.5 text-sm font-medium text-paper">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-red" />
          All genders welcome. Women, men, kids, everyone.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <BookButton className="btn btn-red-on-dark" />
          <Link href="/services/" className="btn btn-line-light focus-ring">
            Explore the menu
          </Link>
        </div>

        <a
          href={site.vagaro.reviews}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring mt-6 inline-flex items-center gap-2 text-sm text-paper/75 hover:text-paper"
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
