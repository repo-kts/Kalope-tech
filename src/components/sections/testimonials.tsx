import { SectionLabel } from "@/components/ui/section-label";
import { testimonials, clientLogos } from "@/data/testimonials";

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${n} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={i < n ? "text-accent" : "text-ink-faint"}
          aria-hidden
        >
          ★
        </span>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="relative border-b border-line bg-surface">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36">
        <SectionLabel index="05">What clients say</SectionLabel>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="font-display text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
              Trusted by teams<br />
              who <span className="italic text-ink-muted">care about craft.</span>
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:pt-4">
            <p className="text-lg leading-relaxed text-ink-muted">
              We're fortunate to work with leaders who sweat details, challenge us, and
              push toward work we're both proud of.
            </p>
          </div>
        </div>

        {/* Testimonials grid */}
        <div className="mt-16 grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between gap-10 bg-surface p-8 md:p-12"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                    [ 0{i + 1} ]
                  </span>
                  <Stars n={t.rating} />
                </div>
                <blockquote className="mt-6">
                  <p className="font-display text-2xl font-medium leading-snug tracking-tight text-ink md:text-[28px]">
                    <span className="text-accent">"</span>
                    {t.quote}
                    <span className="text-accent">"</span>
                  </p>
                </blockquote>
              </div>
              <figcaption className="flex items-baseline gap-3 border-t border-line pt-6">
                <div className="flex-1">
                  <p className="font-display text-base font-semibold">{t.name}</p>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                    {t.role} · {t.company}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Client logos */}
        <div className="mt-20 border-y border-line py-10">
          <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
            [ Trusted by ]
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-12 gap-y-6">
            {clientLogos.map((logo) => (
              <span
                key={logo}
                className="font-display text-2xl font-semibold tracking-tight text-ink-muted transition-colors hover:text-ink"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
