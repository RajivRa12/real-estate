import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Bath, BedDouble, Building2, Check, MapPin, Ruler } from "lucide-react";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { LoanCalculator } from "@/components/site/LoanCalculator";
import { PropertyCard } from "@/components/site/PropertyCard";
import { SectionHeading } from "@/components/site/SectionHeading";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import type { propertyTypeOptions } from "@/lib/enquiry";
import { getProperty, properties, type CategorySlug } from "@/lib/properties";
import { seo } from "@/lib/seo";

type PropertyTypeOption = (typeof propertyTypeOptions)[number];

const categoryToPropertyType: Record<CategorySlug, PropertyTypeOption> = {
  "luxury-villas": "Luxury Villa",
  "residential-apartments": "Residential Apartment",
  "commercial-properties": "Commercial Property",
  "independent-houses": "Independent House",
  "residential-plots": "Residential Plot",
  "investment-properties": "Investment Property",
};

export const Route = createFileRoute("/properties/$slug")({
  loader: ({ params }) => {
    const property = getProperty(params.slug);
    if (!property) throw notFound();
    return property;
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: seo("Property not found", "The property you are looking for could not be found.") };
    }
    return {
      meta: seo(
        `${loaderData.title}, ${loaderData.location}`,
        `${loaderData.summary} ${loaderData.price}.`,
      ),
    };
  },
  component: PropertyDetailPage,
});

function PropertyDetailPage() {
  const property = Route.useLoaderData();
  const others = properties.filter((p) => p.slug !== property.slug).slice(0, 3);
  const primaryCategory = property.categories[0];
  const mappedType = primaryCategory ? categoryToPropertyType[primaryCategory] : undefined;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img
          src={property.image}
          alt={`${property.title}, ${property.location}`}
          fetchPriority="high"
          width={1472}
          height={1104}
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/50 to-ink/40" />
        <div className="mx-auto flex min-h-[78svh] max-w-7xl flex-col justify-end px-5 pt-44 pb-16 sm:px-8 sm:pb-20">
          <Link
            to="/properties"
            className="eyebrow inline-flex items-center gap-2 self-start text-[0.65rem] text-ink-foreground/80 hover:text-gold"
          >
            <ArrowLeft className="size-4" /> All properties
          </Link>
          <p className="eyebrow mt-8 animate-in fade-in fill-mode-both text-gold duration-700">
            {property.type}
          </p>
          <h1 className="mt-5 max-w-4xl animate-in fade-in slide-in-from-bottom-4 fill-mode-both text-5xl leading-[1.04] text-balance duration-1000 sm:text-7xl">
            {property.title}
          </h1>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <p className="flex items-center gap-2 text-sm text-ink-foreground/85">
              <MapPin className="size-4 text-gold" />
              {property.location}
            </p>
            <p className="font-display text-5xl text-gold">{property.price}</p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="min-w-0">
            <ul className="flex flex-wrap gap-px overflow-hidden border border-border bg-border">
              <li className="min-w-[9.5rem] flex-1 bg-card p-6">
                <Building2 className="size-5 text-gold-deep" strokeWidth={1.5} />
                <p className="mt-4 font-display text-3xl">{property.type}</p>
                <p className="eyebrow mt-2 text-[0.6rem] text-muted-foreground">Property type</p>
              </li>
              {property.bedrooms !== undefined ? (
                <li className="min-w-[9.5rem] flex-1 bg-card p-6">
                  <BedDouble className="size-5 text-gold-deep" strokeWidth={1.5} />
                  <p className="mt-4 font-display text-3xl">{property.bedrooms}</p>
                  <p className="eyebrow mt-2 text-[0.6rem] text-muted-foreground">Bedrooms</p>
                </li>
              ) : null}
              {property.bathrooms !== undefined ? (
                <li className="min-w-[9.5rem] flex-1 bg-card p-6">
                  <Bath className="size-5 text-gold-deep" strokeWidth={1.5} />
                  <p className="mt-4 font-display text-3xl">{property.bathrooms}</p>
                  <p className="eyebrow mt-2 text-[0.6rem] text-muted-foreground">Bathrooms</p>
                </li>
              ) : null}
              <li className="min-w-[9.5rem] flex-1 bg-card p-6">
                <Ruler className="size-5 text-gold-deep" strokeWidth={1.5} />
                <p className="mt-4 font-display text-3xl">
                  {property.areaSqFt.toLocaleString("en-IN")} sq ft
                </p>
                <p className="eyebrow mt-2 text-[0.6rem] text-muted-foreground">
                  {property.areaLabel}
                </p>
              </li>
            </ul>

            <div className="mt-14">
              <p className="eyebrow text-gold-deep">The property</p>
              <div className="gold-rule mt-5" />
              <p className="mt-7 font-display text-3xl leading-snug">{property.summary}</p>
              <p className="mt-6 text-base leading-relaxed text-muted-foreground">
                {property.description}
              </p>
            </div>

            <div className="mt-14">
              <h2 className="text-4xl">Features</h2>
              <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {property.features.map((f) => (
                  <li key={f} className="flex gap-3 border-b border-border pb-4 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-gold-deep" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-14">
              <LoanCalculator price={property.price} />
            </div>

            <div className="mt-12">
              <WhatsAppButton
                label="Ask on WhatsApp"
                message={`Hello Aurelle Estates, I am interested in ${property.title}, ${property.location} (${property.price}). Please share more details.`}
              />
            </div>
          </div>

          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-4xl">Arrange a private viewing</h2>
            <p className="mt-4 mb-8 text-sm leading-relaxed text-muted-foreground">
              Send your details and an advisor will share the full brochure and viewing times.
            </p>
            <EnquiryForm
              sourcePage={`/properties/${property.slug}`}
              defaults={{
                interest: "Buying",
                preferredLocation: property.location,
                ...(mappedType ? { propertyType: mappedType } : {}),
                message: `I would like to arrange a viewing for ${property.title}.`,
              }}
            />
          </div>
        </div>
      </section>

      <section className="bg-sand py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="More to explore" title="Other properties you may like" />
          <ul className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}>
                <PropertyCard property={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
