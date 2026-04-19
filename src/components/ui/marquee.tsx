import { cn } from "@/lib/utils";

export function Marquee({
  items,
  className,
  speed = "normal",
}: {
  items: string[];
  className?: string;
  speed?: "normal" | "slow";
}) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        className={cn(
          "flex min-w-max whitespace-nowrap",
          speed === "slow" ? "animate-marquee-slow" : "animate-marquee"
        )}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-8 pr-8 font-display text-6xl font-medium tracking-tight md:text-8xl"
          >
            <span>{item}</span>
            <span aria-hidden className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
