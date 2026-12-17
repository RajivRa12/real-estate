import { createFileRoute } from "@tanstack/react-router";
import { EnquirySection } from "@/components/site/EnquirySection";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";
import { SocialLinks } from "@/components/site/SocialLinks";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { seo } from "@/lib/seo";
import { site } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: seo(
      "Contact",
      "Speak to an Aurelle Estates advisor: call, email, WhatsApp or visit our Lavelle Road office in Bengaluru, or send a property enquiry online.",
    ),
  }),
  component: ContactPage,
});

function ContactPage() {
  const details = [
    { label: "Phone", value: site.phoneDisplay, href: site.phoneHref },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Office", value: `${site.addressLines[0]}, ${site.addressLines[1]}` },
    { label: "Hours", value: site.hours },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about your next address"
        intro="Send an enquiry, call us, or visit the office. An advisor will take it from there."
      />

      <EnquirySection sourcePage="/contact" />

      <section className="py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Visit us" title="Our office on Lavelle Road" />
            <Reveal delay={0.1}>
              <dl className="mt-10 divide-y divide-border border-y border-border">
                {details.map((d) => (
                  <div key={d.label} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 py-5">
                    <dt className="eyebrow pt-1 text-[0.65rem] text-gold-deep">{d.label}</dt>
                    <dd className="text-sm leading-relaxed">
                      {d.href ? (
                        <a href={d.href} className="break-words hover:text-gold-deep">
                          {d.value}
                        </a>
                      ) : (
                        d.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10">
                <WhatsAppButton variant="ink" />
              </div>
              <div className="mt-10">
                <p className="eyebrow mb-4 text-[0.65rem] text-muted-foreground">Follow us</p>
                <SocialLinks tone="light" />
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="min-h-[26rem] bg-sand shadow-elegant">
            <iframe
              title={`Map showing the ${site.name} office`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              loading="lazy"
              sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full min-h-[26rem] border-0 grayscale-[35%]"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
