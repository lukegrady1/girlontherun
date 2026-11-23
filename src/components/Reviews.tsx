import { Star } from "@phosphor-icons/react/dist/ssr";
import { XMark } from "./XMark";
import { reviews, site } from "@/lib/site";

/*
  Verbatim Vagaro reviews. One featured quote is set huge and centered;
  the rest sit in a horizontal, swipeable rail of cards (scroll-snap, no
  JS). No per-review stars: only Vagaro's aggregate is shown.
*/
export function Reviews({ limit }: { limit?: number }) {
  const lead = reviews.find((r) => r.name === "Tessy S.")!;
  const rest = reviews.filter((r) => r !== lead).slice(0, limit);
  return (
    <div>
      <figure className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <XMark className="mx-auto h-6 w-6 text-red" />
        <blockquote className="t-display mt-8 text-[2.1rem] leading-[1.1] sm:text-5xl">
          “{lead.quote}”
        </blockquote>
        <figcaption className="t-tag mt-8 text-muted">{lead.name} · Vagaro</figcaption>
      </figure>

      <div className="mx-auto mt-16 flex max-w-7xl items-end justify-between gap-6 px-4 sm:px-6">
        <p className="t-display text-3xl sm:text-4xl">
          More from the <em>chair</em>
        </p>
        <a
          href={site.vagaro.reviews}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring hidden items-center gap-2 text-sm text-muted hover:text-ink sm:flex"
        >
          <span className="flex text-red" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} size={14} weight="fill" />
            ))}
          </span>
          {site.rating.value} · {site.rating.count} reviews on {site.rating.source}
        </a>
      </div>

      <ul
        className="no-scrollbar mx-auto mt-8 flex max-w-7xl snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 sm:scroll-px-6 sm:gap-5 sm:px-6"
        aria-label="Client reviews"
      >
        {rest.map((r) => (
          <li
            key={r.name}
            className="flex w-[82vw] max-w-sm shrink-0 snap-start flex-col justify-between rounded-[1.75rem] bg-card p-7 shadow-[0_1px_0_var(--color-line),0_20px_40px_-28px_rgb(61_11_23/0.35)]"
          >
            <blockquote className="leading-relaxed text-ink-soft">“{r.quote}”</blockquote>
            <p className="t-display mt-6 text-2xl italic text-red">{r.name}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 px-4 text-center text-xs text-muted">Swipe or scroll sideways for more →</p>
    </div>
  );
}
