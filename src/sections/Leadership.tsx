import { Quote } from "lucide-react";
import { Container } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { leadership } from "@/lib/content";

export function Leadership() {
  return (
    <section id="leadership" className="bg-white py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-secondary p-6 sm:p-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14 lg:p-14">
            <div className="relative mx-auto w-full max-w-xs md:max-w-none">
              <div className="absolute -left-3 -top-3 size-full rounded-3xl bg-accent" />
              <img
                src={leadership.photo}
                alt={leadership.name}
                className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-lg"
              />
            </div>

            <div>
              <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-primary">
                <span className="h-0.5 w-8 rounded-full bg-accent" />
                {leadership.eyebrow}
              </p>
              <Quote className="mb-3 size-10 text-accent-foreground/50" />
              <h2 className="text-2xl font-bold leading-snug text-leaf-deep sm:text-3xl">
                {leadership.title}
              </h2>
              <div className="mt-8 border-l-4 border-accent pl-5">
                <p className="text-xl font-extrabold text-primary">{leadership.name}</p>
                <p className="mt-1 text-sm font-semibold text-muted-foreground">
                  {leadership.role}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
