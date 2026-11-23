import { MapPin, NavigationArrow, Phone } from "@phosphor-icons/react/dist/ssr";
import { HoursTable } from "./HoursTable";
import { OpenNow } from "./OpenNow";
import { fullAddress, site, visit } from "@/lib/site";

/* Address, hours, and a rounded map, side by side on a soft card. */
export function VisitBlock() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
      <div className="rounded-[2rem] bg-card p-7 shadow-[0_1px_0_var(--color-line)] sm:p-10">
        <OpenNow className="text-muted" />
        <h3 className="t-display mt-3 text-4xl">Find the suite</h3>
        <p className="mt-4 flex gap-2.5 text-lg">
          <MapPin size={22} weight="fill" className="mt-1 shrink-0 text-red" aria-hidden="true" />
          <span>{fullAddress}</span>
        </p>
        <p className="mt-1 pl-8 text-sm text-muted">{visit.parking}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={site.mapsHref} target="_blank" rel="noopener noreferrer" className="btn btn-ink btn-sm focus-ring">
            <NavigationArrow size={16} aria-hidden="true" />
            Directions
          </a>
          <a href={site.phoneHref} className="btn btn-line btn-sm focus-ring">
            <Phone size={16} aria-hidden="true" />
            {site.phone}
          </a>
        </div>

        <div className="mt-8">
          <HoursTable />
        </div>
      </div>
      <div className="relative min-h-80 overflow-hidden rounded-[2rem] bg-paper-deep">
        <iframe
          src={site.mapsEmbedSrc}
          title={`Map to ${site.name}, ${fullAddress}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full sepia-[0.25]"
        />
      </div>
    </div>
  );
}
