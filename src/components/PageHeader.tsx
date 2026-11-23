import Image from "next/image";
import { Ornament } from "./XMark";

/*
  Inner-page title, set like a magazine opener: a small label, a big serif
  headline, a short intro. With an `image`, the photo sits in an arch to the
  right (stacked under the copy on phones); without one, it is centered.
*/
export function PageHeader({
  index,
  eyebrow,
  title,
  intro,
  image,
  children,
}: {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  image?: { src: string; alt: string; position?: string };
  children?: React.ReactNode;
}) {
  const label = (
    <p className="t-tag text-red">
      {index && <span className="text-muted">{index} — </span>}
      {eyebrow}
    </p>
  );

  if (!image) {
    return (
      <section className="border-b border-line">
        <div className="mx-auto max-w-4xl px-4 pb-14 pt-14 text-center sm:px-6 sm:pb-20 sm:pt-20">
          {label}
          <h1 className="t-display mt-5 text-[3.4rem] sm:text-7xl lg:text-[6.5rem]">{title}</h1>
          {intro && <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
          {children}
          <Ornament className="mt-12 text-ink" />
        </div>
      </section>
    );
  }

  return (
    <section className="border-b border-line">
      <div className="mx-auto grid max-w-7xl items-end gap-10 px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div className="min-w-0 lg:pb-10">
          {label}
          <h1 className="t-display mt-5 text-[3.4rem] sm:text-7xl lg:text-[6.5rem]">{title}</h1>
          {intro && <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{intro}</p>}
          {children}
        </div>
        <div className="arch relative mx-auto aspect-[4/5] w-full max-w-sm bg-paper-deep">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 24rem, 90vw"
            className={`object-cover ${image.position ?? ""}`}
          />
        </div>
      </div>
    </section>
  );
}
