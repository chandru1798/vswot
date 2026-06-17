export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  content: string[];
  author: string;
  authorRole: string;
  datePublished: string;
  dateModified: string;
  readTime: string;
}

export type BlogCategory =
  | "SEO"
  | "Technical SEO"
  | "Local SEO"
  | "GEO/AEO"
  | "Google Ads"
  | "Digital Marketing"
  | "Website Development";

export const blogCategories: BlogCategory[] = [
  "SEO",
  "Technical SEO",
  "Local SEO",
  "GEO/AEO",
  "Google Ads",
  "Digital Marketing",
  "Website Development",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "what-is-geo-generative-engine-optimization",
    title: "What Is GEO? A Practical Guide to Generative Engine Optimization",
    category: "GEO/AEO",
    excerpt:
      "AI answer engines are changing how people find businesses online. Here's what Generative Engine Optimization actually involves and how it's different from traditional SEO.",
    content: [
      "Generative Engine Optimization, or GEO, is the practice of structuring content and authority signals so AI systems like ChatGPT, Google AI Overviews and Perplexity cite a brand directly inside a generated answer, rather than simply linking to it in a list of results.",
      "The shift matters because a growing share of research-stage queries are now resolved entirely inside an AI answer, with the searcher never clicking through to a traditional results page. A business that doesn't appear inside that answer effectively doesn't exist for that search.",
      "Three factors consistently correlate with stronger AI citation rates: content that directly answers a question within the first few sentences, structured data that clarifies what an entity is and does, and corroboration — the same facts appearing consistently across multiple credible, independent sources.",
      "Getting started doesn't require abandoning traditional SEO. The strongest GEO programs build on an already healthy technical and content foundation, then restructure priority pages into an answer-first format and invest in third-party citations that reinforce topical authority.",
    ],
    author: "Sneha Iyer",
    authorRole: "Head of Search Strategy, VSWOT",
    datePublished: "2026-02-12",
    dateModified: "2026-04-02",
    readTime: "7 min read",
  },
  {
    slug: "google-business-profile-optimization-checklist",
    title: "The 2026 Google Business Profile Optimization Checklist",
    category: "Local SEO",
    excerpt:
      "A complete checklist for optimizing your Google Business Profile to improve local pack rankings, from category selection to review generation.",
    content: [
      "Google Business Profile remains the single highest-leverage asset for local search visibility, yet most businesses leave significant ranking potential unclaimed by under-optimizing it.",
      "Start with category selection: choose the most specific primary category that accurately describes your core business, and add secondary categories only where they reflect services you genuinely offer.",
      "Complete every available field — service areas, attributes, business description and opening hours — since incomplete profiles consistently underperform fully completed ones in local pack visibility.",
      "Photos and posts should be updated regularly, not set once and forgotten. Profiles with recent activity signal to Google that a business is active and trustworthy, which factors into local ranking.",
      "Finally, build a consistent, compliant review generation habit. Review count, recency and rating all influence local pack position, and responding to every review, positive or negative, strengthens both trust and engagement signals.",
    ],
    author: "Arjun Kapoor",
    authorRole: "Local SEO Lead, VSWOT",
    datePublished: "2026-01-18",
    dateModified: "2026-03-10",
    readTime: "6 min read",
  },
  {
    slug: "core-web-vitals-2026-ranking-impact",
    title: "Do Core Web Vitals Still Affect Rankings in 2026?",
    category: "Technical SEO",
    excerpt:
      "Core Web Vitals remain part of Google's page experience signals. Here's how LCP, INP and CLS actually influence rankings today, and how to fix the most common failures.",
    content: [
      "Core Web Vitals are a confirmed part of Google's page experience ranking signals, though they function as a tiebreaker among pages with similarly relevant content rather than a dominant ranking factor on their own.",
      "Largest Contentful Paint (LCP) measures how quickly the main content of a page becomes visible, and is most commonly held back by unoptimized hero images, render-blocking scripts and slow server response times.",
      "Interaction to Next Paint (INP) replaced First Input Delay as the responsiveness metric, measuring how quickly a page responds to user interaction throughout the entire visit, not just on first load.",
      "Cumulative Layout Shift (CLS) tracks unexpected visual movement, most often caused by images or ads loading without reserved space, or web fonts swapping in after layout has already rendered.",
      "Beyond the direct ranking signal, fast-loading pages consistently convert better and reduce bounce rate, which makes Core Web Vitals worth fixing for revenue reasons even where the ranking impact is modest.",
    ],
    author: "Rahul Verma",
    authorRole: "Technical SEO Lead, VSWOT",
    datePublished: "2026-03-05",
    dateModified: "2026-05-14",
    readTime: "8 min read",
  },
  {
    slug: "google-ads-cost-per-lead-reduction-tactics",
    title: "7 Tactics That Actually Lower Cost Per Lead in Google Ads",
    category: "Google Ads",
    excerpt:
      "Practical, account-level tactics for reducing cost per lead in Google Ads without simply cutting budget or sacrificing conversion volume.",
    content: [
      "Cost per lead problems are usually a tracking problem in disguise. Before changing bids or budgets, confirm your conversion actions are actually counting genuine leads, not button clicks or page views that don't represent real intent.",
      "Negative keyword discipline compounds over time. A weekly search term review, rather than a one-time setup, is what keeps wasted spend from creeping back in as new irrelevant queries trigger your ads.",
      "Ad relevance directly affects cost per click through Quality Score, so tightly themed ad groups with closely matched keywords and ad copy consistently outperform broad, loosely organized campaigns.",
      "Landing page experience matters as much as the ad itself. A campaign with excellent targeting but a slow, generic landing page will still produce an expensive cost per lead.",
      "Finally, layer in remarketing. Returning visitors typically convert at a meaningfully lower cost than cold traffic, making remarketing one of the highest-ROI additions to most accounts.",
    ],
    author: "Megha Pillai",
    authorRole: "Paid Media Strategist, VSWOT",
    datePublished: "2026-04-22",
    dateModified: "2026-05-30",
    readTime: "6 min read",
  },
  {
    slug: "seo-audit-vs-automated-tool-report",
    title: "Why an SEO Audit Isn't the Same as an Automated Tool Report",
    category: "SEO",
    excerpt:
      "Automated SEO tools flag hundreds of issues, but not all of them matter. Here's what a manual SEO audit adds that a tool export can't.",
    content: [
      "Automated SEO crawlers are genuinely useful for surfacing potential issues at scale, but they have no understanding of your business context, which means they routinely flag low-priority issues with the same urgency as ones that are actually costing you rankings.",
      "A manual audit starts where the automated report ends: a strategist reviews each flagged issue against your actual analytics, search intent and competitive landscape to determine which ones genuinely warrant attention.",
      "Competitive context is the other major gap. Tools can show you your own site's issues, but a manual audit benchmarks those issues against the specific competitors currently outranking you, which is what actually determines priority.",
      "The output should look different too — not a 200-row spreadsheet, but a prioritized narrative that explains why each issue matters and what fixing it is realistically likely to produce.",
    ],
    author: "Sneha Iyer",
    authorRole: "Head of Search Strategy, VSWOT",
    datePublished: "2025-12-08",
    dateModified: "2026-02-20",
    readTime: "5 min read",
  },
  {
    slug: "website-speed-conversion-rate-relationship",
    title: "How Much Does Website Speed Really Affect Conversion Rate?",
    category: "Website Development",
    excerpt:
      "The relationship between page speed and conversion rate is well documented. Here's what the data shows and how to prioritize speed fixes that move revenue.",
    content: [
      "Multiple independent studies across e-commerce and lead generation sites have shown conversion rate dropping measurably for every additional second of load time beyond roughly two seconds, particularly on mobile networks.",
      "The drop-off isn't linear or uniform across all page types. Landing pages tied to paid traffic tend to be the most speed-sensitive, since that traffic has no existing brand trust to offset a slow first impression.",
      "Image optimization is usually the single highest-impact fix, since unoptimized hero and product images are the most common cause of slow Largest Contentful Paint scores.",
      "Beyond raw speed, perceived performance matters: showing content progressively, avoiding layout shift, and ensuring interactive elements respond immediately all contribute to a page feeling fast, even before every asset has finished loading.",
    ],
    author: "Rahul Verma",
    authorRole: "Technical SEO Lead, VSWOT",
    datePublished: "2026-05-02",
    dateModified: "2026-05-02",
    readTime: "6 min read",
  },
  {
    slug: "local-vs-national-seo-strategy-differences",
    title: "Local SEO vs. National SEO: How the Strategies Actually Differ",
    category: "Local SEO",
    excerpt:
      "Local and national SEO share a foundation, but the tactics that move the needle are different. Here's how to know which strategy your business needs.",
    content: [
      "National SEO strategy is built almost entirely around content depth, backlink authority and topical coverage at scale, since the goal is ranking for terms with no specific geographic intent.",
      "Local SEO strategy depends far more heavily on proximity, Google Business Profile signals and citation consistency, because the searches it targets already include implicit or explicit location intent.",
      "Many businesses need both simultaneously: a national content and authority strategy to build category-wide visibility, paired with a local strategy to capture nearby, high-intent searchers ready to visit or call.",
      "The mistake to avoid is applying a national content strategy to a local business problem, or vice versa — the keyword research, content format and even the metrics that define success are different for each.",
    ],
    author: "Arjun Kapoor",
    authorRole: "Local SEO Lead, VSWOT",
    datePublished: "2026-03-29",
    dateModified: "2026-03-29",
    readTime: "5 min read",
  },
  {
    slug: "ai-overviews-impact-on-organic-traffic",
    title: "How Google AI Overviews Are Changing Organic Click-Through Rates",
    category: "Digital Marketing",
    excerpt:
      "Google AI Overviews are reshaping how often searchers click through to a website. Here's what's changing and how brands are adapting.",
    content: [
      "Google AI Overviews answer many informational queries directly on the results page, which has measurably reduced click-through rates for sites that previously ranked well for those same informational terms.",
      "The queries most affected tend to be broad, top-of-funnel informational searches, while transactional and highly specific queries have generally seen a smaller impact on click-through behavior.",
      "Brands that get cited as a source inside an AI Overview, even without a click, often see a brand awareness benefit that doesn't show up in traditional traffic metrics but can influence direct and branded search later.",
      "The practical response isn't to abandon informational content, but to ensure it's structured clearly enough to be cited, while doubling down on transactional and bottom-funnel content where click-through behavior remains far more stable.",
    ],
    author: "Sneha Iyer",
    authorRole: "Head of Search Strategy, VSWOT",
    datePublished: "2026-05-19",
    dateModified: "2026-06-01",
    readTime: "7 min read",
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
}

export function categoryToSlug(category: BlogCategory): string {
  return category.toLowerCase().replace(/\s*\/\s*/g, "-").replace(/\s+/g, "-");
}

export function slugToCategory(slug: string): BlogCategory | undefined {
  return blogCategories.find((c) => categoryToSlug(c) === slug);
}
