import { MessageCircle } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { whatsappLink } from "@/lib/site";

type Props = {
  message?: string;
  label?: string;
  variant?: ButtonProps["variant"];
  className?: string;
};

export function WhatsAppButton({
  message = "Hello Aurelle Estates, I would like to know more about your properties.",
  label = "Chat on WhatsApp",
  variant = "outlineDark",
  className,
}: Props) {
  return (
    <Button asChild variant={variant} size="xl" className={className}>
      <a href={whatsappLink(message)} target="_blank" rel="noreferrer">
        <MessageCircle />
        {label}
      </a>
    </Button>
  );
}
