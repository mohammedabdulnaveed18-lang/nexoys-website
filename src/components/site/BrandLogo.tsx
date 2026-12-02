import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function BrandLogo({
  tagline,
  size = "header",
}: {
  tagline?: string | null;
  size?: "header" | "footer";
}) {
  const isFooter = size === "footer";
  const [spinCount, setSpinCount] = useState(0);

  return (
    <Link
      to="/"
      onMouseEnter={() => setSpinCount((c) => c + 1)}
      onTouchStart={() => setSpinCount((c) => c + 1)}
      className="group inline-flex shrink-0 items-center gap-2.5 sm:gap-3 focus-visible:outline-none"
      aria-label="Nexoys home"
    >
      <img
        src="/nexoys-mark.svg"
        alt=""
        width={48}
        height={48}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        style={{ transform: `rotate(${spinCount * 360}deg)` }}
        className={cn(
          "shrink-0 rounded-full object-contain transition-transform duration-700 ease-out group-hover:rotate-[360deg] group-active:rotate-[360deg]",
          isFooter ? "h-12 w-12" : "h-9 w-9 sm:h-11 sm:w-11",
        )}
      />
      <span className="flex flex-col items-start justify-center leading-none">
        <img
          src="/nexoys-logo.png"
          alt="Nexoys"
          width={210}
          height={45}
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className={cn(
            "w-auto select-none object-contain",
            isFooter ? "h-9 sm:h-11" : "h-7 sm:h-9",
          )}
        />
        {tagline && (
          <span className="mt-1 pl-0.5 font-mono text-[0.5rem] font-medium uppercase tracking-[0.2em] text-night-foreground/85 sm:text-[0.58rem] sm:tracking-[0.22em]">
            {tagline}
          </span>
        )}
      </span>
    </Link>
  );
}
