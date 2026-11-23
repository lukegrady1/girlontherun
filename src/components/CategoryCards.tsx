import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { groupFrom, serviceGroups } from "@/lib/site";

/*
  Home-page menu teaser. Categories that have a photo become arched cards
  (name in serif, starting price under it); the rest are listed as pill
  links underneath, so all eleven are one tap from the full menu.
*/
const withImage = serviceGroups.filter((g) => g.image);
const withoutImage = serviceGroups.filter((g) => !g.image);

export function CategoryCards() {
  return (
    <div>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
        {withImage.map((g) => (
          <li key={g.id} className="min-w-0">
            <Link href={`/services/#${g.id}`} className="focus-ring group block">
              <div className="arch relative aspect-[4/5] bg-paper-deep">
                <Image
                  src={g.image!.src}
                  alt={g.image!.alt}
                  fill
                  sizes="(min-width: 1024px) 26rem, 48vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="t-display text-3xl [overflow-wrap:anywhere] sm:text-4xl">{g.title}</h3>
                  <p className="mt-1 hidden text-sm text-muted sm:block">{g.blurb}</p>
                </div>
                <span className="t-tag mt-2 shrink-0 text-red">{groupFrom(g)}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-14 flex flex-col items-center gap-4 text-center">
        <p className="t-tag text-muted">Also on the menu</p>
        <ul className="flex flex-wrap justify-center gap-2.5">
          {withoutImage.map((g) => (
            <li key={g.id}>
              <Link
                href={`/services/#${g.id}`}
                className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-ink/25 px-4 py-2 text-sm transition-colors hover:border-red hover:bg-red hover:text-white"
              >
                {g.title}
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
