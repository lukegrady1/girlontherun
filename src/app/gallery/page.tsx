import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/CtaBand";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHeader } from "@/components/PageHeader";
import { gallery, photos } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Before-and-afters and finished looks from Girl On The Run in Shrewsbury, NJ: balayage, platinum, vivid color, keratin, layered cuts, and bobs.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        index="Gallery"
        eyebrow="Real clients, real chairs"
        title={
          <>
            The <em className="text-red">proof</em>
          </>
        }
        intro="Color corrections, rainbow peekaboos, keratin, platinum, bobs, and long layers. Tap any photo to see it bigger."
      />
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <GalleryGrid items={gallery} />
        </div>
      </section>

      <section className="bg-paper-deep py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="t-display text-center text-5xl sm:text-7xl">
            Inside <em className="text-red">the suite</em>
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {[photos.suite, ...photos.suiteDetails].slice(0, 4).map((p) => (
              <li key={p.src} className="arch relative aspect-[3/4] bg-paper">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Love a look?" sub="Bring the photo to your HairChat." />
    </>
  );
}
