import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";
import { caseStudies } from "@/data/caseStudies";

export const metadata: Metadata = buildMetadata({
  title: "Case Studies | Real Client Results",
  description:
    "Detailed case studies covering SEO, Local SEO, Google Ads and GEO/AEO engagements across healthcare, manufacturing, education, real estate and local business clients.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <section className="bg-paper dark:bg-ink-950 bg-grid-light dark:bg-grid-dark [background-size:32px_32px] pt-10 pb-16 sm:pt-12 sm:pb-20">
        <Container>
          <Breadcrumbs items={[{ name: "Case Studies", href: "/case-studies" }]} />
          <span className="eyebrow mt-6 block">Case Studies</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] text-ink-900 dark:text-paper text-balance sm:text-5xl">
            The work, the challenges and the numbers behind it
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-400 dark:text-ink-200 sm:text-lg">
            Six engagements across the industries we specialize in, each
            broken down by challenge, solution and measurable outcome.
          </p>
        </Container>
      </section>

      <section className="bg-paper dark:bg-ink-950 pb-20 sm:pb-28">
        <Container className="space-y-6">
          {caseStudies.map((cs) => (
            <article
              key={cs.slug}
              id={cs.slug}
              className="scroll-mt-28 rounded-2xl border border-ink-100 dark:border-ink-700 bg-white/60 dark:bg-ink-900/40 p-7 sm:p-9"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow">{cs.industry}</span>
                <span className="h-1 w-1 rounded-full bg-ink-300 dark:bg-ink-600" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-400 dark:text-ink-300">
                  {cs.service}
                </span>
                <span className="h-1 w-1 rounded-full bg-ink-300 dark:bg-ink-600" aria-hidden="true" />
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-400 dark:text-ink-300">
                  {cs.duration}
                </span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-semibold text-ink-900 dark:text-paper sm:text-3xl">
                {cs.client}
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink-400 dark:text-ink-200">
                {cs.summary}
              </p>

              <div className="mt-7 grid gap-6 lg:grid-cols-2">
                <div>
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-300">
                    The Challenge
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700 dark:text-ink-200">
                    {cs.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-ink-500 dark:text-ink-300">
                    Our Solution
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700 dark:text-ink-200">
                    {cs.solution}
                  </p>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-4 rounded-xl border border-ink-100 dark:border-ink-700 bg-paper dark:bg-ink-950 p-5">
                {cs.results.map((r) => (
                  <div key={r.label} className="text-center sm:text-left">
                    <p className="font-mono text-xl font-semibold text-signal-600 dark:text-signal-400 sm:text-2xl">
                      {r.value}
                    </p>
                    <p className="mt-1 text-xs leading-tight text-ink-400 dark:text-ink-300">
                      {r.label}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section className="bg-ink-950 py-20 sm:py-24">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight text-paper sm:text-4xl">
            Want results like these for your business?
          </h2>
          <Button href="/contact" size="lg" showArrow>
            Start Your Free Audit
          </Button>
        </Container>
      </section>
    </>
  );
}
