import villa from "@/assets/villa.jpg";
import apartment from "@/assets/apartment.jpg";
import penthouse from "@/assets/penthouse.jpg";
import commercial from "@/assets/commercial.jpg";
import house from "@/assets/house.jpg";
import plot from "@/assets/plot.jpg";

export const categories = [
  {
    slug: "luxury-villas",
    name: "Luxury Villas",
    blurb: "Private estates and gated-community villas with gardens and pools.",
  },
  {
    slug: "residential-apartments",
    name: "Residential Apartments",
    blurb: "Penthouses and family apartments in the city's best addresses.",
  },
  {
    slug: "commercial-properties",
    name: "Commercial Properties",
    blurb: "Grade A offices, retail and boutique commercial buildings.",
  },
  {
    slug: "independent-houses",
    name: "Independent Houses",
    blurb: "Standalone homes on quiet, established residential streets.",
  },
  {
    slug: "residential-plots",
    name: "Residential Plots",
    blurb: "Approved plots in planned layouts with clear titles.",
  },
  {
    slug: "investment-properties",
    name: "Investment Properties",
    blurb: "Assets chosen for rental yield and long-term appreciation.",
  },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export type Property = {
  slug: string;
  title: string;
  location: string;
  type: string;
  categories: CategorySlug[];
  price: string;
  bedrooms?: number;
  bathrooms?: number;
  areaSqFt: number;
  areaLabel: string;
  image: string;
  summary: string;
  description: string;
  features: string[];
};

export const properties: Property[] = [
  {
    slug: "the-banyan-residence",
    title: "The Banyan Residence",
    location: "Whitefield, Bengaluru",
    type: "Luxury Villa",
    categories: ["luxury-villas"],
    price: "₹12.5 Cr",
    bedrooms: 5,
    bathrooms: 6,
    areaSqFt: 6800,
    areaLabel: "Built-up area",
    image: villa,
    summary: "A five-bedroom garden villa with a lap pool in a gated community.",
    description:
      "Set on a corner plot inside a low-density gated community, The Banyan Residence opens every living space to its garden. Stone, timber screens and deep verandahs keep the interiors cool, while a 20-metre lap pool runs the length of the lawn.",
    features: [
      "20 m lap pool and landscaped garden",
      "Double-height living room",
      "Home theatre and private study",
      "Staff quarters with separate entry",
      "Parking for four cars",
      "Clubhouse and 24-hour security",
    ],
  },
  {
    slug: "skyline-penthouse-lavelle",
    title: "Skyline Penthouse",
    location: "Lavelle Road, Bengaluru",
    type: "Penthouse Apartment",
    categories: ["residential-apartments"],
    price: "₹18.9 Cr",
    bedrooms: 4,
    bathrooms: 5,
    areaSqFt: 5400,
    areaLabel: "Carpet area",
    image: penthouse,
    summary: "A full-floor penthouse with a private terrace over the city centre.",
    description:
      "Occupying the entire top floor, this penthouse pairs a 1,200 sq ft terrace with uninterrupted views across Cubbon Park. Interiors are finished in oak, honed stone and brass, with a private lift lobby and a chef's kitchen.",
    features: [
      "Private lift lobby",
      "1,200 sq ft sky terrace",
      "Chef's kitchen with island",
      "Smart home lighting and climate",
      "Three reserved parking bays",
      "Concierge and residents' lounge",
    ],
  },
  {
    slug: "orchid-heights-indiranagar",
    title: "Orchid Heights",
    location: "Indiranagar, Bengaluru",
    type: "3 BHK Apartment",
    categories: ["residential-apartments", "investment-properties"],
    price: "₹4.2 Cr",
    bedrooms: 3,
    bathrooms: 3,
    areaSqFt: 2150,
    areaLabel: "Carpet area",
    image: apartment,
    summary: "A bright three-bedroom home a short walk from 100 Feet Road.",
    description:
      "Orchid Heights is a boutique tower of 42 residences with planted balconies on every floor. This east-facing apartment has cross-ventilated bedrooms, a wide living and dining room, and strong rental demand from the neighbourhood.",
    features: [
      "East-facing with two balconies",
      "Rooftop pool and gym",
      "Two covered parking bays",
      "Walk to metro and 100 Feet Road",
      "Power backup for all points",
      "Ready to move in",
    ],
  },
  {
    slug: "meridian-business-court",
    title: "Meridian Business Court",
    location: "Outer Ring Road, Bellandur",
    type: "Commercial Building",
    categories: ["commercial-properties", "investment-properties"],
    price: "₹32 Cr",
    areaSqFt: 24000,
    areaLabel: "Leasable area",
    image: commercial,
    summary: "A six-floor boutique office building on the technology corridor.",
    description:
      "Meridian Business Court offers six efficient floor plates behind a bronze-finned glass facade, with a double-height lobby and two basement levels of parking. The building is suited to a single corporate occupier or floor-by-floor leasing.",
    features: [
      "Six floors of 4,000 sq ft each",
      "Double-height reception lobby",
      "Two basement parking levels",
      "Centralised air conditioning",
      "Full power backup",
      "Frontage on the Outer Ring Road",
    ],
  },
  {
    slug: "jacaranda-house",
    title: "Jacaranda House",
    location: "Jayanagar, Bengaluru",
    type: "Independent House",
    categories: ["independent-houses"],
    price: "₹7.8 Cr",
    bedrooms: 4,
    bathrooms: 4,
    areaSqFt: 3600,
    areaLabel: "Built-up area",
    image: house,
    summary: "A four-bedroom family home on a tree-lined street in Jayanagar.",
    description:
      "Jacaranda House sits on a 40 by 60 plot in one of the city's most established neighbourhoods. A brick and plaster facade, teak joinery and a central skylit stairwell give the house warmth and plenty of daylight.",
    features: [
      "40 × 60 ft plot",
      "Skylit central stairwell",
      "Teak doors and windows",
      "Front garden and terrace",
      "Covered parking for two cars",
      "Close to schools and parks",
    ],
  },
  {
    slug: "nandi-vista-plots",
    title: "Nandi Vista Plots",
    location: "Devanahalli, North Bengaluru",
    type: "Residential Plot",
    categories: ["residential-plots", "investment-properties"],
    price: "₹1.35 Cr",
    areaSqFt: 2400,
    areaLabel: "Plot area",
    image: plot,
    summary: "Approved 2,400 sq ft plots in a gated layout near the airport.",
    description:
      "Nandi Vista is a planned gated layout with tree-lined roads, underground utilities and a clubhouse, twenty minutes from the international airport. Plots come with clear titles and approvals in place, ready for registration.",
    features: [
      "Approved gated layout",
      "Clear title, ready to register",
      "Underground power and water lines",
      "Clubhouse with pool",
      "20 minutes to the airport",
      "Views towards Nandi Hills",
    ],
  },
];

export function getProperty(slug: string) {
  return properties.find((p) => p.slug === slug);
}

export function categoryName(slug: string | undefined) {
  return categories.find((c) => c.slug === slug)?.name;
}
