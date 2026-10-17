import { useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Container, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Recaptcha, type RecaptchaHandle } from "@/components/Recaptcha";
import { emailConfigured, recaptchaSiteKey, sendInquiry } from "@/lib/email";
import { company } from "@/lib/content";

const info = [
  { icon: MapPin, label: "Address", value: company.address },
  { icon: Mail, label: "Email", value: company.email, href: `mailto:${company.email}` },
  { icon: Phone, label: "WhatsApp / Phone", value: company.phone, href: `https://wa.me/${company.whatsapp}` },
  { icon: Clock, label: "Office Hours", value: "Mon - Fri, 08:00 AM - 05:00 PM (GMT+7)" },
];

export function Contact() {
  const [sending, setSending] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const captcha = useRef<RecaptchaHandle>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    // Honeypot: real users never see or fill this field. Pretend success for bots.
    if (String(fd.get("website") ?? "").trim() !== "") {
      form.reset();
      return;
    }

    if (!emailConfigured) {
      console.error("Missing VITE_EMAILJS_* / VITE_RECAPTCHA_SITE_KEY in .env");
      toast.error("The form isn't configured yet. Please email us directly.");
      return;
    }

    if (!captchaToken) {
      toast.error("Please complete the CAPTCHA first.");
      return;
    }

    setSending(true);
    try {
      await sendInquiry(
        {
          name: String(fd.get("name") ?? ""),
          company: String(fd.get("company") ?? ""),
          email: String(fd.get("email") ?? ""),
          phone: String(fd.get("phone") ?? ""),
          message: String(fd.get("message") ?? ""),
        },
        captchaToken,
      );
      toast.success("Thank you! Your inquiry has been sent.", {
        description: "Our team will get back to you shortly.",
      });
      form.reset();
    } catch (err) {
      console.error(err);
      toast.error("Could not send your inquiry. Please try again or email us directly.");
    } finally {
      // A reCAPTCHA token is single-use: always reset after an attempt.
      captcha.current?.reset();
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

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal className="min-w-0">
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

                {/* Honeypot field (hidden from people and screen readers) */}
                <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>

                {recaptchaSiteKey ? (
                  <Recaptcha ref={captcha} siteKey={recaptchaSiteKey} onChange={setCaptchaToken} />
                ) : (
                  <p className="rounded-lg bg-accent/30 px-3 py-2 text-xs text-accent-foreground">
                    CAPTCHA is not configured. Add VITE_RECAPTCHA_SITE_KEY to your .env file.
                  </p>
                )}

                <Button
                  type="submit"
                  size="lg"
                  disabled={sending || !captchaToken}
                  className="rounded-full font-bold sm:w-fit sm:px-8"
                >
                  {sending ? "Sending..." : "Send Inquiry"}
                  <Send className="size-4" />
                </Button>
              </form>
            </Card>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <div className="grid gap-4">
              {info.map(({ icon: Icon, label, value, href }) => (
                <Card key={label} className="flex-row items-start gap-4 rounded-2xl border-0 p-5 shadow-sm">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
                    {href ? (
                      <a href={href} className="wrap-break-word font-semibold text-leaf-deep hover:text-primary">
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
