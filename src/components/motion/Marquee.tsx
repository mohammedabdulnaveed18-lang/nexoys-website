import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";

/**
 * Keeps a marquee at a calm, constant speed (pixels per second) no matter how many
 * items it holds. A fixed duration made long strips race past.
 */
function useMarqueeSpeed(ref: RefObject<HTMLDivElement | null>, pxPerSecond: number) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const apply = () => {
      const oneLoop = el.scrollWidth / 2; // the track holds two identical halves
      if (oneLoop > 0) el.style.animationDuration = `${oneLoop / pxPerSecond}s`;
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref, pxPerSecond]);
}

/** A scrolling track. Children must be two identical halves. */
export function MarqueeTrack({
  children,
  reverse = false,
  speed = 45,
  className,
}: {
  children: ReactNode;
  reverse?: boolean;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useMarqueeSpeed(ref, speed);
  return (
    <div ref={ref} className={cn(reverse ? "marquee-reverse" : "marquee", className)}>
      {children}
    </div>
  );
}

export function Marquee({
  items,
  className,
  reverse = false,
  separator = "\u2726",
  speed = 45,
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
  separator?: string;
  speed?: number;
}) {
  const track = [...items, ...items, ...items, ...items];

  return (
    <div className={cn("overflow-hidden py-6 select-none", className)} aria-hidden>
      <MarqueeTrack reverse={reverse} speed={speed}>
        {[0, 1].map((groupIdx) => (
          <div
            key={groupIdx}
            className="flex shrink-0 items-center"
            aria-hidden={groupIdx === 1}
          >
            {track.map((item, i) => (
              <span
                key={`${groupIdx}-${i}`}
                className="flex shrink-0 items-center gap-10 pr-10 font-display text-3xl md:text-4xl"
              >
                {item}
                <span className="text-2xl text-gold md:text-3xl">{separator}</span>
              </span>
            ))}
          </div>
        ))}
      </MarqueeTrack>
    </div>
  );
}
