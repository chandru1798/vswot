import type { Metadata } from "next";
import { Target, Eye, Heart, Award } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = buildMetadata({
  title: "About VSWOT Digital Marketing Services",
  description:
    "VSWOT is a performance-driven digital marketing agency based in Hyderabad, serving healthcare, education, manufacturing, real estate and local businesses since 2017.",
  path: "/about",
});

const values = [
  {
    icon: Target,
    title: "Accountability over activity",
    description:
      "We measure ourselves the same way you measure us: rankings, traffic, leads and revenue, not hours logged or tasks completed.",
  },
  {
    icon: Eye,
    title: "Transparency by default",
    description:
      "Live dashboards, honest monthly reporting, and no inflated metrics dressed up to look like progress.",
  },
  {
    icon: Heart,
    title: "Long-term thinking",
    description:
      "We build SEO and content assets that keep compounding long after a campaign ends, not short-lived spikes that vanish once spend stops.",
  },
  {
    icon: Award,
    title: "Specialist depth",
    description:
      "Every channel is run by a dedicated specialist who lives in that discipline daily, coordinated by one strategist who owns your outcomes.",
  },
];

const milestones = [
  { year: "2017", label: `VSWOT founded in ${siteConfig.nap.addressLocality}` },
  { year: "2019", label: "Crossed 100 active client engagements" },
  { year: "2022", label: "Launched dedicated Technical SEO & Local SEO practices" },
  { year: "2025", label: "Built a dedicated GEO/AEO practice for AI search" },
  { year: "2026", label: `Serving ${siteConfig.clientsServed} businesses across 5 core industries` },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-paper dark:bg-ink-950 bg-grid-light dark:bg-grid-dark [background-size:32px_32px] pt-10 pb-16 sm:pt-12 sm:pb-20">
        <Container>
          <Breadcrumbs items={[{ name: "About Us", href: "/about" }]} />
          <span className="eyebrow mt-6 block">About VSWOT</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] text-ink-900 dark:text-paper text-balance sm:text-5xl">
            A digital marketing partner that treats your growth like its own
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-400 dark:text-ink-200 sm:text-lg">
            Founded in {siteConfig.founded}, VSWOT Digital Marketing Services
            has grown from a small SEO practice in {siteConfig.nap.addressLocality}{" "}
            into a full-service growth team, without losing the accountability
            and craft that earned our first clients.
          </p>
        </Container>
      </section>

      <section className="bg-paper dark:bg-ink-950 pb-20 sm:pb-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="eyebrow">Our Story</span>
            <h2 className="mt-3 text-2xl font-semibold leading-tight text-ink-900 dark:text-paper sm:text-3xl">
              Built by people who got tired of vague reporting
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-400 dark:text-ink-200">
              VSWOT started as a reaction to an industry full of agencies that
              billed for activity instead of outcomes. Our founders had spent
              years running in-house SEO and paid media for healthcare and
              manufacturing brands, and kept hitting the same wall: vendors
              who couldn&apos;t connect their work to revenue.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-400 dark:text-ink-200">
              We built VSWOT around the opposite principle — every engagement
              starts with a measurable baseline, every recommendation ties
              back to evidence, and every report shows the only numbers
              leadership actually cares about.
            </p>
          </div>
          <div>
            <span className="eyebrow">Where We&apos;ve Been</span>
            <ol className="mt-5 space-y-5 border-l border-ink-200 dark:border-ink-700 pl-6">
              {milestones.map((m) => (
                <li key={m.year} className="relative">
                  <span className="absolute -left-[1.85rem] top-1 h-3 w-3 rounded-full border-2 border-paper dark:border-ink-950 bg-signal-500" />
                  <span className="font-mono text-sm font-semibold text-signal-600 dark:text-signal-400">
                    {m.year}
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-ink-700 dark:text-ink-200">
                    {m.label}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="bg-ink-950 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="What We Stand For"
            title="The principles behind every engagement"
            light
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl border border-ink-700 p-6">
                <value.icon className="h-7 w-7 text-signal-400" aria-hidden="true" />
                <h3 className="mt-4 font-display text-base font-semibold text-paper">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper dark:bg-ink-950 py-20 sm:py-24">
        <Container className="flex flex-col items-center gap-6 text-center">
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight text-ink-900 dark:text-paper sm:text-4xl">
            Want to know if we&apos;re the right fit for your business?
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-ink-400 dark:text-ink-200">
            A 20-minute conversation is usually enough to tell. Let&apos;s
            find out together.
          </p>
          <Button href="/contact" size="lg" showArrow>
            Talk To Our Team
          </Button>
        </Container>
      </section>
    </>
  );
}
