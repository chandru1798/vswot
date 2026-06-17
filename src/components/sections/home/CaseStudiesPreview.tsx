import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { caseStudies } from "@/data/caseStudies";

export function CaseStudiesPreview() {
  const featured = caseStudies.slice(0, 3);

  return (
    <section className="bg-paper-dim dark:bg-ink-900/40 py-20 sm:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Case Studies"
            title="Real engagements, real numbers"
            description="A sample of the results behind the average across our client base — not cherry-picked screenshots."
          />
          <Button href="/case-studies" variant="outline" showArrow>
            All Case Studies
          </Button>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featured.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies#${cs.slug}`}
              className="group flex flex-col rounded-2xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 p-7 transition-all hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="eyebrow">{cs.industry} · {cs.service}</span>
              <h3 className="mt-3 font-display text-xl font-semibold text-ink-900 dark:text-paper">
                {cs.client}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-400 dark:text-ink-300">
                {cs.summary}
              </p>
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-ink-100 dark:border-ink-700 pt-5">
                {cs.results.slice(0, 3).map((r) => (
                  <div key={r.label}>
                    <p className="font-mono text-base font-semibold text-signal-600 dark:text-signal-400">
                      {r.value}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-tight text-ink-400 dark:text-ink-300">
                      {r.label}
                    </p>
                  </div>
                ))}
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-signal-600 dark:text-signal-400">
                Read the full story
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
