import { createFileRoute } from "@tanstack/react-router";
import house from "@/assets/house.jpg";
import { EnquirySection } from "@/components/site/EnquirySection";
import { PageHero } from "@/components/site/PageHero";
import { SellerForm } from "@/components/site/SellerForm";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/sell")({
  head: () => ({
    meta: seo(
      "Sell Your Property",
      "Have a house, apartment, plot or commercial property to sell in Bengaluru? Send the details to Aurelle Estates and we will find the right buyer.",
    ),
  }),
  component: SellPage,
});

function SellPage() {
  return (
    <>
      <PageHero
        eyebrow="For owners"
        title="Sell your property through us"
        intro="Send us the details of your property and the price you expect. We take it from there and bring you the right buyer."
        image={house}
      />
      <EnquirySection
        sourcePage="/sell"
        eyebrow="Your property"
        title="Tell us about the property"
        intro="A few details are enough to start. Prefer to talk? Call or message us directly."
        form={<SellerForm sourcePage="/sell" />}
      />
    </>
  );
}
