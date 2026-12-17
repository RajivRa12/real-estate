import type { ReactNode } from "react";
import aboutImg from "@/assets/about.jpg";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Props = {
  eyebrow: string;
  title: string;
  children: ReactNode;
};

export function AboutSplit({ eyebrow, title, children }: Props) {
  return (
    <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
      <Reveal className="relative">
        <div className="absolute -top-5 -left-5 hidden size-full border border-gold-deep/40 sm:block" />
        <div className="relative aspect-4/5 overflow-hidden bg-ink shadow-elegant">
          <img
            src={aboutImg}
            alt="Sunlit double-height living room opening onto a courtyard garden"
            loading="lazy"
            width={1152}
            height={1440}
            className="size-full object-cover transition-transform duration-[2000ms] ease-out hover:scale-105"
          />
        </div>
      </Reveal>
      <div>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <Reveal delay={0.12} className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
          {children}
        </Reveal>
      </div>
    </div>
  );
}
