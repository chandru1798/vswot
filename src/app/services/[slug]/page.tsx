import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { LeadForm } from "@/components/shared/LeadForm";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { buildMetadata } from "@/lib/metadata";
import { services, getServiceBySlug } from "@/data/services";
import { getIcon } from "@/lib/icons";
import { serviceSchema, faqSchema, jsonLd } from "@/lib/schema";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = getIcon(service.icon);
  const related = services.filter((s) => service.relatedSlugs.includes(s.slug));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(serviceSchema(service)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(faqSchema(service.faqs)) }}
      />

      {/* Hero */}
      <section className="bg-paper dark:bg-ink-950 bg-grid-light dark:bg-grid-dark [background-size:32px_32px] pt-10 pb-16 sm:pt-12 sm:pb-20">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Services", href: "/services" },
              { name: service.shortName, href: `/services/${service.slug}` },
            ]}
          />
          <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-8">
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-signal-50 dark:bg-signal-900/30 text-signal-600 dark:text-signal-400">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="eyebrow mt-5 block">{service.heroEyebrow}</span>
              <h1 className="mt-3 text-4xl font-semibold leading-[1.1] text-ink-900 dark:text-paper text-balance sm:text-5xl">
                {service.heroHeadline}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-400 dark:text-ink-200 sm:text-lg">
                {service.heroSubcopy}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href="/contact" size="lg" showArrow>
                  Get a Free {service.shortName} Audit
                </Button>
                <Button href="#process" size="lg" variant="outline">
                  See Our Process
                </Button>
              </div>
            </div>

            <div className="rounded-3xl border border-ink-100 dark:border-ink-700 bg-white/70 dark:bg-ink-900/60 p-6 shadow-soft sm:p-8">
              <p className="eyebrow">By The Numbers</p>
              <div className="mt-5 grid gap-5">
                {service.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-baseline justify-between border-b border-ink-100 dark:border-ink-700 pb-4 last:border-0 last:pb-0"
                  >
                    <span className="text-sm text-ink-400 dark:text-ink-300">
                      {stat.label}
                    </span>
                    <span className="font-mono text-2xl font-semibold text-signal-600 dark:text-signal-400">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Overview */}
      <section className="bg-paper dark:bg-ink-950 pb-16 sm:pb-20">
        <Container className="max-w-3xl">
          {service.overview.map((paragraph, i) => (
            <p
              key={i}
              className="mb-5 text-base leading-relaxed text-ink-700 dark:text-ink-200 last:mb-0"
            >
              {paragraph}
            </p>
          ))}
        </Container>
      </section>

      {/* Benefits */}
      <section className="bg-paper-dim dark:bg-ink-900/40 py-20 sm:py-24">
        <Container>
          <span className="eyebrow">Why It Works</span>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight text-ink-900 dark:text-paper sm:text-4xl">
            What this service actually delivers
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {service.benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 p-6"
              >
                <CheckCircle2
                  className="h-6 w-6 text-signal-500"
                  aria-hidden="true"
                />
                <h3 className="mt-4 font-display text-lg font-semibold text-ink-900 dark:text-paper">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400 dark:text-ink-300">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-paper dark:bg-ink-950 py-20 sm:py-24" id="process">
        <Container>
          <span className="eyebrow">Our Process</span>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight text-ink-900 dark:text-paper sm:text-4xl">
            How we run {service.shortName}, step by step
          </h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
              <li
                key={step.step}
                className="rounded-2xl border border-ink-100 dark:border-ink-700 p-6"
              >
                <span className="font-mono text-2xl font-semibold text-signal-500/50">
                  {step.step}
                </span>
                <h3 className="mt-3 font-display text-base font-semibold text-ink-900 dark:text-paper">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400 dark:text-ink-300">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Deliverables */}
      <section className="bg-ink-950 py-20 sm:py-24">
        <Container>
          <span className="eyebrow">What You Get</span>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight text-paper sm:text-4xl">
            Deliverables included with this engagement
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-ink-700 bg-ink-900 p-4 text-sm text-ink-200"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-signal-400"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-paper-dim dark:bg-ink-900/40 py-20 sm:py-24">
        <Container className="max-w-3xl">
          <span className="eyebrow">FAQ</span>
          <h2 className="mt-3 text-3xl font-semibold leading-tight text-ink-900 dark:text-paper sm:text-4xl">
            Common questions about {service.shortName}
          </h2>
          <div className="mt-10">
            <FaqAccordion faqs={service.faqs} />
          </div>
        </Container>
      </section>

      {/* Related services — internal linking */}
      {related.length > 0 && (
        <section className="bg-paper dark:bg-ink-950 py-20 sm:py-24">
          <Container>
            <span className="eyebrow">Related Services</span>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight text-ink-900 dark:text-paper sm:text-4xl">
              Often paired with {service.shortName}
            </h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {related.map((r) => {
                const RIcon = getIcon(r.icon);
                return (
                  <a
                    key={r.slug}
                    href={`/services/${r.slug}`}
                    className="group flex flex-col rounded-2xl border border-ink-100 dark:border-ink-700 p-6 transition-all hover:-translate-y-1 hover:border-signal-400 hover:shadow-lift"
                  >
                    <RIcon className="h-7 w-7 text-signal-600 dark:text-signal-400" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-base font-semibold text-ink-900 dark:text-paper">
                      {r.shortName}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-400 dark:text-ink-300">
                      {r.heroSubcopy}
                    </p>
                  </a>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* CTA / Lead form */}
      <section className="bg-ink-950 py-20 sm:py-28" id="get-started">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <span className="eyebrow">Ready When You Are</span>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-paper sm:text-4xl">
              Get a free {service.shortName} audit, no strings attached
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-200">
              We&apos;ll review your current setup and send back specific,
              prioritized recommendations within one business day.
            </p>
          </div>
          <div className="rounded-3xl border border-ink-700 bg-paper dark:bg-ink-900 p-6 shadow-lift sm:p-8">
            <LeadForm compact />
          </div>
        </Container>
      </section>
    </>
  );
}
