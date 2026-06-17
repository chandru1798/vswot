import type { Metadata } from "next";
import { Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-paper dark:bg-ink-950 bg-grid-light dark:bg-grid-dark [background-size:32px_32px]">
      <Container className="flex flex-col items-center text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-signal-50 dark:bg-signal-900/30 text-signal-600 dark:text-signal-400">
          <Search className="h-8 w-8" aria-hidden="true" />
        </span>
        <p className="eyebrow mt-6">404 Error</p>
        <h1 className="mt-3 text-4xl font-semibold text-ink-900 dark:text-paper sm:text-5xl">
          This page didn&apos;t rank
        </h1>
        <p className="mt-4 max-w-md text-base leading-relaxed text-ink-400 dark:text-ink-200">
          The page you&apos;re looking for has moved or no longer exists.
          Let&apos;s get you back to somewhere useful.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href="/" size="lg">
            Back to Home
          </Button>
          <Button href="/services" variant="outline" size="lg">
            View Our Services
          </Button>
        </div>
      </Container>
    </section>
  );
}
