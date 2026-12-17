import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import heroPoster from "@/assets/hero.jpg";
import heroVideo from "@/assets/hero-loop.mp4";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches && videoRef.current) {
      videoRef.current.pause();
      setPaused(true);
    }
  }, []);

  function toggleVideo() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  }

  return (
    <section className="relative isolate flex min-h-svh items-end overflow-hidden bg-ink text-ink-foreground">
      <div className="absolute inset-0 -z-20 scale-110">
        <img
          src={heroPoster}
          alt=""
          fetchPriority="high"
          width={1792}
          height={1008}
          className="absolute inset-0 size-full object-cover"
        />
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={heroPoster}
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/55 to-ink/35" />

      <div className="mx-auto w-full max-w-7xl px-5 pt-40 pb-28 sm:px-8 sm:pb-36">
        <p className="eyebrow animate-in fade-in slide-in-from-bottom-3 fill-mode-both text-gold duration-700">
          {site.tagline}
        </p>
        <div className="gold-rule mt-6" />
        <h1 className="mt-8 max-w-5xl text-[2.9rem] leading-[1.02] text-balance sm:text-7xl lg:text-[6.5rem]">
          <span className="block overflow-hidden pb-2">
            <span className="block animate-in slide-in-from-bottom-full fill-mode-both delay-150 duration-1000">
              Find Your Place.
            </span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span className="block animate-in slide-in-from-bottom-full fill-mode-both text-gold italic delay-300 duration-1000">
              Define Your Future.
            </span>
          </span>
        </h1>
        <p className="mt-8 max-w-xl animate-in fade-in slide-in-from-bottom-4 fill-mode-both text-base leading-relaxed text-ink-foreground/85 delay-500 duration-1000 sm:text-lg">
          Private advisory for Bengaluru’s finest villas, residences and commercial addresses. Every
          property verified, every negotiation handled with care.
        </p>
        <div className="mt-10 flex animate-in flex-col gap-3 fade-in slide-in-from-bottom-4 fill-mode-both delay-700 duration-1000 sm:flex-row">
          <Button asChild variant="gold" size="xl">
            <Link to="/properties">Explore Properties</Link>
          </Button>
          <Button asChild variant="outlineLight" size="xl">
            <Link to="/contact">Contact Our Experts</Link>
          </Button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex"
      >
        <span className="eyebrow text-[0.6rem] text-ink-foreground/70">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-ink-foreground/25">
          <span className="animate-scroll-cue absolute inset-x-0 top-0 h-5 bg-gold" />
        </span>
      </div>

      <button
        type="button"
        onClick={toggleVideo}
        aria-label={paused ? "Play background video" : "Pause background video"}
        className="absolute bottom-8 left-5 inline-flex size-11 items-center justify-center border border-ink-foreground/35 text-ink-foreground transition-colors hover:border-gold hover:text-gold sm:left-8"
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>
    </section>
  );
}
