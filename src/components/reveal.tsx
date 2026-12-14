import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay, in ms, of the entry animation for content already on screen at load. */
  delay?: number;
};

/**
 * Fades content in. Content on screen at load uses a CSS entry animation; content below the
 * fold waits until it scrolls into view. Without JS or with reduced motion it is simply visible.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"initial" | "waiting" | "revealed">("initial");

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      element.getBoundingClientRect().top < window.innerHeight
    ) {
      return undefined;
    }
    setPhase("waiting");
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setPhase("revealed");
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={phase === "initial" ? { animationDelay: `${delay}ms` } : undefined}
      className={cn(
        phase === "initial" && "motion-safe:animate-rise",
        phase === "waiting" && "translate-y-3 opacity-0",
        phase === "revealed" && "translate-y-0 opacity-100 transition duration-700 ease-out",
        className,
      )}
    >
      {children}
    </div>
  );
}
