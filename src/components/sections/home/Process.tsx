import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    number: "01",
    title: "Audit & Discovery",
    description:
      "We map your current visibility, competitors and search demand across every relevant channel before recommending a single tactic.",
  },
  {
    number: "02",
    title: "Strategy & Roadmap",
    description:
      "A prioritized, channel-specific roadmap tied to realistic timelines and the metrics that matter for your business model.",
  },
  {
    number: "03",
    title: "Execution",
    description:
      "Dedicated specialists implement the roadmap — technical fixes, content, campaigns and creative — coordinated by your strategist.",
  },
  {
    number: "04",
    title: "Measurement & Reporting",
    description:
      "Monthly reporting and a live review call connect every action to rankings, traffic, leads or ROAS, not vanity metrics.",
  },
  {
    number: "05",
    title: "Scale & Optimize",
    description:
      "What's working gets more investment, what isn't gets cut quickly — the roadmap compounds rather than resets each quarter.",
  },
];

export function Process() {
  return (
    <section className="bg-paper-dim dark:bg-ink-900/40 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Our Process"
          title="A repeatable system, refined across hundreds of engagements"
          description="The same disciplined process underpins every channel we run, so nothing depends on guesswork or a single specialist's memory."
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {steps.map((step, i) => (
            <div key={step.number} className="relative">
              <div className="flex items-center gap-3 lg:flex-col lg:items-start">
                <span className="font-mono text-3xl font-semibold text-signal-500/40 lg:text-4xl">
                  {step.number}
                </span>
                {i < steps.length - 1 && (
                  <span
                    className="hidden h-px flex-1 bg-ink-200 dark:bg-ink-700 lg:hidden"
                    aria-hidden="true"
                  />
                )}
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-ink-900 dark:text-paper">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-400 dark:text-ink-300">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
