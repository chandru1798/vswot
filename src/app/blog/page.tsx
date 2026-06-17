import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";
import { blogPosts, blogCategories, categoryToSlug } from "@/data/blogPosts";

export const metadata: Metadata = buildMetadata({
  title: "Blog | SEO, Local SEO, GEO/AEO & Digital Marketing Insights",
  description:
    "Practical insights on SEO, Technical SEO, Local SEO, GEO/AEO optimization, Google Ads, digital marketing and website development from the VSWOT team.",
  path: "/blog",
});

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const sorted = [...blogPosts].sort(
    (a, b) => new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime()
  );

  return (
    <>
      <section className="bg-paper dark:bg-ink-950 bg-grid-light dark:bg-grid-dark [background-size:32px_32px] pt-10 pb-12 sm:pt-12 sm:pb-16">
        <Container>
          <Breadcrumbs items={[{ name: "Blog", href: "/blog" }]} />
          <span className="eyebrow mt-6 block">Insights</span>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] text-ink-900 dark:text-paper text-balance sm:text-5xl">
            SEO, GEO/AEO and digital marketing insights worth your time
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-400 dark:text-ink-200 sm:text-lg">
            Practical, no-fluff articles from the strategists running these
            channels every day.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {blogCategories.map((cat) => (
              <Link
                key={cat}
                href={`/blog/category/${categoryToSlug(cat)}`}
                className="rounded-full border border-ink-200 dark:border-ink-600 px-4 py-1.5 text-xs font-medium text-ink-600 dark:text-ink-300 transition-colors hover:border-signal-500 hover:text-signal-600 dark:hover:text-signal-400"
              >
                {cat}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper dark:bg-ink-950 pb-20 sm:pb-28">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sorted.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl border border-ink-100 dark:border-ink-700 bg-white/60 dark:bg-ink-900/40 p-6 transition-all hover:-translate-y-1 hover:border-signal-400 hover:shadow-lift"
              >
                <span className="eyebrow">{post.category}</span>
                <h2 className="mt-3 font-display text-lg font-semibold leading-snug text-ink-900 dark:text-paper">
                  {post.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-400 dark:text-ink-300">
                  {post.excerpt}
                </p>
                <div className="mt-5 flex items-center gap-4 border-t border-ink-100 dark:border-ink-700 pt-4 text-xs text-ink-400 dark:text-ink-300">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    {formatDate(post.datePublished)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-signal-600 dark:text-signal-400">
                  Read article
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
    </>
  );
}
