import Link from "next/link";
import { SectionLabel } from "@/components/ui/section-label";
import { services } from "@/data/services";
import { ServiceIcon } from "@/components/ui/service-icon";

export function ServicesGrid() {
  return (
    <section id="services" className="relative border-b border-line bg-bg">
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-36">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5">
            <SectionLabel index="02">What we do</SectionLabel>
            <h2 className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
              Six disciplines.<br />
              <span className="text-ink-muted">One studio.</span>
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7 md:pt-6">
            <p className="text-lg leading-relaxed text-ink-muted">
              We bring design, engineering, and systems thinking under one roof — so the
              seams never show. Every engagement is small, senior, and deeply hands-on.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.id}
              href={`/services#${s.id}`}
              className="group relative flex flex-col justify-between gap-10 overflow-hidden bg-bg p-8 transition-colors hover:bg-surface md:p-10"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center border border-line bg-surface text-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-ink">
                  <ServiceIcon id={s.id} />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                  [{s.idx}]
                </span>
              </div>

              <div>
                <h3 className="font-display text-3xl font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
                  {s.tagline}
                </p>
                <div className="mt-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                  <span className="h-px flex-1 bg-line group-hover:bg-ink transition-colors" />
                  <span className="transition-transform group-hover:-translate-x-1">
                    Explore
                  </span>
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
