import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/page-intro";
import { ToolsGrid } from "@/components/sections/tools-grid";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Tools — Kalope Tech",
  description:
    "In-house software products built by Kalope Tech — AI-powered tools for proposals, automation, and more.",
};

export default function ToolsPage() {
  return (
    <>
      <PageIntro
        index="05"
        eyebrow="In-house tools"
        title={
          <>
            Software we built<br />
            <span className="italic text-ink-muted">because we needed it.</span>
          </>
        }
        subtitle="The products we ship to solve our own problems — and now yours. Free to try, built to last."
      />

      <ToolsGrid />

      <CTA />
    </>
  );
}
