import { ArrowRight, Leaf, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/Section";
import { hero } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-linear-to-b from-white via-white to-secondary pt-28 pb-16 sm:pt-40 sm:pb-28"
    >
      {/* Decorative background glows */}
      <div className="pointer-events-none absolute -right-32 -top-20 size-64 rounded-full bg-accent/40 blur-3xl sm:-right-24 sm:-top-24 sm:size-96" />
      <div className="pointer-events-none absolute -left-32 bottom-0 size-64 rounded-full bg-primary/15 blur-3xl sm:size-96" />

      <Container className="relative grid min-w-0 grid-cols-1 items-center gap-12 sm:gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Hero content */}
        <div className="min-w-0">
          <Badge className="mb-5 h-8 md:h-auto inline-flex max-w-full items-center gap-2 whitespace-normal wrap-break-word rounded-full bg-accent px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-accent-foreground hover:bg-accent sm:mb-6 sm:px-4 sm:text-xs">
            <Sparkles className="size-3.5 shrink-0" />
            <span className="min-w-0">{hero.tagline}</span>
          </Badge>

          <h1 className="max-w-full wrap-break-word text-[2.15rem] font-extrabold leading-[1.12] tracking-tight text-leaf-deep sm:text-5xl lg:text-[3.4rem]">
            Trusted Leading{" "}
            <span className="relative z-0">
              <span className="relative">
                Supplier of Rice Husk
                <span className="absolute inset-x-0 -bottom-1 -z-10 h-2.5 -rotate-1 rounded-full bg-accent/70" />
              </span>
            </span>{" "}
            &amp; Agricultural Biomass
          </h1>

          <p className="mt-5 max-w-xl wrap-break-word text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
            {hero.subline}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center sm:mt-9 sm:gap-4">
            <a
              href="#contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "inline-flex w-full items-center justify-center gap-2 rounded-full px-5 font-bold min-[420px]:w-auto sm:px-7",
              )}
            >
              Request a Quote
              <ArrowRight className="size-4 shrink-0" />
            </a>

            <a
              href="#product"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "inline-flex w-full items-center justify-center rounded-full border-primary/30 px-5 font-bold text-primary min-[420px]:w-auto sm:px-7",
              )}
            >
              View Product
            </a>
          </div>

          <p className="mt-7 flex min-w-0 items-start gap-2 text-sm font-semibold italic leading-relaxed text-primary sm:mt-8">
            <Leaf className="mt-0.5 size-4 shrink-0 text-accent-foreground" />
            <span className="min-w-0 wrap-break-word">
              {hero.taglineId}
            </span>
          </p>
        </div>

        {/* Hero image */}
        <div className="relative mx-auto mt-2 w-full min-w-0 max-w-md lg:mt-0 lg:max-w-none">
          <div className="pointer-events-none absolute -inset-2 rotate-3 rounded-3xl bg-accent/60 sm:-inset-3 sm:rounded-4xl" />

          <img
            src={hero.image}
            alt="Processed rice husk"
            width={800}
            height={1000}
            fetchPriority="high"
            decoding="async"
            className="relative aspect-4/5 w-full rounded-3xl object-cover shadow-2xl sm:rounded-4xl"
          />

          <div className="absolute -bottom-4 left-2 max-w-[calc(100%-1rem)] rounded-xl bg-white px-4 py-3 shadow-xl sm:-bottom-6 sm:-left-8 sm:max-w-none sm:rounded-2xl sm:px-5 sm:py-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground sm:text-xs">
              Sourced from
            </p>
            <p className="wrap-break-word text-base font-extrabold text-primary sm:text-lg">
              Sumbawa, Indonesia
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
