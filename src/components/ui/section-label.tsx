import { cn } from "@/lib/utils";

export function SectionLabel({
  index,
  children,
  className,
}: {
  index?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted",
        className
      )}
    >
      <span className="inline-block h-1.5 w-1.5 bg-accent" />
      {index && <span className="text-ink-faint">[{index}]</span>}
      <span>{children}</span>
    </div>
  );
}
