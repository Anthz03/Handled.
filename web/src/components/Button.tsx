import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "light" | "outline-light";
  className?: string;
};

// Square plates with a trailing arrow that turns on hover; the fill crosses on the menu's diagonal.
const styles = {
  primary: "cut-fill text-paper [--b1:var(--color-ink)] [--b2:var(--color-sand)] hover:text-ink [.on-dark_&]:text-ink [.on-dark_&]:[--b1:var(--color-sand)] [.on-dark_&]:[--b2:var(--color-paper)]",
  secondary: "cut-fill border border-ink/20 text-navy [--b1:transparent] [--b2:var(--color-ink)] hover:border-ink hover:text-paper",
  ghost: "px-0! text-navy underline decoration-current/30 underline-offset-[6px] hover:decoration-current",
  light: "bg-paper text-ink hover:bg-sand",
  "outline-light": "cut-fill border border-paper/25 text-paper [--b1:transparent] [--b2:var(--color-paper)] hover:border-paper hover:text-ink",
};

export function Button({ href, children, variant = "primary", className = "" }: Props) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-2xl px-6 text-sm font-semibold active:scale-[0.98] ${styles[variant]} ${className}`}
    >
      {children}
      {variant !== "ghost" && <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-[var(--ease-bounce)] group-hover:rotate-45" aria-hidden="true" />}
    </Link>
  );
}
