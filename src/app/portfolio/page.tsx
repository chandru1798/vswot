import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";
import { portfolioItems } from "@/data/portfolioItems";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio | Brands We've Helped Grow",
  description:
    "A look at the brands VSWOT has worked with across healthcare, manufacturing, education, real estate, local business and e-commerce.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <section className="bg-paper dark:bg-ink-950 bg-grid-light dark:bg-grid-dark [background-size:32px_32px] pt-10 pb-16 sm:pt-12 sm:pb-20">
        <Container>
          <Breadcrumbs items={[{ name: "Portfolio", href: "/portfolio" }]} />
          <span className="eyebrow mt-6 block">Portfolio</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] text-ink-900 dark:text-paper text-balance sm:text-5xl">
            Brands we&apos;ve helped grow, across every channel
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-400 dark:text-ink-200 sm:text-lg">
            A cross-section of the {portfolioItems.length} client engagements
            below shows the range of industries and services VSWOT runs day
            to day.
          </p>
        </Container>
      </section>

      <section className="bg-paper dark:bg-ink-950 pb-20 sm:pb-28">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {portfolioItems.map((item) => (
              <div
                key={item.slug}
                className="flex flex-col rounded-2xl border border-ink-100 dark:border-ink-700 bg-white/60 dark:bg-ink-900/40 p-6"
              >
                <span className="eyebrow">{item.industry}</span>
                <h2 className="mt-3 font-display text-lg font-semibold text-ink-900 dark:text-paper">
                  {item.name}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-400 dark:text-ink-300">
                  {item.summary}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.services.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-signal-50 dark:bg-signal-900/30 px-2.5 py-1 text-[11px] font-medium text-signal-700 dark:text-signal-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-5 border-t border-ink-100 dark:border-ink-700 pt-4">
                  <p className="font-mono text-xl font-semibold text-signal-600 dark:text-signal-400">
                    {item.metric.value}
                  </p>
                  <p className="text-[11px] leading-tight text-ink-400 dark:text-ink-300">
                    {item.metric.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink-950 py-20 sm:py-24">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight text-paper sm:text-4xl">
            Ready to be the next result on this page?
          </h2>
          <Button href="/contact" size="lg" showArrow>
            Get Your Free Audit
          </Button>
        </Container>
      </section>
    </>
  );
}
