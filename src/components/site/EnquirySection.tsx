import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { site } from "@/lib/site";
import { EnquiryForm } from "./EnquiryForm";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type Props = {
  sourcePage: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  defaults?: ComponentProps<typeof EnquiryForm>["defaults"];
  form?: ReactNode;
};

export function EnquirySection({
  sourcePage,
  eyebrow = "Enquire",
  title = "Tell us what you are looking for",
  intro = "Share a few details and one of our advisors will take it from there. Prefer to talk? Call or message us directly.",
  defaults,
  form,
}: Props) {
  return (
    <section id="enquire" className="bg-sand py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
          <Reveal delay={0.15}>
            <ul className="mt-12 space-y-6 text-sm">
              <li className="flex gap-4">
                <Phone className="mt-0.5 size-5 shrink-0 text-gold-deep" strokeWidth={1.5} />
                <a href={site.phoneHref} className="hover:text-gold-deep">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-4">
                <Mail className="mt-0.5 size-5 shrink-0 text-gold-deep" strokeWidth={1.5} />
                <a href={`mailto:${site.email}`} className="break-all hover:text-gold-deep">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-4">
                <MapPin className="mt-0.5 size-5 shrink-0 text-gold-deep" strokeWidth={1.5} />
                <span>
                  {site.addressLines[0]}, {site.addressLines[1]}
                </span>
              </li>
              <li className="flex gap-4">
                <Clock className="mt-0.5 size-5 shrink-0 text-gold-deep" strokeWidth={1.5} />
                <span>{site.hours}</span>
              </li>
            </ul>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          {form ?? <EnquiryForm sourcePage={sourcePage} {...(defaults ? { defaults } : {})} />}
        </Reveal>
      </div>
    </section>
  );
}
