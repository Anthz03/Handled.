import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "light" | "outline-light";
  className?: string;
};

// Pills with a trailing arrow that turns on hover; no shadows, no tilt.
const styles = {
  primary: "bg-signal text-ink hover:bg-ink hover:text-paper [.on-dark_&]:hover:bg-paper [.on-dark_&]:hover:text-ink",
  secondary: "border border-current/20 text-navy hover:border-ink hover:bg-ink hover:text-paper",
  ghost: "px-0! text-navy underline decoration-current/30 underline-offset-[6px] hover:decoration-current",
  light: "bg-paper text-ink hover:bg-signal",
  "outline-light": "border border-paper/25 text-paper hover:border-paper hover:bg-paper hover:text-ink",
};

export function Button({ href, children, variant = "primary", className = "" }: Props) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-sm font-semibold transition-colors duration-500 ease-[var(--ease-bounce)] active:scale-[0.98] ${styles[variant]} ${className}`}
    >
      {children}
      {variant !== "ghost" && <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-[var(--ease-bounce)] group-hover:rotate-45" aria-hidden="true" />}
    </Link>
  );
}
