import { createFileRoute, Link } from "@tanstack/react-router";
import villa from "@/assets/villa.jpg";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { PropertyCard } from "@/components/site/PropertyCard";
import { Reveal } from "@/components/site/Reveal";
import { categories, properties, type CategorySlug } from "@/lib/properties";
import { seo } from "@/lib/seo";

type Search = {
  category?: CategorySlug;
};

function isCategorySlug(value: unknown): value is CategorySlug {
  return typeof value === "string" && categories.some((c) => c.slug === value);
}

export const Route = createFileRoute("/properties/")({
  validateSearch: (search: Record<string, unknown>): Search => {
    const raw = search["category"];
    return isCategorySlug(raw) ? { category: raw } : {};
  },
  head: () => ({
    meta: seo(
      "Properties",
      "Luxury villas, apartments, commercial buildings, independent houses and plots for sale in Bengaluru, each verified by Aurelle Estates.",
    ),
  }),
  component: PropertiesPage,
});

function PropertiesPage() {
  const { category } = Route.useSearch();
  const filtered = category
    ? properties.filter((p) => p.categories.includes(category))
    : properties;

  const chipBase = "eyebrow border px-5 py-3 text-[0.65rem] transition-colors duration-300";
  const activeChip = `${chipBase} border-ink bg-ink text-ink-foreground`;
  const idleChip = `${chipBase} border-foreground/25 text-foreground hover:border-gold-deep hover:text-gold-deep`;

  return (
    <>
      <PageHero
        eyebrow="Properties"
        title="Homes and addresses worth the search"
        intro="Every listing has been inspected and its paperwork verified by our advisors."
        image={villa}
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav aria-label="Property categories" className="flex flex-wrap gap-3">
            <Link to="/properties" className={!category ? activeChip : idleChip}>
              All
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                to="/properties"
                search={{ category: c.slug }}
                className={category === c.slug ? activeChip : idleChip}
              >
                {c.name}
              </Link>
            ))}
          </nav>

          <p className="mt-10 text-sm text-muted-foreground" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "property" : "properties"}
          </p>

          <ul className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <PropertyCard property={p} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Looking for something that is not listed?"
        text="Many of our properties are offered privately. Share your brief and we will search on your behalf."
      />
    </>
  );
}
