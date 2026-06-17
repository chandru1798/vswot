import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";
import {
  blogCategories,
  getPostsByCategory,
  categoryToSlug,
  slugToCategory,
} from "@/data/blogPosts";

interface PageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return blogCategories.map((c) => ({ category: categoryToSlug(c) }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = slugToCategory(category);
  if (!cat) return {};

  return buildMetadata({
    title: `${cat} Articles | VSWOT Blog`,
    description: `Articles and insights on ${cat} from the VSWOT Digital Marketing Services team.`,
    path: `/blog/category/${category}`,
  });
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogCategoryPage({ params }: PageProps) {
  const { category } = await params;
  const cat = slugToCategory(category);
  if (!cat) notFound();

  const posts = getPostsByCategory(cat).sort(
    (a, b) => new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime()
  );

  return (
    <>
      <section className="bg-paper dark:bg-ink-950 bg-grid-light dark:bg-grid-dark [background-size:32px_32px] pt-10 pb-12 sm:pt-12 sm:pb-16">
        <Container>
          <Breadcrumbs
            items={[
              { name: "Blog", href: "/blog" },
              { name: cat, href: `/blog/category/${category}` },
            ]}
          />
          <span className="eyebrow mt-6 block">Category</span>
          <h1 className="mt-4 text-4xl font-semibold leading-[1.1] text-ink-900 dark:text-paper text-balance sm:text-5xl">
            {cat} Articles
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-400 dark:text-ink-200 sm:text-lg">
            {posts.length} article{posts.length === 1 ? "" : "s"} covering{" "}
            {cat.toLowerCase()}.
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {blogCategories.map((c) => (
              <Link
                key={c}
                href={`/blog/category/${categoryToSlug(c)}`}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                  c === cat
                    ? "border-signal-500 bg-signal-50 text-signal-700 dark:bg-signal-900/30 dark:text-signal-300"
                    : "border-ink-200 dark:border-ink-600 text-ink-600 dark:text-ink-300 hover:border-signal-500 hover:text-signal-600 dark:hover:text-signal-400"
                }`}
              >
                {c}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper dark:bg-ink-950 pb-20 sm:pb-28">
        <Container>
          {posts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col rounded-2xl border border-ink-100 dark:border-ink-700 bg-white/60 dark:bg-ink-900/40 p-6 transition-all hover:-translate-y-1 hover:border-signal-400 hover:shadow-lift"
                >
                  <h2 className="font-display text-lg font-semibold leading-snug text-ink-900 dark:text-paper">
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
          ) : (
            <p className="text-ink-400 dark:text-ink-300">
              No articles published in this category yet.
            </p>
          )}
        </Container>
      </section>
    </>
  );
}
