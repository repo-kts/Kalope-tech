import { Button } from "@/components/ui/button";
import { ContactModalTrigger } from "@/components/ui/contact-modal";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-bg bg-noise">
      {/* Grid backdrop */}
      <div className="absolute inset-0 bg-grid mask-radial opacity-70" aria-hidden />

      {/* Accent orb */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/4 h-[500px] w-[500px] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--accent) 0%, transparent 60%)" }}
      />

      <div className="relative mx-auto max-w-[1440px] px-6 pb-24 pt-24 md:px-10 md:pb-40 md:pt-36">
        {/* Top meta row */}
        <div className="flex flex-col gap-4 border-b border-line pb-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
            <span className="inline-block h-1.5 w-1.5 animate-blink bg-accent" />
            <span>[ 01 / Index ] — Est. 2026 · Patna, IN</span>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">
            Now accepting Q3 briefs
          </p>
        </div>

        {/* Hero headline */}
        <div className="grid grid-cols-1 gap-10 pt-14 md:grid-cols-12 md:pt-20">
          <div className="md:col-span-10">
            <h1
              className="font-display text-[clamp(3rem,10vw,10.5rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-ink animate-rise"
              style={{ animationDelay: "100ms" }}
            >
              Empowering <br />
              innovation <br className="hidden md:block" />
              through{" "}
              <span className="relative inline-block">
                <span className="relative z-10 italic text-accent-ink bg-accent px-3 pr-6">
                  technology
                </span>
                <span
                  aria-hidden
                  className="absolute -right-2 top-0 z-0 inline-block h-full w-2 bg-accent animate-blink"
                />
              </span>
              .
            </h1>
          </div>

          <div
            className="md:col-span-10 md:col-start-3 animate-rise"
            style={{ animationDelay: "250ms" }}
          >
            <p className="max-w-xl text-lg leading-relaxed text-ink-muted md:text-xl">
              Kalope Tech is a product-engineering studio building{" "}
              <span className="text-ink">web, mobile, and AI-powered software</span>{" "}
              for founders and teams who refuse to ship mediocre work.
            </p>

            <div
              className="mt-10 flex flex-col gap-3 sm:flex-row animate-rise"
              style={{ animationDelay: "400ms" }}
            >
              <ContactModalTrigger className="group inline-flex h-12 items-center justify-center gap-2 border border-ink bg-ink px-6 text-[14px] font-medium text-bg transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink">
                <span>Get started</span>
                <span className="inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </ContactModalTrigger>
              <Button href="/services" variant="secondary">
                Explore services
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom stats strip */}
        <div
          className="mt-20 grid grid-cols-2 gap-px border border-line bg-line md:mt-28 md:grid-cols-4 animate-reveal"
          style={{ animationDelay: "600ms" }}
        >
          {[
            { k: "Projects shipped", v: "70+" },
            { k: "Avg. perf. score", v: "98" },
            { k: "Client retention", v: "94%" },
            { k: "Team across", v: "7 tz" },
          ].map((stat) => (
            <div key={stat.k} className="bg-bg p-6 md:p-8">
              <p className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
                {stat.k}
              </p>
              <p className="mt-2 font-display text-4xl font-semibold tracking-tight md:text-5xl">
                {stat.v}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
