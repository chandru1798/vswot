import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { Hero } from "@/components/sections/home/Hero";
import { SignalBar } from "@/components/sections/home/SignalBar";
import { ServicesOverview } from "@/components/sections/home/ServicesOverview";
import { WhyChooseUs } from "@/components/sections/home/WhyChooseUs";
import { Process } from "@/components/sections/home/Process";
import { Industries } from "@/components/sections/home/Industries";
import { CaseStudiesPreview } from "@/components/sections/home/CaseStudiesPreview";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { FAQ } from "@/components/sections/home/FAQ";
import { ContactForm } from "@/components/sections/home/ContactForm";

export const metadata: Metadata = buildMetadata({
  title: "VSWOT Digital Marketing Services | SEO, Google Ads & GEO Agency",
  description:
    "VSWOT helps healthcare, education, manufacturing, real estate and local businesses grow with SEO, Local SEO, GEO/AEO optimization, Google Ads, social media and website development.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <SignalBar />
      <ServicesOverview />
      <WhyChooseUs />
      <Process />
      <Industries />
      <CaseStudiesPreview />
      <Testimonials />
      <FAQ />
      <ContactForm />
    </>
  );
}
