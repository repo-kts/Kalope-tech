import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/page-intro";
import { PortfolioShowroom } from "@/components/sections/portfolio-showroom";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Work — Kalope Tech",
  description: "Selected recent projects shipped with the Kalope Tech studio.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageIntro
        index="03"
        eyebrow="Selected work"
        title={
          <>
            Work that <span className="italic text-ink-muted">shipped</span>.
          </>
        }
        subtitle="A selection of recent engagements. For commercial-in-confidence briefs or further detail, reach out — happy to share."
      />
      <PortfolioShowroom />
      <CTA />
    </>
  );
}
