export interface Testimonial {
  name: string;
  role: string;
  company: string;
  industry: string;
  quote: string;
  rating: number;
  result: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Anjali Rao",
    role: "Marketing Director",
    company: "Meridian Hospitals Group",
    industry: "Healthcare",
    quote:
      "VSWOT rebuilt our SEO from the ground up and finally gave us reporting we could take to leadership. Organic appointment bookings nearly tripled within nine months.",
    rating: 5,
    result: "+184% organic appointment bookings",
  },
  {
    name: "Karthik Subramaniam",
    role: "Founder & CEO",
    company: "Bluepeak Industrial Supplies",
    industry: "Manufacturing",
    quote:
      "We'd burned through two agencies before VSWOT. The difference was accountability — every month we saw exactly which keywords moved and what it did to our quote requests.",
    rating: 5,
    result: "3.4x increase in qualified RFQs",
  },
  {
    name: "Deepa Menon",
    role: "Admissions Head",
    company: "Crestwood International School",
    industry: "Education",
    quote:
      "Their Google Ads team rebuilt our entire admission funnel before the new academic season. Cost per enquiry dropped by more than a third while volume went up.",
    rating: 5,
    result: "41% lower cost per admission enquiry",
  },
  {
    name: "Rohit Malhotra",
    role: "VP Sales",
    company: "Skyline Realty Developers",
    industry: "Real Estate",
    quote:
      "The Local SEO and Google Business Profile work alone changed our site-visit numbers. We now consistently appear in the map pack for every project location we list.",
    rating: 5,
    result: "+92% site visit requests from Maps",
  },
  {
    name: "Priya Nair",
    role: "Owner",
    company: "The Spice Trail Restaurant Group",
    industry: "Local Business",
    quote:
      "As a five-location restaurant brand, keeping every Google profile and listing consistent felt impossible until VSWOT took it over. Walk-ins from search are up across every branch.",
    rating: 5,
    result: "+76% walk-ins attributed to Google",
  },
  {
    name: "Vikram Desai",
    role: "Head of Growth",
    company: "Northbridge FinServe",
    industry: "Financial Services",
    quote:
      "They were one of the first agencies to bring real GEO/AEO strategy to the table, not just SEO with a new label. We're now consistently cited in AI Overviews for our category.",
    rating: 5,
    result: "168% increase in AI search citations",
  },
];
