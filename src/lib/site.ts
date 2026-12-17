// Brand and contact details shown across the site. Change them here only.
export const site = {
  name: "Aurelle Estates",
  tagline: "Luxury real estate advisory, Bengaluru",
  city: "Bengaluru",
  description:
    "Aurelle Estates is a Bengaluru real estate advisory for luxury villas, apartments, commercial property and land, with verified listings and end-to-end guidance.",
  phoneDisplay: "+91 80 4567 8900",
  phoneHref: "tel:+918045678900",
  whatsappNumber: "918045678900",
  email: "hello@aurelleestates.com",
  addressLines: ["No. 18, Lavelle Road", "Bengaluru, Karnataka 560001"],
  mapQuery: "Lavelle Road, Bengaluru, Karnataka 560001",
  hours: "Monday to Saturday, 10 am to 7 pm",
  social: {
    instagram: "https://www.instagram.com/aurelleestates",
    linkedin: "https://www.linkedin.com/company/aurelleestates",
    facebook: "https://www.facebook.com/aurelleestates",
    youtube: "https://www.youtube.com/@aurelleestates",
  },
} as const;

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/properties", label: "Properties" },
  { to: "/buy", label: "Buy" },
  { to: "/sell", label: "Sell" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
] as const;

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
