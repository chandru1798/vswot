import { ShieldCheck, Clock, BadgeCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LeadForm } from "@/components/shared/LeadForm";
import { siteConfig } from "@/data/siteConfig";

const trustPoints = [
  { icon: Clock, text: "Response within 1 business day" },
  { icon: ShieldCheck, text: "No long-term lock-in contracts" },
  { icon: BadgeCheck, text: `${siteConfig.clientsServed} businesses served since ${siteConfig.founded}` },
];

export function ContactForm() {
  return (
    <section className="bg-ink-950 py-20 sm:py-28" id="contact">
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Get Started"
            title="Get a free, no-obligation marketing audit"
            description="Tell us about your business and goals. A senior strategist will review your current marketing and reply with specific, prioritized opportunities — not a generic sales pitch."
            light
          />
          <ul className="mt-8 space-y-4">
            {trustPoints.map((point) => (
              <li key={point.text} className="flex items-center gap-3 text-sm text-ink-200">
                <point.icon className="h-5 w-5 shrink-0 text-signal-400" aria-hidden="true" />
                {point.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-ink-700 bg-paper dark:bg-ink-900 p-6 shadow-lift sm:p-8">
          <LeadForm />
        </div>
      </Container>
    </section>
  );
}
