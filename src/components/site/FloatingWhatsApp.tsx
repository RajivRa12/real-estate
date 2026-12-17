import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink("Hello Aurelle Estates, I would like to know more about your properties.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-gold text-ink shadow-elegant transition-transform duration-300 hover:scale-108 sm:right-8 sm:bottom-8"
    >
      <MessageCircle className="size-6" strokeWidth={1.5} aria-hidden="true" />
    </a>
  );
}
