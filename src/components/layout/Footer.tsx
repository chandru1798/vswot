import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, Linkedin, Instagram, Facebook, Youtube } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { footerServiceLinks, footerCompanyLinks } from "@/data/navigation";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-950 text-ink-200">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2.5" aria-label="VSWOT home">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-paper p-1.5 shadow-soft">
                <Image
                  src="/vs-mark.png"
                  alt=""
                  width={32}
                  height={32}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-display text-lg font-semibold text-paper">VSWOT</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-300">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={siteConfig.social.linkedin}
                aria-label="VSWOT on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-700 text-ink-300 hover:border-signal-500 hover:text-signal-400"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.instagram}
                aria-label="VSWOT on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-700 text-ink-300 hover:border-signal-500 hover:text-signal-400"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.facebook}
                aria-label="VSWOT on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-700 text-ink-300 hover:border-signal-500 hover:text-signal-400"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.youtube}
                aria-label="VSWOT on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-700 text-ink-300 hover:border-signal-500 hover:text-signal-400"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-paper">
              Services
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footerServiceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ink-300 hover:text-signal-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-paper">
              Company
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footerCompanyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ink-300 hover:text-signal-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* NAP block — Local SEO requirement */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-paper">
              Get in Touch
            </h2>
            <address className="mt-4 flex flex-col gap-3 text-sm not-italic text-ink-300">
              <span className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-signal-400" aria-hidden="true" />
                {siteConfig.nap.streetAddress}, {siteConfig.nap.addressLocality},{" "}
                {siteConfig.nap.addressRegion} {siteConfig.nap.postalCode}, India
              </span>
              <a href={`tel:${siteConfig.nap.phone}`} className="flex items-center gap-2.5 hover:text-signal-400">
                <Phone className="h-4 w-4 shrink-0 text-signal-400" aria-hidden="true" />
                {siteConfig.nap.phoneDisplay}
              </a>
              <a href={`mailto:${siteConfig.nap.email}`} className="flex items-center gap-2.5 hover:text-signal-400">
                <Mail className="h-4 w-4 shrink-0 text-signal-400" aria-hidden="true" />
                {siteConfig.nap.email}
              </a>
              <span className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-signal-400" aria-hidden="true" />
                {siteConfig.nap.hours}
              </span>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-ink-800 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-400">
            © {year} {siteConfig.nap.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-400">
            <Link href="/contact" className="hover:text-signal-400">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-signal-400">
              Terms of Service
            </Link>
            <Link href="/sitemap.xml" className="hover:text-signal-400">
              Sitemap
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
