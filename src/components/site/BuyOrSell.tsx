import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const cards = [
  {
    to: "/buy" as const,
    eyebrow: "For buyers",
    title: "I am looking for a property",
    text: "Tell us the location, type and budget you have in mind, and we will bring you the homes that fit.",
    cta: "Tell us what you need",
  },
  {
    to: "/sell" as const,
    eyebrow: "For owners",
    title: "I have a property to sell",
    text: "Share your property's details and the price you expect, and we will find the right buyer for it.",
    cta: "Send your property details",
  },
];

export function BuyOrSell() {
  return (
    <section className="bg-sand py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Buying or selling"
          title="Two ways to work with us"
          intro="We show our own listings, and we also connect owners with buyers directly."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {cards.map((card, i) => (
            <Reveal key={card.to} delay={i * 0.1}>
              <Link
                to={card.to}
                className="group flex h-full flex-col bg-card p-8 shadow-elegant transition-transform duration-500 hover:-translate-y-1 sm:p-12"
              >
                <p className="eyebrow text-gold-deep">{card.eyebrow}</p>
                <h3 className="mt-5 text-4xl leading-tight">{card.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
                <span className="eyebrow mt-10 inline-flex items-center gap-3 self-start border-b border-gold-deep pb-2 text-foreground transition-colors group-hover:text-gold-deep">
                  {card.cta} <ArrowRight className="size-4" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
