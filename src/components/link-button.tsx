import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type LinkButtonProps = {
  href: string;
  label: string;
  hint: string;
  icon: ReactNode;
  variant?: "primary" | "outline";
};

export function LinkButton({ href, label, hint, icon, variant = "outline" }: LinkButtonProps) {
  const primary = variant === "primary";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (abre em nova aba)`}
      className={cn(
        "group grid min-h-16 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl px-4 py-3 transition duration-300 ease-out outline-hidden focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.985]",
        primary
          ? "bg-linear-to-b from-primary-glow to-primary text-primary-foreground shadow-glow hover:brightness-105 active:brightness-95"
          : "border border-border bg-card bg-card-depth text-foreground shadow-card hover:border-primary/40 active:border-primary/60",
      )}
    >
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-xl",
          primary ? "bg-primary-foreground/10" : "bg-accent text-primary",
        )}
      >
        {icon}
      </span>
      <span className="min-w-0 text-left">
        <span className="block truncate text-base font-semibold">{label}</span>
        <span
          className={cn(
            "block truncate text-sm",
            primary ? "text-primary-foreground/80" : "text-muted-foreground",
          )}
        >
          {hint}
        </span>
      </span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-5 shrink-0 opacity-70 transition duration-300 ease-out group-hover:opacity-100 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
      />
    </a>
  );
}
