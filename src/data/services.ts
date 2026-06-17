export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface Service {
  slug: string;
  name: string;
  shortName: string;
  icon: string;
  metaTitle: string;
  metaDescription: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubcopy: string;
  stats: { label: string; value: string }[];
  overview: string[];
  benefits: ServiceBenefit[];
  process: ServiceProcessStep[];
  deliverables: string[];
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
}

export const services: Service[] = [
  {
    slug: "seo-services",
    name: "Search Engine Optimization (SEO)",
    shortName: "SEO",
    icon: "Search",
    metaTitle: "SEO Services Company in India | VSWOT Digital Marketing",
    metaDescription:
      "Data-led SEO services that grow organic traffic and revenue. Keyword strategy, content, on-page, off-page and technical SEO under one accountable roadmap.",
    heroEyebrow: "Search Engine Optimization",
    heroHeadline: "SEO built on rankings you can verify, not promises you can't",
    heroSubcopy:
      "We combine keyword intelligence, technical fixes, content and authority building into one roadmap, then report the only numbers that matter: rankings, organic traffic and revenue.",
    stats: [
      { label: "Avg. organic traffic lift in 12 months", value: "247%" },
      { label: "Keywords ranked on Page 1", value: "12,400+" },
      { label: "Client retention rate", value: "92%" },
    ],
    overview: [
      "Search engine optimization at VSWOT is run like a revenue function, not a checklist. Every engagement starts with a full audit of your current visibility, your competitors' rankings, and the actual search demand in your category, so the roadmap is built on evidence rather than assumption.",
      "From there, our team works across four pillars in parallel — technical health, on-page optimization, content strategy and authority building — because Google's ranking systems weigh all four together. Sequencing them as separate phases is why most SEO programs stall after month three; we run them as one coordinated system from day one.",
    ],
    benefits: [
      {
        title: "Keyword strategy mapped to buyer intent",
        description:
          "We group keywords by where a searcher sits in their decision journey, so your highest-value pages target the terms most likely to convert, not just the highest search volume.",
      },
      {
        title: "Content that earns links and rankings",
        description:
          "Our content team writes for the searcher first and the algorithm second, structuring pages so they satisfy intent quickly while still hitting the on-page signals Google rewards.",
      },
      {
        title: "Authority building without risky shortcuts",
        description:
          "We build topical authority and backlinks through digital PR, partnerships and content placements, never through link farms or schemes that put your domain at risk of a penalty.",
      },
      {
        title: "Transparent, revenue-tied reporting",
        description:
          "Monthly reports tie ranking movement directly to organic traffic, leads and revenue in your analytics, so you always know what your SEO investment is producing.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Audit & competitive benchmark",
        description:
          "We crawl your site, review analytics and Search Console history, and benchmark your visibility against the three to five competitors actually outranking you.",
      },
      {
        step: "02",
        title: "Keyword & content roadmap",
        description:
          "Keywords are clustered by intent and mapped to existing or new pages, with a prioritized content calendar built around search volume and commercial value.",
      },
      {
        step: "03",
        title: "On-page & technical implementation",
        description:
          "Our team fixes crawl errors, improves site speed, restructures internal linking and optimizes metadata, headings and content on priority pages.",
      },
      {
        step: "04",
        title: "Authority & content execution",
        description:
          "We publish optimized content on a fixed cadence and run targeted outreach and digital PR campaigns to build links from relevant, authoritative sites.",
      },
      {
        step: "05",
        title: "Measure, report, refine",
        description:
          "Every month we report ranking, traffic and conversion movement, then adjust the roadmap based on what search engines and your audience are actually responding to.",
      },
    ],
    deliverables: [
      "Full technical & on-page SEO audit",
      "Keyword research & intent mapping",
      "Monthly optimized content calendar",
      "Internal linking architecture",
      "Backlink & digital PR campaigns",
      "Monthly ranking & revenue reporting",
    ],
    faqs: [
      {
        question: "How long does SEO take to show results?",
        answer:
          "Most clients see initial ranking movement within 60–90 days and meaningful traffic growth by month four to six. Competitive, high-value keywords can take longer, which is why we prioritize quick-win opportunities alongside the long-term roadmap.",
      },
      {
        question: "Do you guarantee page one rankings?",
        answer:
          "No ethical agency can guarantee specific rankings, since no one controls Google's algorithm. What we commit to is a documented process, transparent monthly reporting, and a track record you can verify through our case studies.",
      },
      {
        question: "Will SEO work for a competitive industry?",
        answer:
          "Yes — competitive categories simply need a longer runway and a sharper content and authority strategy. We set realistic timelines during the audit phase based on your specific competitive landscape.",
      },
      {
        question: "How is your SEO different from a freelancer or cheap package?",
        answer:
          "We run technical, content and authority work as one coordinated team with monthly strategy reviews, instead of treating SEO as a one-time setup. You get a dedicated strategist, not a rotating set of freelancers.",
      },
    ],
    relatedSlugs: ["technical-seo", "local-seo", "seo-audit", "geo-aeo-optimization"],
  },
  {
    slug: "local-seo",
    name: "Local SEO Services",
    shortName: "Local SEO",
    icon: "MapPin",
    metaTitle: "Local SEO Services | Rank Higher in Google Maps & Local Pack",
    metaDescription:
      "Local SEO services that improve Google Business Profile rankings, local pack visibility and foot traffic for multi-location and single-location businesses.",
    heroEyebrow: "Local Search Optimization",
    heroHeadline: "Be the business your neighborhood finds first",
    heroSubcopy:
      "From Google Business Profile optimization to citation building and review generation, we get local businesses ranking in the map pack for the searches that drive walk-ins and calls.",
    stats: [
      { label: "Avg. local pack visibility increase", value: "183%" },
      { label: "Google Business Profiles optimized", value: "450+" },
      { label: "Avg. increase in calls & direction requests", value: "92%" },
    ],
    overview: [
      "Local SEO governs whether your business shows up when someone nearby searches \"near me\" or includes a city name in their query — and it runs on a different signal set than traditional organic SEO. Google Business Profile completeness, citation consistency, review velocity and proximity all play a outsized role.",
      "VSWOT manages every layer of that signal set: a fully optimized Google Business Profile, consistent NAP citations across the directories that matter, a structured review generation system, and location-specific landing pages built to convert local search intent into calls, visits and bookings.",
    ],
    benefits: [
      {
        title: "Google Business Profile management",
        description:
          "We optimize categories, services, attributes, posts and photos on your profile, and monitor it weekly so it never falls out of compliance with Google's guidelines.",
      },
      {
        title: "Consistent NAP across the web",
        description:
          "We audit and correct your Name, Address and Phone listings across major directories and data aggregators, removing the inconsistencies that quietly suppress local rankings.",
      },
      {
        title: "Review generation that builds trust",
        description:
          "We set up automated, compliant review request workflows so genuine customer reviews accumulate consistently, strengthening both rankings and conversion rate.",
      },
      {
        title: "Multi-location ready architecture",
        description:
          "For businesses with multiple branches, we build a scalable location-page structure designed to rank each location independently without cannibalizing your other pages.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Local visibility audit",
        description:
          "We assess your Google Business Profile, citation consistency, review profile and current local pack rankings against nearby competitors.",
      },
      {
        step: "02",
        title: "Profile & citation optimization",
        description:
          "Your Business Profile is fully optimized and citations are corrected or built across the directories most relevant to your category and city.",
      },
      {
        step: "03",
        title: "Location page build-out",
        description:
          "For multi-location businesses, we create or optimize a dedicated, schema-rich landing page for every branch.",
      },
      {
        step: "04",
        title: "Review & reputation system",
        description:
          "We implement a review generation workflow and a response protocol so your reputation strengthens month over month.",
      },
      {
        step: "05",
        title: "Track local pack performance",
        description:
          "We monitor map pack rankings, calls, direction requests and website clicks from your profile, reporting movement monthly.",
      },
    ],
    deliverables: [
      "Google Business Profile optimization & monitoring",
      "Citation audit & correction across 40+ directories",
      "Location landing page structure (multi-branch ready)",
      "Review generation workflow",
      "LocalBusiness schema markup",
      "Monthly local pack ranking report",
    ],
    faqs: [
      {
        question: "What's the difference between SEO and Local SEO?",
        answer:
          "Traditional SEO targets national or broad organic visibility, while Local SEO focuses on map pack rankings and \"near me\" searches, governed by signals like Google Business Profile activity, citations and proximity rather than only backlinks and content.",
      },
      {
        question: "Do you manage Google Business Profiles for multiple locations?",
        answer:
          "Yes, we manage single and multi-location profiles, including bulk location management, consistent posting cadences, and location-specific review strategies.",
      },
      {
        question: "How fast can I see improvement in Map Pack rankings?",
        answer:
          "Profile optimization changes can reflect within a few weeks, while citation building and review growth typically compound over 60–120 days for sustained map pack improvement.",
      },
      {
        question: "Can you help if my Google Business Profile was suspended?",
        answer:
          "Yes, we handle profile reinstatement requests and rebuild compliant profiles that meet Google's current guidelines to prevent future suspensions.",
      },
    ],
    relatedSlugs: ["seo-services", "geo-aeo-optimization", "seo-audit", "google-ads-management"],
  },
  {
    slug: "geo-aeo-optimization",
    name: "GEO/AEO Optimization (AI Search & Answer Engines)",
    shortName: "GEO/AEO",
    icon: "Sparkles",
    metaTitle: "GEO & AEO Optimization Services | Rank in AI Search & Answer Engines",
    metaDescription:
      "Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) services to get your brand cited by ChatGPT, Google AI Overviews, Perplexity and voice assistants.",
    heroEyebrow: "Generative & Answer Engine Optimization",
    heroHeadline: "Get cited where the answer is given, not just where the link is listed",
    heroSubcopy:
      "Search is shifting from ten blue links to AI-generated answers. We structure your content and authority signals so ChatGPT, Google AI Overviews, Perplexity and voice assistants cite your brand directly.",
    stats: [
      { label: "Brands optimized for AI search visibility", value: "60+" },
      { label: "Avg. increase in AI Overview appearances", value: "168%" },
      { label: "Answer-ready content pieces produced", value: "900+" },
    ],
    overview: [
      "Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) are how brands stay visible as more searches resolve inside AI answers instead of a traditional results page. The ranking logic is different: large language models favor content that is structured, directly answers a question, and is corroborated across multiple credible sources.",
      "VSWOT was one of the earlier agencies in India to build a dedicated GEO/AEO practice. We restructure existing content into answer-ready formats, build the structured data and entity signals AI systems rely on, and run a citation-building program designed to get your brand referenced by name across AI-generated answers.",
    ],
    benefits: [
      {
        title: "Answer-first content structuring",
        description:
          "We rewrite key pages so the direct answer appears immediately, supported by clear structure, definitions and data — the format large language models prefer to extract and cite.",
      },
      {
        title: "Entity & structured data optimization",
        description:
          "We strengthen the schema markup, knowledge panel signals and entity associations that help AI systems understand exactly who you are and what you're an authority on.",
      },
      {
        title: "Cross-platform citation building",
        description:
          "We build presence across the forums, comparison sites and authoritative publications that large language models draw from when forming an answer, increasing the odds your brand gets named.",
      },
      {
        title: "AI visibility tracking",
        description:
          "We monitor how and when your brand appears in Google AI Overviews, ChatGPT, Perplexity and other answer engines, a discipline traditional rank trackers don't cover.",
      },
    ],
    process: [
      {
        step: "01",
        title: "AI visibility audit",
        description:
          "We test how your brand and competitors currently appear across major AI answer engines for your priority queries.",
      },
      {
        step: "02",
        title: "Content & schema restructuring",
        description:
          "Priority pages are rewritten in an answer-first format and tagged with the structured data that reinforces topical authority.",
      },
      {
        step: "03",
        title: "Entity & authority building",
        description:
          "We strengthen your digital footprint across third-party sources that AI models cite, building the corroboration these systems look for.",
      },
      {
        step: "04",
        title: "Citation monitoring & refinement",
        description:
          "We track brand mentions and citations across AI platforms monthly, refining content where competitors are being cited instead of you.",
      },
    ],
    deliverables: [
      "AI search visibility audit (ChatGPT, AI Overviews, Perplexity)",
      "Answer-first content restructuring",
      "Schema & entity optimization",
      "Third-party citation building program",
      "Monthly AI visibility & citation report",
    ],
    faqs: [
      {
        question: "What is the difference between GEO and traditional SEO?",
        answer:
          "Traditional SEO optimizes for ranking position on a search results page, while GEO optimizes for being cited inside an AI-generated answer, which depends more on content clarity, structure and third-party corroboration than backlink volume alone.",
      },
      {
        question: "Can you guarantee my brand will appear in ChatGPT or AI Overviews?",
        answer:
          "No agency can guarantee inclusion in any AI system's output, since these are proprietary models that change frequently. We focus on the structural and authority signals shown to correlate with higher citation rates.",
      },
      {
        question: "Is GEO/AEO replacing traditional SEO?",
        answer:
          "No — they work together. Strong traditional SEO foundations (technical health, authority, content quality) remain the base that GEO and AEO build on, since AI systems still draw heavily from well-ranking, well-structured web content.",
      },
      {
        question: "How do you measure AI search performance?",
        answer:
          "We run structured query testing across major AI platforms on a recurring basis and track brand mention frequency, citation accuracy and referral traffic from AI-driven sources where available.",
      },
    ],
    relatedSlugs: ["seo-services", "technical-seo", "seo-audit", "local-seo"],
  },
  {
    slug: "technical-seo",
    name: "Technical SEO Services",
    shortName: "Technical SEO",
    icon: "Settings2",
    metaTitle: "Technical SEO Services | Site Speed, Crawlability & Indexation",
    metaDescription:
      "Technical SEO services covering Core Web Vitals, crawl budget, indexation, site architecture and structured data to remove the barriers holding your rankings back.",
    heroEyebrow: "Technical SEO",
    heroHeadline: "Fix the foundation before you spend another rupee on content",
    heroSubcopy:
      "Crawl errors, slow Core Web Vitals and broken architecture quietly cap how high you can rank. We diagnose and fix the technical issues blocking search engines from properly indexing and ranking your site.",
    stats: [
      { label: "Avg. Core Web Vitals score improvement", value: "+38 pts" },
      { label: "Technical audits delivered", value: "600+" },
      { label: "Avg. crawl error reduction", value: "94%" },
    ],
    overview: [
      "Technical SEO is the infrastructure layer everything else depends on. A site with great content but poor crawlability, slow load times or broken indexation will consistently underperform sites with weaker content but a healthier technical foundation.",
      "Our technical SEO engagements start with a full crawl of your site using enterprise-grade tooling, cross-referenced against Search Console and server log data, so we diagnose issues based on how search engines actually experience your site, not just surface-level checks.",
    ],
    benefits: [
      {
        title: "Core Web Vitals optimization",
        description:
          "We diagnose and fix the specific causes of poor LCP, INP and CLS scores, from render-blocking resources to unoptimized images and layout shifts.",
      },
      {
        title: "Crawl budget & indexation control",
        description:
          "We clean up crawl traps, fix orphaned pages, and direct crawl budget toward your highest-value pages so search engines index what matters most.",
      },
      {
        title: "Site architecture & internal linking",
        description:
          "We restructure navigation and internal linking so authority flows to priority pages and both users and search engines can find content in fewer clicks.",
      },
      {
        title: "Structured data implementation",
        description:
          "We implement and validate schema markup across your site so search engines can accurately interpret your content and qualify for rich results.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Full technical crawl & log analysis",
        description:
          "We crawl your entire site and analyze server logs and Search Console data to identify exactly how search engines are experiencing it.",
      },
      {
        step: "02",
        title: "Prioritized issue roadmap",
        description:
          "Issues are ranked by ranking impact and effort, so the fixes likely to move the needle fastest are scheduled first.",
      },
      {
        step: "03",
        title: "Implementation & developer coordination",
        description:
          "Our team implements fixes directly or works alongside your developers to ship changes to site speed, architecture and code-level issues.",
      },
      {
        step: "04",
        title: "Validation & monitoring",
        description:
          "We validate every fix in Search Console and field tools, then set up ongoing monitoring to catch regressions before they affect rankings.",
      },
    ],
    deliverables: [
      "Full technical SEO crawl & audit report",
      "Core Web Vitals diagnostic & fixes",
      "Crawl budget & indexation cleanup",
      "Site architecture & internal linking plan",
      "Schema markup implementation",
      "Monthly technical health monitoring",
    ],
    faqs: [
      {
        question: "How do I know if I need technical SEO?",
        answer:
          "Common signs include rankings that plateau despite strong content, pages that don't get indexed, slow load times, or a significant gap between Search Console impressions and actual organic traffic. Our audit will confirm specifics.",
      },
      {
        question: "Will technical SEO fixes affect my site's design?",
        answer:
          "Most technical fixes happen at the code and infrastructure level and aren't visible to users. Where a fix does touch the front end, such as image optimization, we coordinate closely to preserve your design intent.",
      },
      {
        question: "Do you work with our existing development team?",
        answer:
          "Yes — we can implement fixes directly with site access, or provide a prioritized, developer-ready specification for your in-house or agency dev team to implement.",
      },
      {
        question: "How often should a technical SEO audit be done?",
        answer:
          "We recommend a full audit at least twice a year, with continuous monitoring in between to catch crawl errors, speed regressions or indexation issues as soon as they appear.",
      },
    ],
    relatedSlugs: ["seo-services", "seo-audit", "website-development", "geo-aeo-optimization"],
  },
  {
    slug: "seo-audit",
    name: "SEO Audit Services",
    shortName: "SEO Audit",
    icon: "ClipboardCheck",
    metaTitle: "Professional SEO Audit Services | Find What's Blocking Your Rankings",
    metaDescription:
      "Comprehensive SEO audit covering technical health, on-page optimization, content gaps, backlink profile and competitor benchmarking, with a prioritized action plan.",
    heroEyebrow: "SEO Audit",
    heroHeadline: "Know exactly what's costing you rankings, in one report",
    heroSubcopy:
      "Our SEO audit goes beyond an automated tool export. A senior strategist manually reviews your technical health, content, backlink profile and competitive position, then hands you a prioritized roadmap.",
    stats: [
      { label: "Issues found per audit, on average", value: "40+" },
      { label: "SEO audits delivered to date", value: "600+" },
      { label: "Avg. turnaround time", value: "7–10 days" },
    ],
    overview: [
      "Most free or automated SEO audit tools generate a long list of flagged issues without context on which ones actually matter for your business and category. A VSWOT SEO audit is built differently: a senior strategist manually reviews the automated findings, removes false positives, and ranks every issue by realistic ranking and revenue impact.",
      "The result is a clear, prioritized document — not a 200-line spreadsheet — that tells you precisely what to fix first, what can wait, and what your competitors are doing better than you right now.",
    ],
    benefits: [
      {
        title: "Manually reviewed, not just automated",
        description:
          "A senior strategist validates every flagged issue against your actual business context, so you're not chasing fixes that won't move the needle.",
      },
      {
        title: "Competitive benchmarking included",
        description:
          "We benchmark your visibility, content depth and backlink profile against the competitors actually outranking you, not generic industry averages.",
      },
      {
        title: "Prioritized by impact, not alphabetically",
        description:
          "Every recommendation is ranked by estimated impact and implementation effort, so your team or ours knows exactly where to start.",
      },
      {
        title: "Built to convert into a roadmap",
        description:
          "The audit doubles as the foundation for an ongoing SEO engagement if you choose one, with no work duplicated between the two phases.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Data collection",
        description:
          "We connect to your Search Console, Analytics and CMS access, and run a full technical and on-page crawl of your site.",
      },
      {
        step: "02",
        title: "Manual review & competitor benchmark",
        description:
          "A senior strategist reviews every finding, removes noise, and benchmarks your site against your top three to five organic competitors.",
      },
      {
        step: "03",
        title: "Prioritized report & walkthrough",
        description:
          "You receive a clear, prioritized report covering technical, on-page, content and backlink findings, with a live walkthrough call to discuss it.",
      },
      {
        step: "04",
        title: "Roadmap handoff",
        description:
          "If you choose to proceed, the audit becomes the starting roadmap for an ongoing SEO engagement — no work is repeated.",
      },
    ],
    deliverables: [
      "Technical SEO health report",
      "On-page & content gap analysis",
      "Backlink profile review",
      "Competitor benchmarking",
      "Prioritized action plan (quick wins vs. long-term)",
      "Live findings walkthrough call",
    ],
    faqs: [
      {
        question: "How long does an SEO audit take?",
        answer:
          "Most audits are delivered within 7–10 business days of receiving access to your analytics, Search Console and site, depending on site size and complexity.",
      },
      {
        question: "Is the audit fee adjusted against future SEO work?",
        answer:
          "Yes, for clients who move forward with an ongoing SEO engagement within 30 days of the audit, the audit fee is credited against the first month's retainer.",
      },
      {
        question: "Do you provide the audit as a report I can hand to my own team?",
        answer:
          "Yes — the audit is delivered as a standalone, prioritized document your in-house team or another agency can act on directly, with no obligation to continue with us.",
      },
      {
        question: "What's included in the competitor benchmarking?",
        answer:
          "We analyze the organic visibility, content strategy, technical performance and backlink profile of the three to five competitors currently outranking you for your priority keywords.",
      },
    ],
    relatedSlugs: ["seo-services", "technical-seo", "local-seo", "geo-aeo-optimization"],
  },
  {
    slug: "google-ads-management",
    name: "Google Ads Management",
    shortName: "Google Ads",
    icon: "Target",
    metaTitle: "Google Ads Management Services | PPC That Lowers Cost Per Lead",
    metaDescription:
      "Google Ads management services covering Search, Performance Max, Display and Shopping campaigns, built to lower cost per lead and scale spend profitably.",
    heroEyebrow: "Google Ads & PPC",
    heroHeadline: "Every rupee of ad spend tracked back to a lead, not just a click",
    heroSubcopy:
      "We build, manage and continuously optimize Google Ads campaigns across Search, Performance Max, Display and Shopping, with conversion tracking set up correctly from day one.",
    stats: [
      { label: "Avg. reduction in cost per lead", value: "41%" },
      { label: "Ad spend managed", value: "₹40 Cr+" },
      { label: "Avg. account ROAS improvement", value: "3.2x" },
    ],
    overview: [
      "Most underperforming Google Ads accounts share the same root causes: conversion tracking that isn't measuring the right actions, broad keyword targeting wasting budget on irrelevant clicks, and campaigns left unattended after the initial setup.",
      "VSWOT's Google Ads management starts with a conversion tracking audit, because no optimization decision is reliable if the data feeding it is wrong. From there, we structure campaigns around buyer intent, then run weekly optimization cycles instead of a set-and-forget approach.",
    ],
    benefits: [
      {
        title: "Conversion tracking done right",
        description:
          "We implement and validate conversion tracking, including call tracking and offline conversion imports, so every optimization decision is based on real data.",
      },
      {
        title: "Intent-based campaign structure",
        description:
          "Campaigns are structured by search intent and funnel stage, ensuring budget is concentrated on the keywords and audiences most likely to convert.",
      },
      {
        title: "Weekly, hands-on optimization",
        description:
          "We review search terms, bids, ad copy and landing page performance weekly, not monthly, so wasted spend is caught and corrected fast.",
      },
      {
        title: "Landing pages built to convert",
        description:
          "Where needed, we design or optimize dedicated landing pages aligned to each campaign's message, since ad quality alone can't fix a weak landing experience.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Account & conversion audit",
        description:
          "We audit your existing account structure, conversion tracking and historical performance, or build a fresh account if you're starting new.",
      },
      {
        step: "02",
        title: "Campaign strategy & build",
        description:
          "Campaigns, ad groups, keywords and audiences are structured around buyer intent, with budgets allocated to your highest-priority goals.",
      },
      {
        step: "03",
        title: "Launch & creative testing",
        description:
          "We launch with multiple ad variations and continuously test copy, extensions and creative to identify what drives the lowest cost per conversion.",
      },
      {
        step: "04",
        title: "Weekly optimization cycles",
        description:
          "Search terms, bids and budgets are reviewed weekly, with underperforming elements paused and winning elements scaled.",
      },
      {
        step: "05",
        title: "Transparent performance reporting",
        description:
          "You receive a clear monthly report tying ad spend directly to leads, cost per lead and return on ad spend.",
      },
    ],
    deliverables: [
      "Conversion tracking & call tracking setup",
      "Campaign structure & keyword strategy",
      "Ad copy & creative testing",
      "Landing page optimization",
      "Weekly bid & budget optimization",
      "Monthly ROAS & cost-per-lead reporting",
    ],
    faqs: [
      {
        question: "What budget do I need to start with Google Ads?",
        answer:
          "It depends on your industry's cost per click, but most clients see workable data within 30–45 days at a budget that allows for at least 15–20 conversions per month, which we'll estimate during onboarding.",
      },
      {
        question: "How do you reduce cost per lead?",
        answer:
          "Primarily through tighter keyword and audience targeting, stronger ad relevance, continuous search term mining to eliminate wasted spend, and landing page improvements that lift conversion rate.",
      },
      {
        question: "Do you manage Performance Max and Shopping campaigns too?",
        answer:
          "Yes, we manage Search, Performance Max, Display, Shopping and YouTube campaigns, choosing the mix based on your goals, budget and where your customers actually convert.",
      },
      {
        question: "Will I have access to my own Google Ads account?",
        answer:
          "Yes, the account remains fully owned by you. We work as a manager on your account, and you retain complete access and ownership at all times.",
      },
    ],
    relatedSlugs: ["website-development", "social-media-marketing", "seo-services", "local-seo"],
  },
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    shortName: "Social Media",
    icon: "Share2",
    metaTitle: "Social Media Marketing Agency | Strategy, Content & Paid Social",
    metaDescription:
      "Social media marketing services covering content strategy, organic growth and paid social campaigns across Instagram, Facebook, LinkedIn and YouTube.",
    heroEyebrow: "Social Media Marketing",
    heroHeadline: "Social media that builds brand and pipeline, not just likes",
    heroSubcopy:
      "We plan, create and run social media programs across Instagram, Facebook, LinkedIn and YouTube, balancing organic content that builds trust with paid social that drives leads.",
    stats: [
      { label: "Avg. follower growth rate (6 months)", value: "156%" },
      { label: "Social posts produced monthly, avg.", value: "30+" },
      { label: "Avg. paid social cost-per-lead reduction", value: "34%" },
    ],
    overview: [
      "Social media marketing works when it's treated as two connected disciplines: organic content that builds brand trust and community over time, and paid social that turns that trust into measurable leads. Running either in isolation leaves performance on the table.",
      "VSWOT builds a content strategy rooted in your actual audience and industry, not generic templates, then layers in platform-native paid campaigns once organic content has established a credible foundation to advertise against.",
    ],
    benefits: [
      {
        title: "Platform-specific content strategy",
        description:
          "We build a distinct content approach for each platform your audience actually uses, rather than repurposing the same content everywhere.",
      },
      {
        title: "In-house content production",
        description:
          "Our creative team handles design, copywriting, short-form video and graphics, so your brand voice stays consistent across every post.",
      },
      {
        title: "Paid social that targets buyers",
        description:
          "We run lead generation and retargeting campaigns on Meta, LinkedIn and YouTube, targeting audiences built from your actual customer and website data.",
      },
      {
        title: "Community management & response",
        description:
          "We monitor and respond to comments and messages on managed channels, protecting both your reputation and response-time metrics.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Audience & platform audit",
        description:
          "We review your current channels, audience demographics and competitor activity to identify which platforms deserve the most investment.",
      },
      {
        step: "02",
        title: "Content strategy & calendar",
        description:
          "We build a monthly content calendar mapped to your brand pillars, campaigns and key business moments.",
      },
      {
        step: "03",
        title: "Content production & publishing",
        description:
          "Our team produces and schedules content across approved channels, maintaining a consistent posting cadence.",
      },
      {
        step: "04",
        title: "Paid social campaigns",
        description:
          "We launch and optimize paid campaigns for lead generation, awareness or retargeting, depending on your stage and goals.",
      },
      {
        step: "05",
        title: "Performance reporting",
        description:
          "Monthly reports cover growth, engagement, and for paid campaigns, cost per lead and conversion performance.",
      },
    ],
    deliverables: [
      "Platform-specific content strategy",
      "Monthly content calendar & production",
      "Organic posting & community management",
      "Paid social campaign management",
      "Creative design & short-form video",
      "Monthly growth & engagement reporting",
    ],
    faqs: [
      {
        question: "Which social platforms should my business be on?",
        answer:
          "It depends on where your audience actually spends time and your business model — we'll recommend a focused platform mix during the audit rather than spreading content thin across every network.",
      },
      {
        question: "Do you create video content?",
        answer:
          "Yes, short-form video for Reels, YouTube Shorts and LinkedIn is part of our standard content production for most accounts, since it currently drives the strongest organic reach.",
      },
      {
        question: "Can you manage social media for multiple locations or brands?",
        answer:
          "Yes, we manage multi-location and multi-brand social accounts with location-specific content alongside centralized brand strategy.",
      },
      {
        question: "How do you measure social media ROI?",
        answer:
          "For organic, we track growth, engagement rate and reach; for paid, we track cost per lead and conversions, tying both back to your business goals in monthly reporting.",
      },
    ],
    relatedSlugs: ["google-ads-management", "website-development", "seo-services"],
  },
  {
    slug: "website-development",
    name: "Website Development",
    shortName: "Web Development",
    icon: "Code2",
    metaTitle: "Website Development Services | Fast, SEO-Ready Websites",
    metaDescription:
      "Website development services delivering fast, mobile-first, SEO-ready websites and landing pages built to convert visitors into leads and customers.",
    heroEyebrow: "Website Development",
    heroHeadline: "A website built to rank, load fast and convert",
    heroSubcopy:
      "We design and develop mobile-first, SEO-ready websites and landing pages on modern frameworks, so your site is fast on day one instead of needing a speed fix six months later.",
    stats: [
      { label: "Avg. PageSpeed score delivered", value: "95+" },
      { label: "Websites launched", value: "280+" },
      { label: "Avg. conversion rate lift post-redesign", value: "62%" },
    ],
    overview: [
      "Most website redesigns optimize for visual appeal first and performance as an afterthought, which is why so many agency-built sites need a separate speed and SEO fix within a year. We build the other way around: SEO architecture, Core Web Vitals and conversion structure are part of the brief from day one, not patched in later.",
      "Every site we build is mobile-first, accessible, and developed on modern, lightweight frameworks so it stays fast as content and traffic grow, rather than slowing down the moment real content is added.",
    ],
    benefits: [
      {
        title: "Built fast from the foundation up",
        description:
          "We use modern, lightweight frameworks with image optimization, code splitting and font optimization built in, targeting 95+ mobile PageSpeed scores at launch.",
      },
      {
        title: "SEO architecture from day one",
        description:
          "URL structure, internal linking, heading hierarchy and schema markup are planned before a single page is designed, not retrofitted after launch.",
      },
      {
        title: "Conversion-focused UX",
        description:
          "Every page is structured around a clear primary action, with strategically placed CTAs, trust signals and forms designed to reduce friction.",
      },
      {
        title: "Built to scale and maintain",
        description:
          "We hand over clean, documented code and, where applicable, an easy-to-use CMS so your team can update content without depending on a developer for every change.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Discovery & sitemap planning",
        description:
          "We map your business goals, target audience and SEO requirements into a complete sitemap and information architecture before any design work begins.",
      },
      {
        step: "02",
        title: "UX wireframes & design",
        description:
          "We design mobile-first wireframes and high-fidelity designs focused on conversion, then refine based on your feedback.",
      },
      {
        step: "03",
        title: "Development & SEO implementation",
        description:
          "The site is built on a modern framework with performance optimization, schema markup and technical SEO implemented as standard, not an add-on.",
      },
      {
        step: "04",
        title: "QA, testing & launch",
        description:
          "We test across devices and browsers, validate Core Web Vitals and accessibility, then manage a controlled launch with redirects mapped to protect existing rankings.",
      },
      {
        step: "05",
        title: "Post-launch support",
        description:
          "We monitor performance after launch and provide a support window to fix any issues that surface under real traffic.",
      },
    ],
    deliverables: [
      "Custom sitemap & information architecture",
      "Mobile-first UX/UI design",
      "Modern, fast front-end development",
      "On-page SEO & schema markup",
      "Core Web Vitals optimization",
      "Post-launch support & training",
    ],
    faqs: [
      {
        question: "What platform do you build websites on?",
        answer:
          "We typically build on modern, performance-first frameworks like Next.js for speed and SEO control, and recommend a CMS layer suited to your team's technical comfort and content needs.",
      },
      {
        question: "Will my new website rank as well as my old one?",
        answer:
          "We map and implement 301 redirects from every existing URL to its new equivalent and preserve your core SEO architecture during migration, so rankings are protected rather than reset.",
      },
      {
        question: "How long does a website project take?",
        answer:
          "A typical business website takes 5–8 weeks from discovery to launch, depending on page count, content readiness and the number of revision rounds.",
      },
      {
        question: "Do you provide ongoing website maintenance?",
        answer:
          "Yes, we offer maintenance plans covering updates, security monitoring, performance checks and minor content changes after launch.",
      },
    ],
    relatedSlugs: ["technical-seo", "seo-services", "google-ads-management"],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
