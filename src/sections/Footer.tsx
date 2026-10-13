import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { Separator } from "@/components/ui/separator";
import { Logo } from "@/components/Logo";
import { Container } from "@/components/Section";
import { company, nav } from "@/lib/content";

const socials = [
  { icon: FaLinkedinIn, label: "LinkedIn", href: company.linkedin },
  { icon: FaInstagram, label: "Instagram", href: company.instagram },
  { icon: FaWhatsapp, label: "WhatsApp", href: `https://wa.me/${company.whatsapp}` },
];

export function Footer() {
  return (
    <footer className="bg-leaf-deep text-white/80">
      <div className="h-1.5 bg-gradient-to-r from-primary via-accent to-primary" />
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1.4fr]">
          {/* Brand */}
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              {company.footerDescription}
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-accent">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors hover:text-accent">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-accent">
              Contact
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                {company.address}
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent" />
                <a href={`mailto:${company.email}`} className="hover:text-accent">
                  {company.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent" />
                <a href={`https://wa.me/${company.whatsapp}`} className="hover:text-accent">
                  {company.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-accent" />
                <div className="space-y-1">
                  {company.hours.map((h) => (
                    <p key={h.days}>
                      <span className="font-semibold text-white">{h.days}:</span>{" "}
                      {h.time}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-white/15" />

        <div className="flex flex-col items-center justify-between gap-3 text-xs sm:flex-row">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p>NIB: {company.nib}</p>
        </div>
      </Container>
    </footer>
  );
}
