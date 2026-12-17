import { createFileRoute } from "@tanstack/react-router";
import penthouse from "@/assets/penthouse.jpg";
import { CtaBand } from "@/components/site/CtaBand";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { StatsBand } from "@/components/site/StatCounter";
import { Testimonials } from "@/components/site/sections";
import { portfolio } from "@/lib/portfolio";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: seo(
      "Portfolio",
      "Recent sales, acquisitions and leases completed by Aurelle Estates across Bengaluru's prime residential and commercial markets.",
    ),
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="A record of work, told through the properties themselves"
        intro="A selection of recent sales, acquisitions and leases our advisors have completed for clients."
        image={penthouse}
      />

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Recent transactions" title="Completed with care" />
          <ul className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2">
            {portfolio.map((item, i) => (
              <li key={item.title} className={i % 2 === 1 ? "md:mt-20" : ""}>
                <Reveal>
                  <article className="group">
                    <div className="relative aspect-4/3 overflow-hidden bg-ink shadow-elegant">
                      <img
                        src={item.image}
                        alt={`${item.title}, ${item.location}`}
                        loading="lazy"
                        width={1472}
                        height={1104}
                        className="size-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-106"
                      />
                      <span className="eyebrow absolute top-4 left-4 bg-gold px-3 py-2 text-[0.62rem] text-ink">
                        {item.status} {item.year}
                      </span>
                    </div>
                    <div className="mt-7 flex items-start justify-between gap-6">
                      <div className="min-w-0">
                        <h3 className="text-3xl leading-tight">{item.title}</h3>
                        <p className="eyebrow mt-3 text-[0.65rem] text-gold-deep">
                          {item.location}, Bengaluru
                        </p>
                      </div>
                      <p className="shrink-0 font-display text-2xl">{item.value}</p>
                    </div>
                    <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
                      {item.outcome}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink py-20 text-ink-foreground sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <StatsBand />
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading align="center" eyebrow="Testimonials" title="What our clients say" />
          <div className="mt-16">
            <Testimonials />
          </div>
        </div>
      </section>

      <CtaBand
        title="Your property could be the next one here"
        text="Ask for a valuation or tell us what you would like to buy, and an advisor will be in touch."
      />
    </>
  );
}
