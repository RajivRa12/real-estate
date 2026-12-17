import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import apartment from "@/assets/apartment.jpg";
import { EnquirySection } from "@/components/site/EnquirySection";
import { PageHero } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/buy")({
  head: () => ({
    meta: seo(
      "Buy a Property",
      "Looking for a home, plot or commercial space in Bengaluru? Tell Aurelle Estates your location, property type and budget.",
    ),
  }),
  component: BuyPage,
});

function BuyPage() {
  return (
    <>
      <PageHero
        eyebrow="For buyers"
        title="Tell us the home you have in mind"
        intro="Share the location, property type and budget you are looking at. We search our own listings and the owners we work with."
        image={apartment}
      />
      <EnquirySection
        sourcePage="/buy"
        eyebrow="Buyer requirements"
        title="What are you looking for?"
        intro="A few details are enough to start. Prefer to talk? Call or message us directly."
        defaults={{ interest: "Buying" }}
      />
      <section className="py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-5 sm:px-8 md:flex-row md:items-center md:justify-between">
          <h2 className="text-3xl sm:text-4xl">Would you rather browse first?</h2>
          <Link
            to="/properties"
            className="eyebrow inline-flex items-center gap-3 border-b border-gold-deep pb-2 text-foreground transition-colors hover:text-gold-deep"
          >
            See our properties <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
