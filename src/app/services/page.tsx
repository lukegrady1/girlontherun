import type { Metadata } from "next";
import { BookButton } from "@/components/BookButton";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { ServiceMenu } from "@/components/ServiceMenu";
import { allServices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services & Prices",
  description:
    "Full Girl On The Run price list: haircuts from $40, color, balayage, GK keratin, relaxers, extensions and sew-in wefts, brow lamination, braids, RoseGold, and HairPeace clip-ins. Shrewsbury, NJ.",
  alternates: { canonical: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        index="Services"
        eyebrow={`${allServices.length} services · every price listed`}
        title={
          <>
            The <em className="text-red">whole</em> menu
          </>
        }
        intro="Cut, color, smooth, extend, braid, brow. Every price below is straight from Tam’s Vagaro book, so what you see here is what you’ll see when you book."
      >
        <div className="mt-8 flex justify-center">
          <BookButton />
        </div>
      </PageHeader>
      <ServiceMenu />
      <CtaBand title="Can’t decide?" sub="Book a free HairChat and figure it out together." />
    </>
  );
}
