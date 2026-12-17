import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, intro, tone = "light", align = "left" }: Props) {
  const centered = align === "center";
  return (
    <Reveal className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`eyebrow ${tone === "dark" ? "text-gold" : "text-gold-deep"}`}>{eyebrow}</p>
      <div className={`gold-rule mt-5 ${centered ? "mx-auto" : ""}`} />
      <h2 className="mt-6 text-4xl leading-[1.08] text-balance sm:text-5xl lg:text-6xl">{title}</h2>
      {intro ? (
        <p
          className={`mt-6 text-base leading-relaxed sm:text-lg ${
            tone === "dark" ? "text-ink-muted" : "text-muted-foreground"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
