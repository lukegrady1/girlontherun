import { InstagramLogo, TiktokLogo } from "@phosphor-icons/react/dist/ssr";
import { site, socialLinks } from "@/lib/site";

const ICONS = { Instagram: InstagramLogo, TikTok: TiktokLogo } as const;

/*
  Tam's Instagram and TikTok as round icon buttons. Renders nothing until a
  URL is set in site.social, so an unconfirmed handle never ships.
*/
export function SocialLinks({ light = false, className = "" }: { light?: boolean; className?: string }) {
  const links = socialLinks();
  if (links.length === 0) return null;
  const tone = light
    ? "border-paper/30 text-paper hover:border-red hover:bg-red"
    : "border-ink/20 text-ink hover:border-red hover:bg-red hover:text-white";
  return (
    <ul className={`flex gap-2.5 ${className}`}>
      {links.map((l) => {
        const Icon = ICONS[l.label];
        return (
          <li key={l.label}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${site.name} on ${l.label} (opens in a new tab)`}
              className={`focus-ring grid h-10 w-10 place-items-center rounded-full border transition-colors ${tone}`}
            >
              <Icon size={18} weight="bold" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
