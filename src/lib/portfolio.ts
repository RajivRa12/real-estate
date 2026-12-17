import villa from "@/assets/villa.jpg";
import apartment from "@/assets/apartment.jpg";
import penthouse from "@/assets/penthouse.jpg";
import commercial from "@/assets/commercial.jpg";
import house from "@/assets/house.jpg";
import plot from "@/assets/plot.jpg";

export type PortfolioItem = {
  title: string;
  location: string;
  status: "Sold" | "Leased" | "Acquired";
  year: number;
  value: string;
  outcome: string;
  image: string;
};

// Past transactions shown on the Portfolio page.
export const portfolio: PortfolioItem[] = [
  {
    title: "Garden villa, Prestige enclave",
    location: "Whitefield",
    status: "Sold",
    year: 2026,
    value: "₹11.2 Cr",
    outcome: "Sold off-market in 38 days to a returning family, 4% above the asking price.",
    image: villa,
  },
  {
    title: "Duplex penthouse",
    location: "Lavelle Road",
    status: "Acquired",
    year: 2026,
    value: "₹16.4 Cr",
    outcome: "Negotiated for a buyer before public launch, with the terrace fit-out included.",
    image: penthouse,
  },
  {
    title: "Boutique office building",
    location: "Bellandur",
    status: "Leased",
    year: 2025,
    value: "₹2.1 Cr a year",
    outcome: "Fully leased to a single technology occupier on a nine-year term.",
    image: commercial,
  },
  {
    title: "Three-bedroom apartment",
    location: "Indiranagar",
    status: "Sold",
    year: 2025,
    value: "₹3.9 Cr",
    outcome: "Three competing offers within the first fortnight of private viewings.",
    image: apartment,
  },
  {
    title: "Family home on a 40 × 60 plot",
    location: "Jayanagar",
    status: "Sold",
    year: 2024,
    value: "₹7.1 Cr",
    outcome: "Handled end to end for an owner living abroad, from valuation to registration.",
    image: house,
  },
  {
    title: "Twelve plots in a gated layout",
    location: "Devanahalli",
    status: "Acquired",
    year: 2024,
    value: "₹14.8 Cr",
    outcome: "Assembled for a private investor ahead of the airport corridor's price rise.",
    image: plot,
  },
];
