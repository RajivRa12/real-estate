import { site } from "@/lib/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 64 64" className="size-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="8" className="fill-ink-soft" />
        <path
          d="M32 12 14 52h7l4.2-10h13.6L43 52h7L32 12Zm0 15.5L36.4 37h-8.8L32 27.5Z"
          className="fill-gold"
        />
        <rect x="18" y="55" width="28" height="1.6" className="fill-gold" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl tracking-[0.18em] uppercase">Aurelle</span>
        <span className="mt-1 text-[0.58rem] font-semibold tracking-[0.42em] uppercase text-gold">
          Estates
        </span>
      </span>
      <span className="sr-only">{site.name}</span>
    </span>
  );
}
