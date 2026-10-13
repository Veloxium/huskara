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
      className="relative overflow-hidden bg-gradient-to-b from-white via-white to-secondary pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      {/* soft yellow sun + green glow */}
      <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-accent/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 size-96 rounded-full bg-primary/15 blur-3xl" />

      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div>
            <Badge className="mb-6 gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-accent-foreground hover:bg-accent">
              <Sparkles className="size-3.5" />
              {hero.tagline}
            </Badge>
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-leaf-deep sm:text-5xl lg:text-[3.4rem]">
            Pemasok Utama{" "}
            <span className="relative z-0 whitespace-nowrap text-primary">
              Sekam Padi
              <span className="absolute inset-x-0 -bottom-1 h-2.5 -rotate-1 rounded-full bg-accent/70 -z-10" />
            </span>{" "}
            & Biomassa Pertanian Terpercaya
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {hero.subline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className={cn(buttonVariants({ size: "lg" }), "rounded-full px-7 font-bold")}
            >
              Request a Quote <ArrowRight className="size-4" />
            </a>
            <a
              href="#product"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "rounded-full border-primary/30 px-7 font-bold text-primary",
              )}
            >
              View Product
            </a>
          </div>

          <p className="mt-8 flex items-center gap-2 text-sm font-semibold italic text-primary">
            <Leaf className="size-4 text-accent-foreground" />
            {hero.taglineId}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-3 rotate-3 rounded-[2rem] bg-accent/60" />
          <img
            src={hero.image}
            alt="Processed rice husk"
            width={800}
            height={1000}
            fetchPriority="high"
            decoding="async"
            className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-2xl"
          />
          <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white px-5 py-4 shadow-xl sm:-left-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Sourced from
            </p>
            <p className="text-lg font-extrabold text-primary">Sumbawa, Indonesia</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
