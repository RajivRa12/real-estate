import { createFileRoute } from "@tanstack/react-router";
import commercial from "@/assets/commercial.jpg";
import { EnquirySection } from "@/components/site/EnquirySection";
import { PageHero } from "@/components/site/PageHero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ServicesGrid, WhyChooseUs } from "@/components/site/sections";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: seo(
      "Services",
      "Buying, selling, rentals, investment consulting, consultation and valuation: real estate services from Aurelle Estates in Bengaluru.",
    ),
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything a property decision needs, under one advisor"
        intro="From the first valuation to the final signature, our services cover the whole life of a property."
        image={commercial}
      />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="What we do"
            title="Six services, one standard of care"
            intro="Choose a single service or let us manage the full journey for you."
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
            title="Why clients stay with us for the next purchase"
          />
          <div className="mt-16">
            <WhyChooseUs />
          </div>
        </div>
      </section>

      <EnquirySection sourcePage="/services" />
    </>
  );
}
