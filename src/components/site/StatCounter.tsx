import { useInView } from "framer-motion";
import gsap from "gsap";
import { useEffect, useRef } from "react";

type Props = { value: number; suffix?: string; prefix?: string; label: string };

/** Shows the final number on the server and counts up to it the first time it is seen. */
export function StatCounter({ value, suffix = "", prefix = "", label }: Props) {
  const numberRef = useRef<HTMLSpanElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { once: true, margin: "0px 0px -60px 0px" });

  useEffect(() => {
    const el = numberRef.current;
    if (!inView || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const counter = { n: 0 };
    const tween = gsap.to(counter, {
      n: value,
      duration: 2,
      ease: "power3.out",
      onUpdate: () => {
        el.textContent = Math.round(counter.n).toLocaleString("en-IN");
      },
    });
    return () => {
      tween.kill();
    };
  }, [inView, value]);

  return (
    <div ref={wrapRef} className="border-l border-gold/40 pl-6">
      <p className="font-display text-5xl leading-none sm:text-6xl">
        {prefix}
        <span ref={numberRef}>{value.toLocaleString("en-IN")}</span>
        {suffix}
      </p>
      <p className="eyebrow mt-4 text-[0.65rem] opacity-70">{label}</p>
    </div>
  );
}

export const stats = [
  { value: 480, suffix: "+", label: "Properties sold" },
  { value: 1200, suffix: "+", label: "Satisfied clients" },
  { value: 14, suffix: "", label: "Years of experience" },
  { value: 2400, prefix: "₹", suffix: " Cr", label: "In property transacted" },
];

export function StatsBand() {
  return (
    <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s) => (
        <StatCounter key={s.label} {...s} />
      ))}
    </div>
  );
}
