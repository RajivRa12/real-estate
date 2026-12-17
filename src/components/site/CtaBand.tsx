import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Reveal } from "./Reveal";
import { WhatsAppButton } from "./WhatsAppButton";

type Props = {
  eyebrow?: string;
  title: string;
  text: string;
};

export function CtaBand({ eyebrow = "Start a conversation", title, text }: Props) {
  return (
    <section className="bg-ink py-24 text-ink-foreground sm:py-28">
      <Reveal className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="eyebrow text-gold">{eyebrow}</p>
        <h2 className="mt-6 text-4xl leading-[1.08] text-balance sm:text-6xl">{title}</h2>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-muted">{text}</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild variant="gold" size="xl">
            <Link to="/contact">Let’s Talk</Link>
          </Button>
          <WhatsAppButton variant="outlineLight" />
        </div>
      </Reveal>
    </section>
  );
}
