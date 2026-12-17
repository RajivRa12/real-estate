import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    title: "Initial consultation",
    text: "A relaxed first conversation, in person or on a call, about what you want to buy or sell and when.",
  },
  {
    title: "Understand your requirements",
    text: "We note your location, budget, property type and must-haves, so nothing unsuitable reaches you.",
  },
  {
    title: "Connect buyers and sellers",
    text: "We introduce the right owner to the right buyer, with the property's papers checked beforehand.",
  },
  {
    title: "Site visits and negotiation",
    text: "We arrange the viewings, negotiate the terms on your behalf and stay with you until registration.",
  },
];

export function HowItWorks() {
  return (
    <section className="overflow-hidden bg-ink py-24 text-ink-foreground sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            tone="dark"
            eyebrow="How it works"
            title="Four clear steps, from first call to handover"
            intro="One advisor leads you through each stage, so you always know what happens next."
          />
          <Link
            to="/contact"
            className="eyebrow inline-flex shrink-0 items-center gap-3 self-start border-b border-gold pb-2 text-ink-foreground transition-colors hover:text-gold lg:self-end"
          >
            Start the conversation <ArrowRight className="size-4" />
          </Link>
        </div>

        <ol className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.08}>
                <div className="flex items-center gap-4">
                  <span className="font-display text-6xl leading-none text-gold">0{i + 1}</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-gold/30" />
                </div>
                <h3 className="mt-7 text-2xl leading-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
