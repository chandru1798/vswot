import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";
import { getIcon } from "@/lib/icons";

export function ServicesOverview() {
  return (
    <section className="bg-paper dark:bg-ink-950 py-20 sm:py-28" id="services">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="One growth team, every channel that drives revenue"
          description="No fragmented vendors. Our specialists work as a single coordinated team across the channels that actually move rankings, traffic and leads."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = getIcon(service.icon);
            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative flex flex-col rounded-2xl border border-ink-100 dark:border-ink-700 bg-white/60 dark:bg-ink-900/40 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-signal-400 hover:shadow-lift"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-signal-50 dark:bg-signal-900/30 text-signal-600 dark:text-signal-400 transition-colors group-hover:bg-signal-500 group-hover:text-ink-950">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-display font-semibold text-ink-900 dark:text-paper">
                  {service.shortName}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-400 dark:text-ink-300">
                  {service.heroSubcopy}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-signal-600 dark:text-signal-400">
                  Learn more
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
  );
}
