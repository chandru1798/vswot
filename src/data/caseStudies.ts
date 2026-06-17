export interface CaseStudy {
  slug: string;
  client: string;
  industry: string;
  service: string;
  challenge: string;
  solution: string;
  results: { label: string; value: string }[];
  summary: string;
  duration: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "meridian-hospitals-seo-growth",
    client: "Meridian Hospitals Group",
    industry: "Healthcare",
    service: "SEO Services",
    duration: "9 months",
    summary:
      "A multi-specialty hospital chain struggling with low organic visibility for high-value specialty searches partnered with VSWOT to rebuild its SEO foundation and content strategy.",
    challenge:
      "Meridian had strong brand recognition offline but ranked beyond page two for almost every specialty and symptom-related search term, losing patient enquiries to smaller, better-optimized competitors.",
    solution:
      "We ran a full technical and content audit, rebuilt the site's information architecture around specialty and symptom-led search intent, and launched a structured content and digital PR program targeting medically reviewed, answer-first content.",
    results: [
      { label: "Organic appointment bookings", value: "+184%" },
      { label: "Page 1 keyword rankings", value: "2,300+" },
      { label: "Organic traffic growth", value: "+212%" },
    ],
  },
  {
    slug: "bluepeak-industrial-google-ads",
    client: "Bluepeak Industrial Supplies",
    industry: "Manufacturing",
    service: "Google Ads Management",
    duration: "6 months",
    summary:
      "A B2B industrial parts supplier needed a more efficient way to generate qualified RFQs after years of inconsistent, poorly tracked ad spend across two prior agencies.",
    challenge:
      "Conversion tracking was misconfigured, attributing form fills that weren't genuine RFQs, which meant every prior optimization decision had been made on flawed data.",
    solution:
      "We rebuilt conversion tracking with proper RFQ-qualification logic, restructured campaigns around buyer-intent keyword clusters, and introduced weekly search term mining to eliminate wasted spend.",
    results: [
      { label: "Qualified RFQ volume", value: "3.4x" },
      { label: "Cost per qualified lead", value: "-46%" },
      { label: "Wasted ad spend eliminated", value: "₹9.2L" },
    ],
  },
  {
    slug: "crestwood-school-admissions",
    client: "Crestwood International School",
    industry: "Education",
    service: "Google Ads & Local SEO",
    duration: "1 admission cycle",
    summary:
      "An international school needed to fill a new academic year's admission seats faster and at a lower cost than the previous cycle's agency-run campaigns.",
    challenge:
      "Prior campaigns spent heavily in the first month of the admission window, leaving the budget exhausted before the final, highest-intent decision window for parents.",
    solution:
      "We restructured budget pacing around the actual admissions decision timeline, layered in Local SEO and Google Business Profile optimization for nearby parent searches, and introduced retargeting for parents who had visited the enquiry page without converting.",
    results: [
      { label: "Cost per admission enquiry", value: "-41%" },
      { label: "Total qualified enquiries", value: "+118%" },
      { label: "Seats filled before deadline", value: "100%" },
    ],
  },
  {
    slug: "skyline-realty-local-seo",
    client: "Skyline Realty Developers",
    industry: "Real Estate",
    service: "Local SEO Services",
    duration: "8 months",
    summary:
      "A real estate developer with multiple ongoing project launches needed each project to rank independently in local map pack results without cannibalizing other listings.",
    challenge:
      "Each new project launch competed for visibility against the developer's own older project pages, splitting authority and confusing both search engines and prospective buyers.",
    solution:
      "We built a dedicated, schema-rich location and project page structure for every active development, paired with individual Google Business Profiles and a structured review generation program for each site office.",
    results: [
      { label: "Site visit requests from Maps", value: "+92%" },
      { label: "Map pack visibility (avg.)", value: "+183%" },
      { label: "Cost per site visit", value: "-37%" },
    ],
  },
  {
    slug: "spice-trail-multi-location",
    client: "The Spice Trail Restaurant Group",
    industry: "Local Business",
    service: "Local SEO Services",
    duration: "12 months",
    summary:
      "A five-location restaurant group needed consistent Google Business Profile management and review growth across every branch after years of inconsistent, self-managed listings.",
    challenge:
      "Inconsistent NAP data across directories and stale, mismanaged Google profiles meant several branches weren't appearing in local pack results at all for core dinner-time searches.",
    solution:
      "We audited and corrected citations across 40+ directories, rebuilt every Google Business Profile to current guidelines, and implemented an automated, branch-specific review request workflow.",
    results: [
      { label: "Walk-ins attributed to Google", value: "+76%" },
      { label: "Average review rating (group)", value: "4.8/5" },
      { label: "New reviews generated", value: "1,400+" },
    ],
  },
  {
    slug: "northbridge-finserve-geo-aeo",
    client: "Northbridge FinServe",
    industry: "Financial Services",
    service: "GEO/AEO Optimization",
    duration: "5 months",
    summary:
      "A financial services brand wanted to be cited as a trusted source as more of its prospective customers began researching financial decisions through AI chat tools instead of traditional search.",
    challenge:
      "Competitors with weaker traditional SEO were being cited more often in AI Overviews and ChatGPT responses, because their content was structured in a directly answerable, well-corroborated format.",
    solution:
      "We restructured priority content into an answer-first format, strengthened entity and schema signals, and ran a targeted citation-building program across finance publications and comparison platforms.",
    results: [
      { label: "AI search citation increase", value: "+168%" },
      { label: "Answer-ready pages published", value: "85" },
      { label: "Branded AI mentions tracked monthly", value: "240+" },
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
