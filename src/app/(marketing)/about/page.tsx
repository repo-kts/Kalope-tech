import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/page-intro";
import { SectionLabel } from "@/components/ui/section-label";
import { CTA } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "About — Kalope Tech",
  description:
    "A studio that thinks in systems. Senior engineers, designers, and product people building software that lasts.",
};

const VALUES = [
  {
    idx: "A",
    title: "Quality over speed (until you can have both)",
    body:
      "We'd rather ship less, later, than ship something fragile. Craft compounds.",
  },
  {
    idx: "B",
    title: "Small teams, senior people",
    body:
      "No pyramids, no proxies. The people you meet are the people writing the code.",
  },
  {
    idx: "C",
    title: "Transparent process",
    body:
      "Weekly demos, public task boards, and direct Slack channels. You see everything.",
  },
  {
    idx: "D",
    title: "Design and engineering are one thing",
    body:
      "We refuse to treat them as separate departments handing files across a wall.",
  },
];

const TIMELINE = [
  { year: "2023", event: "Founded in Bengaluru with three people and one working laptop." },
  { year: "2024", event: "Grew to 14. Shipped 22 projects across fintech, health, and commerce." },
  { year: "2025", event: "Opened AI practice. Delivered the first LLM-powered production apps." },
  { year: "2026", event: "28 people, 5 countries. Now booking Q3 briefs." },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        index="01"
        eyebrow="About Kalope"
        title={
          <>
            We build software that <span className="italic text-ink-muted">ages well</span>.
          </>
        }
        subtitle="Kalope Tech is a senior product-engineering studio. We partner with founders and in-house teams to ship web, mobile, and AI-powered products — built to last, built to scale."
      />

      {/* Mission / Vision */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 md:grid-cols-2">
          <div className="border-r-0 border-b border-line p-10 md:border-b-0 md:border-r md:p-20">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
              [ Mission ]
            </p>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-[1] tracking-tight md:text-6xl">
              Deliver scalable,<br />
              innovative tech<br />
              solutions.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-ink-muted">
              We help ambitious teams build software that actually ships — and keeps shipping
              long after launch.
            </p>
          </div>
          <div className="p-10 md:p-20">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
              [ Vision ]
            </p>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-[1] tracking-tight md:text-6xl">
              Become a <span className="italic text-accent">global</span><br />
              benchmark in<br />
              digital transformation.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-ink-muted">
              One meticulously engineered product at a time — no shortcuts, no demo-ware.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-line bg-bg">
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <SectionLabel index="02">Values</SectionLabel>
              <h2 className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
                What we stand for.
              </h2>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <div className="divide-y divide-line border-y border-line">
                {VALUES.map((v) => (
                  <div key={v.title} className="py-10">
                    <div className="flex items-start gap-6">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                        {v.idx}
                      </span>
                      <div className="flex-1">
                        <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                          {v.title}
                        </h3>
                        <p className="mt-3 leading-relaxed text-ink-muted">
                          {v.body}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36">
          <SectionLabel index="03">Timeline</SectionLabel>
          <h2 className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
            How we got here.
          </h2>

          <div className="mt-16 grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-4">
            {TIMELINE.map((t, i) => (
              <div key={t.year} className="bg-surface p-8 md:p-10">
                <div className="flex items-center gap-3">
                  <span className="inline-block h-1.5 w-1.5 bg-accent" />
                  <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                    [ 0{i + 1} ]
                  </span>
                </div>
                <p className="mt-6 font-display text-5xl font-semibold tracking-tight md:text-6xl">
                  {t.year}
                </p>
                <p className="mt-4 leading-relaxed text-ink-muted">{t.event}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
