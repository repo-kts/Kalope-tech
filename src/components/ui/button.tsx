import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

interface Props {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-bg border-ink hover:bg-accent hover:text-accent-ink hover:border-accent",
  secondary:
    "bg-transparent text-ink border-ink hover:bg-ink hover:text-bg",
  ghost:
    "bg-transparent text-ink border-transparent hover:border-line",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button",
  onClick,
}: Props) {
  const base =
    "group inline-flex h-12 items-center justify-center gap-2 border px-6 text-[14px] font-medium transition-colors";
  const cls = cn(base, variants[variant], className);
  const content = (
    <>
      <span>{children}</span>
      <span className="inline-block transition-transform group-hover:translate-x-1">
        →
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cls}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {content}
    </button>
  );
}
