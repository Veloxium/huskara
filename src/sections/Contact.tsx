import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Container, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { company } from "@/lib/content";

const info = [
  { icon: MapPin, label: "Address", value: company.address },
  { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
  { icon: Phone, label: "WhatsApp / Phone", value: company.phone, href: `https://wa.me/${company.whatsapp}` },
  { icon: Clock, label: "Office Hours", value: "Mon - Fri, 08:00 AM - 05:00 PM (GMT+7)" },
];

export function Contact() {
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setSending(true);

    try {
      // TODO: connect to your backend / email service (Formspree, Resend, EmailJS, etc.)
      // await fetch("/api/inquiry", { method: "POST", body: JSON.stringify(data) });
      console.log("Inquiry payload:", data);
      await new Promise((r) => setTimeout(r, 700));
      toast.success("Thank you! Your inquiry has been sent.", {
        description: "Our team will get back to you shortly.",
      });
      form.reset();
    } catch {
      toast.error("Something went wrong. Please try again or email us directly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="bg-secondary/60 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Contact Us"
            title="Request a Quote or Supply Inquiry"
            description="Tell us your requirements and we'll respond with availability and pricing."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <Card className="rounded-3xl border-0 p-6 shadow-lg sm:p-8">
              <form onSubmit={onSubmit} className="grid gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" name="name" required placeholder="Your name" autoComplete="name" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" name="company" placeholder="Company name" autoComplete="organization" />
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" required placeholder="you@company.com" autoComplete="email" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="phone">WhatsApp / Phone</Label>
                    <Input id="phone" name="phone" type="tel" placeholder="+62 ..." autoComplete="tel" />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Quantity needed, destination, delivery timeline..."
                  />
                </div>
                <Button type="submit" size="lg" disabled={sending} className="rounded-full font-bold sm:w-fit sm:px-8">
                  {sending ? "Sending..." : "Send Inquiry"}
                  <Send className="size-4" />
                </Button>
              </form>
            </Card>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="grid gap-4">
              {info.map(({ icon: Icon, label, value, href }) => (
                <Card key={label} className="flex-row items-start gap-4 rounded-2xl border-0 p-5 shadow-sm">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
                    {href ? (
                      <a href={href} className="break-words font-semibold text-leaf-deep hover:text-primary">
                        {value}
                      </a>
                    ) : (
                      <p className="font-semibold text-leaf-deep">{value}</p>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
