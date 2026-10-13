import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import { Expand } from "lucide-react";
import { Container, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { gallery } from "@/lib/content";

export function Gallery() {
  const [index, setIndex] = useState(-1);

  return (
    <section id="gallery" className="bg-white py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={gallery.eyebrow}
            title={gallery.title}
            description={gallery.description}
          />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-14 grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:gap-4 md:grid-cols-4">
            {gallery.items.map((item, i) => (
              <button
                key={item.alt}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Open image: ${item.alt}`}
                className={cn(
                  "group relative overflow-hidden rounded-2xl focus-visible:ring-4 focus-visible:ring-ring/50 focus-visible:outline-none",
                  item.className,
                )}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-leaf-deep/70 via-transparent to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="text-sm font-semibold text-white">{item.alt}</span>
                  <Expand className="size-5 text-accent" />
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        <Lightbox
          open={index >= 0}
          index={index}
          close={() => setIndex(-1)}
          slides={gallery.items.map(({ src, alt, width, height }) => ({
            src,
            alt,
            width,
            height,
          }))}
          plugins={[Zoom]}
        />
      </Container>
    </section>
  );
}
