import {
  ShieldCheck,
  LineChart,
  Users2,
  Eye,
  Layers,
  Award,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    icon: LineChart,
    title: "Data-led, not guesswork",
    description:
      "Every recommendation traces back to your analytics, competitor data and real search demand — never a generic best-practice checklist.",
  },
  {
    icon: Eye,
    title: "Reporting you can actually verify",
    description:
      "Live dashboards and monthly review calls show the exact rankings, traffic and leads tied to our work, in numbers leadership can trust.",
  },
  {
    icon: Users2,
    title: "A dedicated strategist, not a ticket queue",
    description:
      "One senior strategist owns your account and coordinates every specialist working on it, so context never gets lost between handoffs.",
  },
  {
    icon: Layers,
    title: "Channels run as one system",
    description:
      "SEO, Ads, Local SEO and content are planned together, because Google and your customers experience your brand as one entity, not four.",
  },
  {
    icon: ShieldCheck,
    title: "No long lock-in contracts",
    description:
      "A fair 3-month minimum to let a channel prove itself, then month-to-month — we earn renewal through results, not a contract clause.",
  },
  {
    icon: Award,
    title: "Industry-specific playbooks",
    description:
      "Deep, repeatable experience across healthcare, education, manufacturing, real estate and local business — not a one-size-fits-all template.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="bg-ink-950 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why VSWOT"
          title="The accountability most agencies talk about, that we actually build into the engagement"
          light
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink-700 bg-ink-700 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="bg-ink-950 p-7 transition-colors hover:bg-ink-900"
            >
              <reason.icon
                className="h-7 w-7 text-signal-400"
                aria-hidden="true"
              />
              <h3 className="mt-5 font-display text-lg font-semibold text-paper">
                {reason.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-300">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
