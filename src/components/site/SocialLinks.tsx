import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { site } from "@/lib/site";

const items = [
  { label: "Instagram", href: site.social.instagram, Icon: Instagram },
  { label: "LinkedIn", href: site.social.linkedin, Icon: Linkedin },
  { label: "Facebook", href: site.social.facebook, Icon: Facebook },
  { label: "YouTube", href: site.social.youtube, Icon: Youtube },
];

export function SocialLinks({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const cls =
    tone === "dark"
      ? "border-ink-foreground/25 text-ink-foreground hover:border-gold hover:bg-gold hover:text-ink"
      : "border-foreground/25 text-foreground hover:border-ink hover:bg-ink hover:text-ink-foreground";
  return (
    <ul className="flex flex-wrap gap-3">
      {items.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${site.name} on ${label}`}
            className={`inline-flex size-11 items-center justify-center border transition-colors duration-300 ${cls}`}
          >
            <Icon className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
