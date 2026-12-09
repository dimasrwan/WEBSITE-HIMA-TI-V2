"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxLayerProps {
  children: React.ReactNode;
  /** Vertical travel in pixels from entering bottom to leaving top (e.g. -24 or 28). */
  offset?: number;
  className?: string;
}

/**
 * Lightweight GPU-accelerated (translate3d) parallax layer powered by GSAP ScrollTrigger.
 * Automatically disabled on prefers-reduced-motion and mobile screens (< 768px).
 */
export function ParallaxLayer({
  children,
  offset = 24,
  className = "",
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      gsap.fromTo(
        el,
        { y: -offset * 0.5 },
        {
          y: offset * 0.5,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    });

    return () => mm.revert();
  }, [offset]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
