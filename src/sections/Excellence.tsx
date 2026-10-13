import { Card, CardContent } from "@/components/ui/card";
import { Container, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { excellence } from "@/lib/content";

export function Excellence() {
  return (
    <section id="excellence" className="bg-secondary/60 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading eyebrow={excellence.eyebrow} title={excellence.title} />
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {excellence.items.map(({ icon: Icon, title, description }, i) => (
            <Reveal key={title} delay={i * 0.12}>
              <Card className="group h-full rounded-3xl border-0 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <CardContent className="p-8">
                  <div className="mb-6 flex size-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-7" strokeWidth={2} />
                  </div>
                  <h3 className="text-xl font-bold text-leaf-deep">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
