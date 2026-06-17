import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, ShieldCheck, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { LeadForm } from "@/components/shared/LeadForm";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us | Get a Free Marketing Consultation",
  description:
    "Get in touch with VSWOT Digital Marketing Services for a free consultation on SEO, Local SEO, GEO/AEO, Google Ads, social media or website development.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="bg-paper dark:bg-ink-950 bg-grid-light dark:bg-grid-dark [background-size:32px_32px] pt-10 pb-16 sm:pt-12 sm:pb-20">
        <Container>
          <Breadcrumbs items={[{ name: "Contact Us", href: "/contact" }]} />
          <span className="eyebrow mt-6 block">Contact Us</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] text-ink-900 dark:text-paper text-balance sm:text-5xl">
            Let&apos;s talk about what growth should look like for you
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-400 dark:text-ink-200 sm:text-lg">
            Fill out the form, call us directly, or message us on WhatsApp.
            Every enquiry reaches a senior strategist, not a call center.
          </p>
        </Container>
      </section>

      <section className="bg-paper dark:bg-ink-950 pb-20 sm:pb-28">
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* NAP + trust */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-ink-100 dark:border-ink-700 bg-white/60 dark:bg-ink-900/40 p-7">
              <h2 className="font-display text-lg font-semibold text-ink-900 dark:text-paper">
                Reach Us Directly
              </h2>
              <address className="mt-5 space-y-4 not-italic text-sm text-ink-700 dark:text-ink-200">
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-signal-500" aria-hidden="true" />
                  <span>
                    {siteConfig.nap.legalName}
                    <br />
                    {siteConfig.nap.streetAddress}
                    <br />
                    {siteConfig.nap.addressLocality}, {siteConfig.nap.addressRegion}{" "}
                    {siteConfig.nap.postalCode}, India
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-signal-500" aria-hidden="true" />
                  <a href={`tel:${siteConfig.nap.phone}`} className="hover:text-signal-600 dark:hover:text-signal-400">
                    {siteConfig.nap.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-signal-500" aria-hidden="true" />
                  <a href={`mailto:${siteConfig.nap.email}`} className="hover:text-signal-600 dark:hover:text-signal-400">
                    {siteConfig.nap.email}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-signal-500" aria-hidden="true" />
                  {siteConfig.nap.hours}
                </p>
              </address>

              <a
                href={`https://wa.me/${siteConfig.nap.whatsapp}?text=${encodeURIComponent(
                  "Hi VSWOT, I'd like to discuss a digital marketing project."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-signal-500 px-6 py-3 text-sm font-semibold text-ink-950 transition-colors hover:bg-signal-400"
              >
                Message Us on WhatsApp
              </a>
            </div>

            {/* Google Business Profile / map embed area */}
            <div className="overflow-hidden rounded-2xl border border-ink-100 dark:border-ink-700">
              <a
                href={siteConfig.nap.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-56 flex-col items-center justify-center gap-2 bg-paper-dim dark:bg-ink-900 px-6 text-center transition-colors hover:bg-ink-100 dark:hover:bg-ink-800"
              >
                <MapPin className="h-8 w-8 text-signal-500" aria-hidden="true" />
                <span className="font-display text-sm font-semibold text-ink-900 dark:text-paper">
                  View on Google Maps
                </span>
                <span className="text-xs text-ink-400 dark:text-ink-300">
                  {siteConfig.nap.streetAddress}, {siteConfig.nap.addressLocality}
                </span>
              </a>
            </div>

            <div className="rounded-2xl border border-ink-100 dark:border-ink-700 p-7">
              <div className="flex items-center gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <p className="mt-2 text-sm text-ink-700 dark:text-ink-200">
                <strong>{siteConfig.avgRating}/5</strong> average rating from{" "}
                {siteConfig.reviewCount} client reviews
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm text-ink-700 dark:text-ink-200">
                <ShieldCheck className="h-5 w-5 text-signal-500" aria-hidden="true" />
                No long-term lock-in contracts
              </p>
            </div>
          </div>

          {/* Lead form */}
          <div className="rounded-3xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 p-6 shadow-soft sm:p-9">
            <h2 className="font-display text-xl font-semibold text-ink-900 dark:text-paper">
              Request Your Free Consultation
            </h2>
            <p className="mt-2 text-sm text-ink-400 dark:text-ink-300">
              Tell us about your goals and we&apos;ll respond within one
              business day with specific next steps.
            </p>
            <div className="mt-6">
              <LeadForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
