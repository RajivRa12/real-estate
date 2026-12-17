import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Calculator,
  Handshake,
  Home,
  KeyRound,
  LineChart,
  MessagesSquare,
  Quote,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Tag,
  UserRoundCheck,
} from "lucide-react";
import { categories, properties } from "@/lib/properties";
import { Reveal } from "./Reveal";

export const services = [
  {
    Icon: Home,
    title: "Property Buying Assistance",
    text: "We shortlist verified homes that fit your brief, arrange private viewings and negotiate the price on your behalf.",
  },
  {
    Icon: Tag,
    title: "Property Selling",
    text: "Accurate pricing, professional photography and a qualified buyer network so your property sells on the right terms.",
  },
  {
    Icon: KeyRound,
    title: "Rental Services",
    text: "Tenant screening, lease drafting and handover for owners, and a curated set of homes for those looking to rent.",
  },
  {
    Icon: LineChart,
    title: "Property Investment Consulting",
    text: "Yield analysis, micro-market research and portfolio advice for investors building long-term value in property.",
  },
  {
    Icon: MessagesSquare,
    title: "Real Estate Consultation",
    text: "One-to-one guidance on location, timing, financing and paperwork before you commit to a decision.",
  },
  {
    Icon: Calculator,
    title: "Property Valuation",
    text: "A clear, evidence-based market value drawn from recent transactions and on-site assessment.",
  },
];

export function ServicesGrid() {
  return (
    <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {services.map(({ Icon, title, text }, i) => (
        <Reveal key={title} delay={(i % 3) * 0.08} className="h-full">
          <div className="group relative h-full bg-card p-8 transition-colors duration-500 hover:bg-ink hover:text-ink-foreground sm:p-10">
            <Icon className="size-8 text-gold-deep transition-colors duration-500 group-hover:text-gold" strokeWidth={1.25} />
            <h3 className="mt-8 text-3xl leading-tight">{title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground transition-colors duration-500 group-hover:text-ink-muted">
              {text}
            </p>
            <span className="absolute top-8 right-8 font-display text-2xl text-gold-deep/50 group-hover:text-gold/60">
              0{i + 1}
            </span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export const reasons = [
  {
    Icon: Sparkles,
    title: "Professional expertise",
    text: "Fourteen years advising buyers, sellers and investors across Bengaluru's prime neighbourhoods.",
  },
  {
    Icon: ScrollText,
    title: "Transparent transactions",
    text: "Clear pricing, documented offers and no hidden charges at any stage of the deal.",
  },
  {
    Icon: BadgeCheck,
    title: "Verified property options",
    text: "Titles, approvals and ownership are checked before a property is ever shown to you.",
  },
  {
    Icon: UserRoundCheck,
    title: "Personalised consultation",
    text: "One dedicated advisor who learns your brief and stays with you throughout.",
  },
  {
    Icon: Handshake,
    title: "End-to-end assistance",
    text: "From the first viewing to loan support, legal paperwork and registration day.",
  },
];

export function WhyChooseUs() {
  return (
    <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-5">
      {reasons.map(({ Icon, title, text }, i) => (
        <li key={title}>
          <Reveal delay={i * 0.07}>
            <Icon className="size-7 text-gold" strokeWidth={1.25} />
            <h3 className="mt-6 text-2xl leading-tight">{title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{text}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

const categoryIcons = [Sparkles, Building2, ShieldCheck, Home, ScrollText, LineChart];

export function CategoriesGrid() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((c, i) => {
        const Icon = categoryIcons[i] ?? Home;
        const count = properties.filter((p) => p.categories.includes(c.slug)).length;
        return (
          <li key={c.slug}>
            <Reveal delay={(i % 3) * 0.08}>
              <Link
                to="/properties"
                search={{ category: c.slug }}
                className="group flex h-full items-start justify-between gap-6 border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold-deep hover:shadow-elegant"
              >
                <div className="min-w-0">
                  <Icon className="size-6 text-gold-deep" strokeWidth={1.25} />
                  <h3 className="mt-5 text-2xl leading-tight">{c.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.blurb}</p>
                  <p className="eyebrow mt-5 text-[0.62rem] text-gold-deep">
                    {count} {count === 1 ? "listing" : "listings"}
                  </p>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-gold-deep" />
              </Link>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}

export const testimonials = [
  {
    quote:
      "Aurelle found us a villa that never reached the open market. Every document was checked before we saw it, and the negotiation saved us far more than we expected.",
    name: "Meera Krishnan",
    role: "Bought a villa in Whitefield",
  },
  {
    quote:
      "I sold my late father's house from abroad. They handled valuation, viewings and registration, and kept me informed at each step. It was calm and completely transparent.",
    name: "Arjun Shetty",
    role: "Sold an independent house in Jayanagar",
  },
  {
    quote:
      "As an investor I value numbers over sales talk. Their yield analysis on two commercial floors was honest, and both have performed exactly as projected.",
    name: "Priya Venkataraman",
    role: "Commercial investor, Bellandur",
  },
];

export function Testimonials() {
  return (
    <ul className="grid gap-6 lg:grid-cols-3">
      {testimonials.map((t, i) => (
        <li key={t.name}>
          <Reveal delay={i * 0.1} className="h-full">
            <figure className="flex h-full flex-col border border-border bg-card p-8 shadow-elegant sm:p-10">
              <Quote className="size-8 text-gold-deep" strokeWidth={1.25} />
              <blockquote className="mt-6 flex-1 font-display text-2xl leading-snug text-foreground">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                <span
                  aria-hidden="true"
                  className="flex size-12 shrink-0 items-center justify-center bg-ink font-display text-xl text-gold"
                >
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{t.name}</span>
                  <span className="block text-xs text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
