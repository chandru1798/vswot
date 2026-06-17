import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { industries } from "@/data/industries";
import { getIcon } from "@/lib/icons";

export function Industries() {
  return (
    <section className="bg-paper dark:bg-ink-950 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Playbooks built around how your buyers actually search"
          description="Generic digital marketing advice ignores how differently a hospital, a school and a manufacturer get found online. Ours doesn't."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {industries.map((industry) => {
            const Icon = getIcon(industry.icon);
            return (
              <div
                key={industry.slug}
                className="flex flex-col rounded-2xl border border-ink-100 dark:border-ink-700 p-6 transition-colors hover:border-signal-400"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-ink-900 dark:text-paper">
                  {industry.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-400 dark:text-ink-300">
                  {industry.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
