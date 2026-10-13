import { Container, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { about } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="absolute -bottom-4 -right-4 size-full rounded-3xl border-2 border-accent" />
            <img
              src={about.image}
              alt="Rice husk processing"
              className="relative aspect-10/11 w-full rounded-3xl object-cover shadow-xl"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <SectionHeading
            align="left"
            eyebrow={about.eyebrow}
            title={about.title}
            className="max-w-none"
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {about.description}
          </p>

          <dl className="mt-9 grid grid-cols-3 gap-2 sm:gap-4 lg:gap-6">
            {about.highlights.map((h) => (
              <div key={h.value} className="rounded-2xl bg-secondary p-4">
                <dt className="text-lg font-extrabold text-primary sm:text-xl">
                  {h.value}
                </dt>
                <dd className="mt-1 text-xs font-medium leading-snug text-muted-foreground">
                  {h.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
