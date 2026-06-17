import { Star, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";
import { reviewSchema, jsonLd } from "@/lib/schema";

export function Testimonials() {
  return (
    <section className="bg-paper dark:bg-ink-950 py-20 sm:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(reviewSchema(testimonials)) }}
      />
      <Container>
        <SectionHeading
          eyebrow="Client Results"
          title="What clients say after the numbers come in"
          description="Every testimonial below ties back to a measurable result, not just a feel-good quote."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-ink-100 dark:border-ink-700 bg-white/60 dark:bg-ink-900/40 p-6"
            >
              <Quote
                className="h-7 w-7 text-signal-300 dark:text-signal-700"
                aria-hidden="true"
              />
              <div className="mt-3 flex" aria-hidden="true">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-700 dark:text-ink-200">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 border-t border-ink-100 dark:border-ink-700 pt-4">
                <p className="font-display text-sm font-semibold text-ink-900 dark:text-paper">
                  {t.name}
                </p>
                <p className="text-xs text-ink-400 dark:text-ink-300">
                  {t.role}, {t.company}
                </p>
                <p className="mt-2 font-mono text-xs font-medium text-signal-600 dark:text-signal-400">
                  {t.result}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
