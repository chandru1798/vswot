"use client";

import { motion } from "framer-motion";
import { Star, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/siteConfig";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: "easeOut" as const },
  }),
};

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper dark:bg-ink-950 bg-grid-light dark:bg-grid-dark [background-size:32px_32px]">
      <div className="pointer-events-none absolute -top-32 right-0 h-[28rem] w-[28rem] rounded-full bg-signal-200/40 dark:bg-signal-900/20 blur-3xl" />
      <Container className="relative grid items-center gap-12 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pt-36 lg:pb-24">
        <div>
          <motion.span
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="eyebrow"
          >
            Performance Digital Marketing Agency
          </motion.span>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-5 text-4xl font-semibold leading-[1.08] text-ink-900 dark:text-paper text-balance sm:text-5xl lg:text-[3.4rem]"
          >
            Marketing built on rankings, revenue and proof you can verify
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-400 dark:text-ink-200 sm:text-lg"
          >
            VSWOT is the digital growth partner for healthcare, education,
            manufacturing, real estate and local businesses — running SEO,
            Local SEO, GEO/AEO, Google Ads, social media and web development
            as one accountable system, not separate vendors.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <Button href="/contact" size="lg" showArrow>
              Get Your Free Marketing Audit
            </Button>
            <Button href="/case-studies" size="lg" variant="outline">
              View Case Studies
            </Button>
          </motion.div>

          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-ink-400 dark:text-ink-300"
          >
            <div className="flex items-center gap-2">
              <span className="flex -space-x-2" aria-hidden="true">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-paper dark:border-ink-950 bg-gradient-to-br from-signal-300 to-signal-600"
                  />
                ))}
              </span>
              <span>
                <strong className="text-ink-900 dark:text-paper">
                  {siteConfig.clientsServed}
                </strong>{" "}
                businesses grown
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-500 text-amber-500"
                  />
                ))}
              </div>
              <span>
                <strong className="text-ink-900 dark:text-paper">
                  {siteConfig.avgRating}/5
                </strong>{" "}
                ({siteConfig.reviewCount} reviews)
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <HeroDataViz />
        </motion.div>
      </Container>
    </section>
  );
}

function HeroDataViz() {
  const bars = [38, 52, 47, 68, 61, 80, 92];
  return (
    <div className="relative rounded-3xl border border-ink-100 dark:border-ink-700 bg-white/70 dark:bg-ink-900/60 p-6 shadow-lift backdrop-blur-sm sm:p-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="eyebrow">Organic Visibility</p>
          <p className="mt-1 text-2xl font-display font-semibold text-ink-900 dark:text-paper">
            +247%
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-signal-50 dark:bg-signal-900/30 px-3 py-1.5 text-xs font-mono font-medium text-signal-700 dark:text-signal-300">
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          12,400+ Keywords
        </div>
      </div>

      <div className="mt-8 flex h-40 items-end gap-2.5 sm:h-48" aria-hidden="true">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-md bg-gradient-to-t from-signal-600 to-signal-300 dark:from-signal-700 dark:to-signal-400"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-ink-100 dark:border-ink-700 pt-5 font-mono text-xs">
        <div>
          <p className="text-ink-400 dark:text-ink-300">Page 1 Rankings</p>
          <p className="mt-1 text-base font-semibold text-ink-900 dark:text-paper">
            850+
          </p>
        </div>
        <div>
          <p className="text-ink-400 dark:text-ink-300">Avg. CPL Drop</p>
          <p className="mt-1 text-base font-semibold text-ink-900 dark:text-paper">
            -41%
          </p>
        </div>
        <div>
          <p className="text-ink-400 dark:text-ink-300">Retention</p>
          <p className="mt-1 text-base font-semibold text-ink-900 dark:text-paper">
            92%
          </p>
        </div>
      </div>

      <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-ink-100 dark:border-ink-700 bg-paper dark:bg-ink-900 px-4 py-3 shadow-soft sm:flex sm:items-center sm:gap-2">
        <span className="h-2 w-2 rounded-full bg-signal-500 animate-pulse" aria-hidden="true" />
        <span className="font-mono text-xs text-ink-700 dark:text-ink-200">
          Live rank tracking active
        </span>
      </div>
    </div>
  );
}
