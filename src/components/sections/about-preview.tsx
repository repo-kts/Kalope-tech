import { SectionLabel } from "@/components/ui/section-label";
import { Button } from "@/components/ui/button";

const PILLARS = [
  {
    idx: "A",
    title: "Quality",
    body:
      "Senior teams, rigorous reviews, and relentless attention to craft. We ship software we're proud to put our name on.",
  },
  {
    idx: "B",
    title: "Speed",
    body:
      "Small, focused squads and modern tooling let us move from brief to production in weeks — not quarters.",
  },
  {
    idx: "C",
    title: "Reliability",
    body:
      "Observable, well-tested, thoroughly documented systems. Your software should feel inevitable — not fragile.",
  },
];

export function AboutPreview() {
  return (
    <section className="relative border-b border-line bg-surface">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Left column — About */}
          <div className="md:col-span-5">
            <SectionLabel index="03">About us</SectionLabel>
            <h2 className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
              A studio that<br />
              <span className="italic text-ink-muted">thinks</span> in systems.
            </h2>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-muted">
              Kalope Tech is a small, senior team of engineers, designers, and product people.
              We partner with founders and in-house teams to build software that actually ships —
              and actually lasts.
            </p>

            <div className="mt-10 space-y-6">
              <div className="border-l-2 border-accent pl-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                  Mission
                </p>
                <p className="mt-2 text-[15px] leading-relaxed">
                  Deliver scalable, innovative tech solutions that help our clients move faster
                  without compromising on craft.
                </p>
              </div>
              <div className="border-l-2 border-line pl-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                  Vision
                </p>
                <p className="mt-2 text-[15px] leading-relaxed">
                  To become a global benchmark for digital transformation — one meticulously
                  engineered product at a time.
                </p>
              </div>
            </div>

            <div className="mt-10">
              <Button href="/about" variant="secondary">
                More about us
              </Button>
            </div>
          </div>

          {/* Right column — Pillars */}
          <div className="md:col-span-6 md:col-start-7">
            <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
              [ Why choose us ]
            </p>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {PILLARS.map((p) => (
                <article
                  key={p.title}
                  className="group flex items-start gap-6 py-10"
                >
                  <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                    {p.idx}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                      {p.body}
                    </p>
                  </div>
                  <span className="font-mono text-ink-faint transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
