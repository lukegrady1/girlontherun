import Link from "next/link";
import { BookButton } from "./BookButton";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { Wordmark } from "./XMark";
import { hoursSummary, site } from "@/lib/site";

/*
  Two-tier header. A thin wine strip with the address and hours (lg and up
  only), then the cream bar: serif wordmark, links, and a pill Book button.
  Only the cream bar is sticky, so the strip scrolls away.
*/
export function Header() {
  return (
    <>
      <div className="hidden bg-wine text-paper/80 lg:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 text-xs tracking-wide">
          <span>
            {site.address.line1}, {site.address.city}, {site.address.state}
          </span>
          <span className="italic">“{site.tagline}”</span>
          <span>{hoursSummary}</span>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="focus-ring" aria-label={`${site.displayName}, home`}>
            <Wordmark />
          </Link>

          <NavLinks />

          <div className="flex items-center gap-2">
            <a
              href={site.phoneHref}
              className="link-draw focus-ring mr-2 hidden text-sm font-medium xl:inline"
            >
              {site.phone}
            </a>
            <BookButton className="btn btn-red btn-sm" arrow={false}>
              Book now
            </BookButton>
            <MobileMenu />
          </div>
        </div>
      </header>
    </>
  );
}
