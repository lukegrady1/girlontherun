import Image from "next/image";
import { BookButton } from "./BookButton";
import { photos, site } from "@/lib/site";

/*
  Closing invitation before the footer: blush band, a round photo of Tam,
  one serif line, and the two ways to book.
*/
export function CtaBand({
  title = "Ready when you are.",
  sub = "Book online in a minute, or call the suite.",
}: {
  title?: string;
  sub?: string;
}) {
  return (
    <section className="bg-blush">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 py-20 text-center sm:px-6 md:flex-row md:text-left">
        <div className="arch-full relative h-36 w-36 shrink-0 border-4 border-paper sm:h-44 sm:w-44">
          <Image src={photos.tam.src} alt={photos.tam.alt} fill sizes="11rem" className="object-cover object-[50%_30%]" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="t-display text-5xl sm:text-6xl">{title}</h2>
          <p className="mt-3 text-lg text-ink-soft">{sub}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3">
          <BookButton />
          <a href={site.phoneHref} className="btn btn-line focus-ring">
            {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
