import { createFileRoute } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import { AboutSplit } from "@/components/site/AboutSplit";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { StatsBand } from "@/components/site/StatCounter";
import { WhyChooseUs } from "@/components/site/sections";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: seo(
      "About Us",
      "Meet Aurelle Estates: fourteen years of real estate advisory in Bengaluru, built on verified properties, transparent deals and personal guidance.",
    ),
  }),
  component: AboutPage,
});

const philosophy = [
  {
    title: "Advice before sales",
    text: "We would rather you wait for the right property than settle for an available one. If a deal is not right for you, we will say so.",
  },
  {
    title: "Nothing unverified",
    text: "Titles, approvals, encumbrances and ownership history are checked by our legal partners before a property enters our list.",
  },
  {
    title: "Discretion throughout",
    text: "Many of our transactions never reach the open market. Your brief, your budget and your identity stay private.",
  },
];

const steps = [
  {
    title: "Understand the brief",
    text: "A private conversation about how you live, what you need and what you want the property to do for you.",
  },
  {
    title: "Shortlist and verify",
    text: "We present a small set of properties, each checked for title, approvals and fair market value.",
  },
  {
    title: "View and negotiate",
    text: "Accompanied viewings, then a negotiation led by your advisor with every offer documented.",
  },
  {
    title: "Close with confidence",
    text: "Loan support, legal paperwork and registration, with handover managed to the last key.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A quieter, more careful way to buy and sell property"
        intro="Aurelle Estates is a Bengaluru advisory for people who expect clear answers, verified facts and a single trusted advisor."
        image={hero}
      />

      <section className="py-24 sm:py-32">
        <AboutSplit eyebrow="Who we are" title="Fourteen years, one city, known street by street">
          <p>
            Aurelle Estates began in 2012 with a simple idea: property advice should be given the
            way a good family lawyer gives it, with full information and no pressure. Today our
            advisors cover the city’s prime residential and commercial markets, from Lavelle Road
            and Indiranagar to Whitefield and the northern airport corridor.
          </p>
          <p>
            Our team brings together licensed brokers, valuers and legal specialists. Between
            them they have closed more than 480 transactions for over 1,200 clients, most of whom
            came to us through a recommendation.
          </p>
          <p>
            We stay deliberately small. Each advisor works with a handful of clients at a time,
            which is why the person you first meet is the person beside you on registration day.
          </p>
        </AboutSplit>
      </section>

      <section className="bg-ink py-20 text-ink-foreground sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <StatsBand />
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Our philosophy"
            title="Three principles we do not bend"
            intro="They shape which properties we accept, how we price them and how we speak to you."
          />
          <ul className="mt-16 grid gap-10 md:grid-cols-3">
            {philosophy.map((item, i) => (
              <li key={item.title}>
                <Reveal delay={i * 0.1} className="border-t border-gold-deep pt-8">
                  <p className="font-display text-2xl text-gold-deep">0{i + 1}</p>
                  <h3 className="mt-4 text-3xl leading-tight">{item.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sand py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Professional guidance"
            title="How we guide you, step by step"
          />
          <ol className="mt-16 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="bg-card">
                <Reveal delay={i * 0.08} className="h-full p-8">
                  <p className="eyebrow text-gold-deep">Step {i + 1}</p>
                  <h3 className="mt-5 text-2xl leading-tight">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink-soft py-24 text-ink-foreground sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading tone="dark" eyebrow="Why choose us" title="What you can expect from us" />
          <div className="mt-16">
            <WhyChooseUs />
          </div>
        </div>
      </section>

      <CtaBand
        title="Meet the advisor who will handle your search"
        text="Tell us what you have in mind and we will arrange a private consultation at our Lavelle Road office or at a time that suits you."
      />
    </>
  );
}
