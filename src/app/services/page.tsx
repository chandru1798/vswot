import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { LeadForm } from "@/components/shared/LeadForm";
import { buildMetadata } from "@/lib/metadata";
import { services } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { getIcon } from "@/lib/icons";

export const metadata: Metadata = buildMetadata({
  title: "Digital Marketing Services | SEO, Ads, GEO & Web Development",
  description:
    "Explore VSWOT's full digital marketing service line: SEO, Local SEO, GEO/AEO optimization, Technical SEO, SEO Audits, Google Ads, Social Media Marketing and Website Development.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="bg-paper dark:bg-ink-950 bg-grid-light dark:bg-grid-dark [background-size:32px_32px] pt-10 pb-16 sm:pt-12 sm:pb-20">
        <Container>
          <Breadcrumbs items={[{ name: "Services", href: "/services" }]} />
          <span className="eyebrow mt-6 block">Our Services</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] text-ink-900 dark:text-paper text-balance sm:text-5xl">
            Eight specialized services, run as one accountable growth engine
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-400 dark:text-ink-200 sm:text-lg">
            Every service below is delivered by dedicated specialists who
            coordinate through a single strategist, so your SEO, ads and
            content never work against each other.
          </p>
        </Container>
      </section>

      <section className="bg-paper dark:bg-ink-950 pb-20 sm:pb-28">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2">
            {services.map((service) => {
              const Icon = getIcon(service.icon);
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex flex-col rounded-2xl border border-ink-100 dark:border-ink-700 bg-white/60 dark:bg-ink-900/40 p-7 transition-all hover:-translate-y-1 hover:border-signal-400 hover:shadow-lift"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-signal-50 dark:bg-signal-900/30 text-signal-600 dark:text-signal-400 transition-colors group-hover:bg-signal-500 group-hover:text-ink-950">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-display text-xl font-semibold text-ink-900 dark:text-paper">
                    {service.name}
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-400 dark:text-ink-300">
                    {service.heroSubcopy}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-4 border-t border-ink-100 dark:border-ink-700 pt-5">
                    {service.stats.slice(0, 2).map((stat) => (
                      <div key={stat.label}>
                        <p className="font-mono text-base font-semibold text-signal-600 dark:text-signal-400">
                          {stat.value}
                        </p>
                        <p className="text-[11px] leading-tight text-ink-400 dark:text-ink-300">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-signal-600 dark:text-signal-400">
                    Explore {service.shortName}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-ink-950 py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <span className="eyebrow">Not Sure Where To Start?</span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-paper sm:text-4xl">
              Get a free audit and we&apos;ll recommend the right channel mix
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-200">
              Most businesses don&apos;t need all eight services at once. Tell
              us your goals and we&apos;ll prioritize the two or three
              channels that will move the needle fastest.
            </p>
            <div className="mt-7">
              <Button href={`tel:${siteConfig.nap.phone}`} variant="secondary" size="lg">
                Call Us Directly
              </Button>
            </div>
          </div>
          <div className="rounded-3xl border border-ink-700 bg-paper dark:bg-ink-900 p-6 shadow-lift sm:p-8">
            <LeadForm compact />
          </div>
        </Container>
      </section>
    </>
  );
}
