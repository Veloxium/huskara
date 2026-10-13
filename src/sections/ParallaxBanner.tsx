import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Container } from "@/components/Section";
import { banner, company } from "@/lib/content";

export function ParallaxBanner() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Layers move at different speeds to create depth
  const bgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-18%", "18%"]);
  const orbY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [80, -120]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 90]);
  const textY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden py-28 sm:py-40">
      {/* Layer 1: background image, slowest */}
      <motion.div
        aria-hidden
        style={{ y: bgY, backgroundImage: `url("${banner.image}")` }}
        className="absolute inset-x-0 -top-[20%] -z-20 h-[140%] bg-cover bg-center"
      />
      {/* Overlay */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-leaf-deep/80" />

      {/* Layer 2: floating decorative shapes, faster */}
      <motion.div
        aria-hidden
        style={{ y: orbY }}
        className="absolute -left-20 top-10 -z-10 size-72 rounded-full bg-accent/25 blur-2xl"
      />
      <motion.div
        aria-hidden
        style={{ y: orb2Y }}
        className="absolute -right-16 bottom-0 -z-10 size-80 rounded-full bg-primary/50 blur-2xl"
      />

      {/* Layer 3: content */}
      <Container>
        <motion.div style={{ y: textY }} className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            Your Reliable Partner for{" "}
            <span className="text-accent">Sustainable Agricultural Biomass</span>
          </h2>
          <p className="mt-6 text-lg text-white/85">{banner.description}</p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-full bg-accent px-8 font-bold text-accent-foreground hover:bg-accent/90",
              )}
            >
              Contact Us <ArrowRight className="size-4" />
            </a>
            <a
              href={`https://wa.me/${company.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "rounded-full border-white/40 bg-transparent px-8 font-bold text-white hover:bg-white/10 hover:text-white",
              )}
            >
              <FaWhatsapp className="size-4" /> WhatsApp
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
