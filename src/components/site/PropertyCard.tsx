import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Bath, BedDouble, MapPin, Ruler } from "lucide-react";
import type { Property } from "@/lib/properties";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="group flex h-full flex-col bg-card shadow-elegant transition-transform duration-700 hover:-translate-y-2">
      <div className="relative aspect-4/3 overflow-hidden bg-ink">
        <img
          src={property.image}
          alt={`${property.title}, ${property.location}`}
          loading="lazy"
          width={1472}
          height={1104}
          className="size-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-108"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-transparent" />
        <span className="eyebrow absolute top-4 left-4 bg-ink/85 px-3 py-2 text-[0.62rem] text-gold backdrop-blur-sm">
          {property.type}
        </span>
        <p className="absolute bottom-4 left-4 font-display text-3xl text-ink-foreground">
          {property.price}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-3xl leading-tight">{property.title}</h3>
        <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="size-4 shrink-0 text-gold-deep" />
          {property.location}
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-5 text-sm text-foreground">
          {property.bedrooms ? (
            <li className="flex items-center gap-2">
              <BedDouble className="size-4 text-gold-deep" />
              {property.bedrooms} Beds
            </li>
          ) : null}
          {property.bathrooms ? (
            <li className="flex items-center gap-2">
              <Bath className="size-4 text-gold-deep" />
              {property.bathrooms} Baths
            </li>
          ) : null}
          <li className="flex items-center gap-2">
            <Ruler className="size-4 text-gold-deep" />
            {property.areaSqFt.toLocaleString("en-IN")} sq ft
          </li>
        </ul>
        <Link
          to="/properties/$slug"
          params={{ slug: property.slug }}
          aria-label={`View property: ${property.title}`}
          className="eyebrow mt-7 inline-flex items-center justify-between border border-foreground/25 px-5 py-4 text-foreground transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ink-foreground"
        >
          View Property
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
