import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Container, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { product } from "@/lib/content";

export function Products() {
  return (
    <section id="product" className="bg-secondary/60 py-16 sm:py-28">
      {/* grid-cols-1 = minmax(0,1fr): stops wide content from stretching the column on mobile */}
      <Container className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <Reveal className="min-w-0">
          <SectionHeading
            align="left"
            eyebrow={product.eyebrow}
            title={product.title}
            description={product.description}
            className="max-w-none"
          />
          <img
            src={product.image}
            alt="Processed rice husk product"
            loading="lazy"
            className="mt-6 aspect-[16/10] w-full rounded-2xl object-cover shadow-lg sm:mt-8 sm:aspect-[5/4] sm:rounded-3xl"
          />
        </Reveal>

        <Reveal delay={0.1} className="min-w-0">
          <Card className="w-full gap-0 overflow-hidden rounded-2xl border-0 p-0 shadow-lg sm:rounded-3xl">
            <Table className="w-full table-fixed sm:table-auto">
              <TableHeader>
                <TableRow className="bg-primary hover:bg-primary">
                  <TableHead className="h-12 w-[45%] px-4 text-xs font-bold uppercase tracking-wider text-primary-foreground sm:h-14 sm:w-auto sm:px-6 sm:text-sm">
                    Specification
                  </TableHead>
                  <TableHead className="h-12 px-4 text-xs font-bold uppercase tracking-wider text-primary-foreground sm:h-14 sm:px-6 sm:text-sm">
                    Details
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {product.specs.map((row, i) => (
                  <TableRow key={row.spec} className={i % 2 ? "bg-secondary/40" : ""}>
                    <TableCell className="whitespace-normal break-words px-4 py-3 align-top text-sm font-semibold text-leaf-deep sm:px-6 sm:py-4 sm:text-base">
                      {row.spec}
                    </TableCell>
                    <TableCell className="whitespace-normal break-words px-4 py-3 align-top text-sm text-muted-foreground sm:px-6 sm:py-4 sm:text-base">
                      {row.value}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            * Specifications are indicative and may vary by batch. Contact us for
            a detailed spec sheet.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
