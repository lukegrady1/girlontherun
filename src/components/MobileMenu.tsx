"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X } from "@phosphor-icons/react";
import { hoursSummary, nav, site } from "@/lib/site";
import { BookButton } from "./BookButton";

/*
  Full-height wine sheet with big serif links. It remembers the path it was
  opened on and counts as open only while that is still the current path,
  so any navigation closes it. Escape closes it, and the page behind stops
  scrolling while it is up.
*/
export function MobileMenu() {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenOn(null);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpenOn(open ? null : pathname)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink"
      >
        {open ? <X size={20} /> : <List size={20} />}
      </button>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Site"
          className="damask fixed inset-x-0 top-[4.5rem] bottom-0 z-50 overflow-y-auto px-6 pb-10 pt-8 text-paper"
        >
          <ul className="space-y-1">
            {nav.map((n) => {
              const active = pathname === n.href;
              return (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    className={`t-display focus-ring block py-1.5 text-5xl ${active ? "italic text-blush" : "text-paper"}`}
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-10 grid gap-3">
            <BookButton className="btn btn-red-on-dark w-full" />
            <a href={site.phoneHref} className="btn btn-line-light focus-ring w-full">
              Call {site.phone}
            </a>
          </div>
          <p className="mt-8 text-center text-sm text-paper/60">{hoursSummary}</p>
        </nav>
      )}
    </div>
  );
}
