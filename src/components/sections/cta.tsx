import Link from "next/link";

export function CTA() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-ink text-bg">
      <div className="absolute inset-0 opacity-20 bg-grid" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, var(--accent) 0%, transparent 60%)" }}
      />

      <div className="relative mx-auto max-w-[1440px] px-6 py-28 md:px-10 md:py-40">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-bg/60">
              [ Ready when you are ]
            </p>
            <h2 className="mt-6 font-display text-6xl font-semibold leading-[0.9] tracking-[-0.04em] md:text-[7.5rem]">
              Let's build <br />
              <span className="italic text-accent">something real.</span>
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9 md:pt-14">
            <p className="text-lg leading-relaxed text-bg/70">
              Tell us about your project. We'll reply within one business day with
              honest thoughts and next steps.
            </p>
            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/contact"
                className="group inline-flex h-14 items-center justify-between border border-bg bg-bg px-6 text-[15px] font-medium text-ink transition-colors hover:bg-accent hover:text-accent-ink hover:border-accent"
              >
                Start a project
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <a
                href="mailto:kalopetechservices@gmail.com"
                className="group inline-flex h-14 items-center justify-between border border-bg/30 px-6 text-[15px] font-medium text-bg transition-colors hover:border-bg"
              >
                kalopetechservices@gmail.com
                <span className="transition-transform group-hover:translate-x-1">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
