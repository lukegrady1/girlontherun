import Link from "next/link";
import { BookButton } from "./BookButton";
import { SocialLinks } from "./SocialLinks";
import { Wordmark, XMark } from "./XMark";
import { fullAddress, hoursSummary, legalNav, nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="damask text-paper">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 sm:pt-24">
        <div className="text-center">
          <p className="t-tag text-blush/80">{site.owner} · since {site.since}</p>
          <p className="t-display mx-auto mt-5 max-w-4xl text-6xl sm:text-8xl">
            Blend in <em className="text-blush">or</em> stand out.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <BookButton className="btn btn-red-on-dark" />
            <a href={site.phoneHref} className="btn btn-line-light focus-ring">
              Call {site.phone}
            </a>
          </div>
        </div>

        <div className="mt-20 grid gap-10 border-t border-paper/15 pt-12 md:grid-cols-3">
          <div>
            <Wordmark light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/70">
              A private hair suite in Shrewsbury, New Jersey. Cuts, color, extensions, and
              HairPeace, by {site.owner}.
            </p>
            <p className="t-display mt-5 text-2xl italic text-paper/90">“{site.tagline}”</p>
            <SocialLinks light className="mt-5" />
          </div>
          <div>
            <p className="t-tag text-blush/80">Visit</p>
            <address className="mt-4 space-y-1.5 text-sm not-italic text-paper/85">
              <p>{fullAddress}</p>
              <p>
                <a href={site.phoneHref} className="link-draw">
                  {site.phone}
                </a>
              </p>
              <p className="text-paper/65">{hoursSummary}</p>
            </address>
          </div>
          <nav aria-label="Footer">
            <p className="t-tag text-blush/80">Explore</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-draw text-paper/85 hover:text-paper">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={site.vagaro.profile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-draw text-paper/85 hover:text-paper"
                >
                  Vagaro reviews
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-paper/15 pt-6 text-xs text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <XMark className="h-3 w-3 text-blush" />© {new Date().getFullYear()} {site.name} by{" "}
            {site.owner}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {legalNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-paper">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
