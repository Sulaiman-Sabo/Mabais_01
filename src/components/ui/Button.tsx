import Link from "next/link";
import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  type?: "button" | "submit";
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

const styles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-brand-600 text-white hover:bg-brand-700 focus-visible:ring-brand-300",
  secondary: "bg-accent-500 text-ink-900 hover:bg-accent-700 hover:text-white focus-visible:ring-accent-300",
  ghost: "bg-white/10 text-ink-900 hover:bg-brand-100 focus-visible:ring-brand-300"
};

export function Button({
  children,
  href,
  type = "button",
  variant = "primary",
  className = ""
}: ButtonProps) {
  const base = `inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${styles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={base}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={base}>
      {children}
    </button>
  );
}
