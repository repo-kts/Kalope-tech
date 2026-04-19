import { SectionLabel } from "./section-label";

export function PageIntro({
  index,
  eyebrow,
  title,
  subtitle,
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-bg bg-noise">
      <div className="absolute inset-0 bg-grid mask-radial opacity-50" aria-hidden />
      <div className="relative mx-auto max-w-[1440px] px-6 pb-20 pt-24 md:px-10 md:pb-28 md:pt-36">
        <SectionLabel index={index}>{eyebrow}</SectionLabel>
        <h1 className="mt-8 max-w-5xl font-display text-6xl font-semibold leading-[0.9] tracking-[-0.04em] md:text-[8rem]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-muted md:text-xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
