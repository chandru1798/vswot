import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock, User, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { buildMetadata } from "@/lib/metadata";
import { blogPosts, getBlogPostBySlug } from "@/data/blogPosts";
import { articleSchema, jsonLd } from "@/lib/schema";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(articleSchema(post)) }}
      />

      <article className="bg-paper dark:bg-ink-950 pt-10 pb-20 sm:pt-12 sm:pb-28">
        <Container className="max-w-3xl">
          <Breadcrumbs
            items={[
              { name: "Blog", href: "/blog" },
              { name: post.title, href: `/blog/${post.slug}` },
            ]}
          />

          <span className="eyebrow mt-6 block">{post.category}</span>
          <h1 className="mt-4 text-3xl font-semibold leading-[1.15] text-ink-900 dark:text-paper text-balance sm:text-4xl lg:text-[2.6rem]">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-ink-100 dark:border-ink-700 py-4 text-sm text-ink-400 dark:text-ink-300">
            <span className="flex items-center gap-1.5">
              <User className="h-4 w-4" aria-hidden="true" />
              {post.author}, {post.authorRole}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              {formatDate(post.datePublished)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>

          <div className="prose dark:prose-invert mt-8 max-w-none prose-p:leading-relaxed prose-headings:font-display">
            {post.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-signal-200 dark:border-signal-800 bg-signal-50 dark:bg-signal-900/20 p-6">
            <p className="text-sm leading-relaxed text-ink-700 dark:text-ink-200">
              Want a strategy built around what works for your business?{" "}
              <Link
                href="/contact"
                className="font-semibold text-signal-700 dark:text-signal-400 underline underline-offset-2"
              >
                Get a free consultation with our team
              </Link>
              .
            </p>
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section className="bg-paper-dim dark:bg-ink-900/40 py-16 sm:py-20">
          <Container className="max-w-3xl">
            <h2 className="font-display text-xl font-semibold text-ink-900 dark:text-paper">
              More on {post.category}
            </h2>
            <div className="mt-6 space-y-4">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-ink-100 dark:border-ink-700 bg-white dark:bg-ink-900 p-5 transition-colors hover:border-signal-400"
                >
                  <span className="font-display text-sm font-semibold text-ink-900 dark:text-paper">
                    {r.title}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-signal-600 dark:text-signal-400 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
