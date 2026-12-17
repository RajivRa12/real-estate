import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  image?: string;
};

/** Dark banner used at the top of every inner page, under the transparent header. */
export function PageHero({ eyebrow, title, intro, image }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
      {image ? (
        <>
          <img
            src={image}
            alt=""
            fetchPriority="high"
            width={1472}
            height={1104}
            className="absolute inset-0 -z-20 size-full object-cover opacity-45"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/70 to-ink/50" />
        </>
      ) : null}
      <div className="mx-auto max-w-7xl px-5 pt-44 pb-20 sm:px-8 sm:pt-52 sm:pb-28">
        <p className="eyebrow animate-in fade-in slide-in-from-bottom-3 text-gold duration-700">
          {eyebrow}
        </p>
        <div className="gold-rule mt-5" />
        <h1 className="mt-6 max-w-4xl animate-in fade-in slide-in-from-bottom-4 text-5xl leading-[1.04] text-balance duration-1000 sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-7 max-w-2xl animate-in fade-in slide-in-from-bottom-4 text-base leading-relaxed text-ink-muted duration-1000 sm:text-lg">
          {intro}
        </p>
      </div>
    </section>
  );
}
