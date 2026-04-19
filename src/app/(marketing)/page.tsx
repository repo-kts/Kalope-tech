import { Hero } from "@/components/sections/hero";
import { Ticker } from "@/components/sections/ticker";
import { ServicesGrid } from "@/components/sections/services-grid";
import { AboutPreview } from "@/components/sections/about-preview";
import { PortfolioGrid } from "@/components/sections/portfolio-grid";
import { Testimonials } from "@/components/sections/testimonials";
import { CTA } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <ServicesGrid />
      <AboutPreview />
      <PortfolioGrid limit={3} />
      <Testimonials />
      <CTA />
    </>
  );
}
