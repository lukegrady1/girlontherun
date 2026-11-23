import Image from "next/image";
import { Van } from "@phosphor-icons/react/dist/ssr";
import { BookButton } from "./BookButton";
import { OpenOnHash } from "./OpenOnHash";
import { formatPrice, serviceGroups } from "@/lib/site";

/*
  The full Vagaro menu as a stack of accordions (<details>, so it works
  with no JavaScript and the browser handles keyboard and find-in-page).
  The first category starts open. A row of pills at the top jumps to each
  one; OpenOnHash opens a closed category when the link lands on it.
*/
export function ServiceMenu() {
  return (
    <>
      <OpenOnHash />
      <nav aria-label="Menu categories" className="mx-auto max-w-5xl px-4 pt-12 sm:px-6">
        <ul className="flex flex-wrap justify-center gap-2">
          {serviceGroups.map((g) => (
            <li key={g.id}>
              <a
                href={`#${g.id}`}
                className="focus-ring inline-block rounded-full border border-ink/20 px-3.5 py-1.5 text-sm transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="border-t border-ink/20">
          {serviceGroups.map((g, gi) => (
            <details
              key={g.id}
              id={g.id}
              open={gi === 0}
              className="group scroll-mt-28 border-b border-ink/20"
            >
              <summary className="focus-ring flex cursor-pointer items-center gap-4 py-6 sm:gap-6 sm:py-7">
                {g.image ? (
                  <span className="arch relative hidden h-20 w-16 shrink-0 bg-paper-deep sm:block">
                    <Image src={g.image.src} alt="" fill sizes="4rem" className="object-cover" />
                  </span>
                ) : (
                  <span className="hidden h-20 w-16 shrink-0 sm:block" aria-hidden="true" />
                )}
                <span className="min-w-0 flex-1">
                  <span className="t-display block text-4xl [overflow-wrap:anywhere] group-open:italic group-open:text-red sm:text-5xl">
                    {g.title}
                  </span>
                  <span className="mt-1 block text-sm text-muted sm:text-base">
                    {g.blurb} <span className="whitespace-nowrap">· {g.services.length} {g.services.length === 1 ? "service" : "services"}</span>
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/25 transition-colors group-open:border-red group-open:bg-red group-open:text-white"
                >
                  <span className="absolute h-px w-3.5 bg-current" />
                  <span className="plus-v absolute h-3.5 w-px bg-current transition-transform duration-300" />
                </span>
              </summary>

              <ul className="grid gap-x-10 pb-8 sm:pl-[5.5rem] md:grid-cols-2">
                {g.services.map((s) => (
                  <li key={s.name} className="border-t border-line py-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="min-w-0 text-lg font-semibold [overflow-wrap:anywhere]">{s.name}</h3>
                      <span className={`shrink-0 font-serif text-2xl ${s.price === 0 ? "italic text-red" : ""}`}>
                        {formatPrice(s)}
                      </span>
                    </div>
                    {s.mobile && (
                      <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-blush px-2.5 py-0.5 text-xs font-medium text-wine">
                        <Van size={13} aria-hidden="true" /> Mobile service available
                      </p>
                    )}
                    {s.description && (
                      <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{s.description}</p>
                    )}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-5 rounded-[2rem] bg-card px-6 py-10 text-center shadow-[0_1px_0_var(--color-line)]">
          <p className="max-w-xl text-ink-soft">
            Prices are Tam’s current Vagaro menu. “From” prices depend on length, density, and
            history; your HairChat sets the real number. Vagaro offers Affirm on orders over $50.
          </p>
          <BookButton />
        </div>
      </div>
    </>
  );
}
