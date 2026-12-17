import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { AboutSplit } from "@/components/site/AboutSplit";
import { BuyOrSell } from "@/components/site/BuyOrSell";
import { HowItWorks } from "@/components/site/HowItWorks";
import { EnquirySection } from "@/components/site/EnquirySection";
import { Hero } from "@/components/site/Hero";
import { PropertyCard } from "@/components/site/PropertyCard";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { StatsBand } from "@/components/site/StatCounter";
import {
  CategoriesGrid,
  ServicesGrid,
  Testimonials,
  WhyChooseUs,
} from "@/components/site/sections";
import { properties } from "@/lib/properties";
import { seo } from "@/lib/seo";
import { site } from "@/lib/site";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: seo("Luxury Real Estate in Bengaluru", site.description),
  }),
  component: Index,
});

const moreLink =
  "eyebrow inline-flex items-center gap-3 border-b border-gold-deep pb-2 text-foreground transition-colors hover:text-gold-deep";

function Index() {
  return (
    <>
      <Hero />

      <section className="py-24 sm:py-32">
        <AboutSplit
          eyebrow={`About ${site.name}`}
          title="Property advice built on trust, not on listings"
        >
          <p>
            For fourteen years we have guided families, founders and investors through
            Bengaluru’s most sought-after neighbourhoods. We take on a limited number of clients
            at a time, so each one works with a senior advisor from the first call to
            registration day.
          </p>
          <p>
            Every property we present has had its title, approvals and ownership checked before
            you see it.
          </p>
          <Link to="/about" className={moreLink}>
            Our story <ArrowRight className="size-4" />
          </Link>
        </AboutSplit>
        <div className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
          <StatsBand />
        </div>
      </section>

      <section className="bg-sand py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Featured properties"
              title="A private selection, chosen this season"
              intro="Verified homes and commercial addresses currently available through our advisors."
            />
            <Link to="/properties" className={`${moreLink} shrink-0 self-start lg:self-end`}>
              View all properties <ArrowRight className="size-4" />
            </Link>
          </div>
          <ul className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={(i % 3) * 0.1} className="h-full">
                  <PropertyCard property={p} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Property categories"
            title="Find the kind of place you have in mind"
          />
          <div className="mt-14">
            <CategoriesGrid />
          </div>
        </div>
      </section>

      <BuyOrSell />

      <HowItWorks />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Services"
            title="Guidance for every property decision"
            intro="Whether you are buying a first home or restructuring a portfolio, one advisor leads the whole process."
          />
          <div className="mt-14">
            <ServicesGrid />
          </div>
        </div>
      </section>

      <section className="bg-ink py-24 text-ink-foreground sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            tone="dark"
            eyebrow="Why choose us"
            title="The difference is in how we work"
          />
          <div className="mt-16">
            <WhyChooseUs />
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            align="center"
            eyebrow="Testimonials"
            title="In our clients’ words"
          />
          <div className="mt-16">
            <Testimonials />
          </div>
        </div>
      </section>

      <EnquirySection sourcePage="/" />
    </>
  );
}
