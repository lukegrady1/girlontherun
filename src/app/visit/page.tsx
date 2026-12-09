import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { SocialLinks } from "@/components/SocialLinks";
import { VisitBlock } from "@/components/VisitBlock";
import { fullAddress, photos, site, socialLinks, visit } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit · Hours & Directions",
  description: `Girl On The Run is at ${fullAddress}. Open 7 days, late nights Friday and Saturday. Free parking, wheelchair accessible, kid friendly, all genders welcome.`,
  alternates: { canonical: "/visit/" },
};

const FACTS = [
  { label: "Parking", value: visit.parking },
  { label: "Payment", value: visit.payment.join(", ") },
  { label: "Pay over time", value: visit.financing },
  { label: "The space", value: visit.amenities.join(" · ") },
  { label: "Booking", value: "Online on Vagaro, or call the suite." },
  { label: "Language", value: visit.language },
] as const;

export default function VisitPage() {
  return (
    <>
      <PageHeader
        index="Visit"
        eyebrow={`${site.address.city}, New Jersey`}
        title={
          <>
            1026 <em className="text-red">Broad</em> Street
          </>
        }
        intro={`${site.address.unit}. Open seven days a week, with late nights till 9 on Friday and Saturday.`}
        image={{ src: photos.suite.src, alt: photos.suite.alt }}
      />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <VisitBlock />
          <h2 className="t-display mt-24 text-center text-5xl sm:text-6xl">
            Good to <em className="text-red">know</em>
          </h2>
          <dl className="mt-12 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {FACTS.map((f) => (
              <div key={f.label} className="border-t border-line py-6">
                <dt className="t-display text-2xl italic text-red">{f.label}</dt>
                <dd className="mt-2 leading-relaxed text-ink-soft">{f.value}</dd>
              </div>
            ))}
          </dl>
          {socialLinks().length > 0 && (
            <div className="mt-16 flex flex-col items-center gap-5 text-center">
              <p className="t-display text-3xl">
                Follow <em className="text-red">{site.ownerShort}</em>
              </p>
              <SocialLinks />
            </div>
          )}
        </div>
      </section>
      <CtaBand title="See you on Broad Street." />
    </>
  );
}
