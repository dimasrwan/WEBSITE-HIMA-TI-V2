"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ORGANIZATION } from "@/data/organization";

gsap.registerPlugin(ScrollTrigger);

export function SpiritSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [mobileProgress, setMobileProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setReducedMotion(prefersReduced);
    if (prefersReduced) return;

    // Desktop (>= 1024px): Approved GSAP ScrollTrigger pinned scrub (unchanged)
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const stage = stageRef.current;
      if (!stage) return;

      const slides = gsap.utils.toArray<HTMLElement>(".spirit-moment", stage);
      if (slides.length < 3) return;

      gsap.set(slides[0], { autoAlpha: 1, y: 0 });
      gsap.set(slides.slice(1), { autoAlpha: 0, y: 36 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: "+=180%",
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            setActiveIdx(p < 0.34 ? 0 : p < 0.68 ? 1 : 2);
          },
        },
      });

      // Smooth scrub across all 3 official slogans
      tl.to(slides[0], { autoAlpha: 0, y: -32, duration: 0.3, ease: "power2.inOut" }, 0.22)
        .to(slides[1], { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" }, 0.3)
        .to(slides[1], { autoAlpha: 0, y: -32, duration: 0.3, ease: "power2.inOut" }, 0.66)
        .to(slides[2], { autoAlpha: 1, y: 0, duration: 0.3, ease: "power2.out" }, 0.74)
        .to({}, { duration: 0.26 });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    // Mobile & Tablet (< 1024px): Native sticky + rAF scroll-scrubbed transition
    // Compatible with Chrome Android & Safari iOS without address-bar pin jank
    let rafId = 0;
    const updateMobile = () => {
      if (window.innerWidth >= 1024) return;
      const track = mobileTrackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const p = Math.min(1, Math.max(0, -rect.top / scrollable));
      setMobileProgress(p);
      setMobileIdx(p < 0.34 ? 0 : p < 0.68 ? 1 : 2);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateMobile);
    };

    updateMobile();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      mm.revert();
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const alignments = [
    "items-start text-left",
    "items-center text-center",
    "items-end text-right",
  ];

  // Smooth continuous opacity + light vertical parallax per slide on mobile
  const getMobileSlideStyle = (idx: number): React.CSSProperties => {
    const center = idx === 0 ? 0.14 : idx === 1 ? 0.5 : 0.86;
    const dist = mobileProgress - center;
    const isActive = idx === mobileIdx;
    const yOffset = Math.max(-20, Math.min(20, -dist * 55));

    return {
      opacity: isActive ? 1 : 0,
      transform: `translate3d(0, ${isActive ? yOffset : dist > 0 ? -18 : 18}px, 0)`,
      pointerEvents: isActive ? "auto" : "none",
    };
  };

  return (
    <section className="relative bg-[#0E0E0E] text-[#F2F0EB]">
      {/* Desktop Pinned Stage (Unchanged) */}
      <div
        ref={stageRef}
        className="relative hidden h-screen w-full items-center overflow-hidden lg:flex"
      >
        <div className="editorial-container relative h-full w-full">
          {ORGANIZATION.slogans.map((slogan, idx) => (
            <div
              key={slogan.text}
              className={`spirit-moment absolute inset-0 flex flex-col justify-center px-[clamp(1.25rem,4vw,3.5rem)] ${alignments[idx]}`}
            >
              <div className="max-w-5xl space-y-5">
                <h2
                  className={`font-display text-[clamp(3.4rem,7vw,6.6rem)] font-semibold uppercase leading-[0.94] tracking-[-0.035em] ${
                    idx === 2 ? "text-[#F28E21]" : "text-[#F7931E]"
                  }`}
                >
                  {slogan.text}
                </h2>
                <p
                  className={`max-w-lg text-base leading-relaxed text-[#929292] ${
                    idx === 1 ? "mx-auto" : idx === 2 ? "ml-auto" : ""
                  }`}
                >
                  {slogan.sub}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Minimal active step indicator */}
        <div className="pointer-events-none absolute bottom-10 left-0 right-0">
          <div className="editorial-container flex items-center justify-between text-xs text-[#706C65]">
            <span>Semangat Kami</span>
            <span className="font-display text-[#F2F0EB]/70">
              0{activeIdx + 1} / 03
            </span>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Scroll-Driven Sticky Stage (< 1024px) */}
      {reducedMotion ? (
        <div className="editorial-container space-y-16 py-24 lg:hidden">
          {ORGANIZATION.slogans.map((slogan, idx) => (
            <div key={slogan.text} className="space-y-3">
              <h2
                className={`font-display text-4xl font-semibold uppercase leading-[0.96] tracking-[-0.03em] sm:text-5xl ${
                  idx === 2 ? "text-[#F28E21]" : "text-[#F7931E]"
                }`}
              >
                {slogan.text}
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-[#929292]">
                {slogan.sub}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div
          ref={mobileTrackRef}
          className="relative h-[210svh] lg:hidden"
        >
          <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden pt-24 pb-10">
            {/* Top Editorial Progress Header */}
            <div className="editorial-container space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#8A857C]">
                  Semangat Kami
                </span>
                <span className="font-display text-sm font-semibold tracking-[0.14em] text-[#F28E21]">
                  0{mobileIdx + 1}
                  <span className="text-[#706C65]"> / 03</span>
                </span>
              </div>
              <div className="h-[2px] w-full overflow-hidden bg-[#F2F0EB]/10">
                <div
                  className="h-full bg-[#F28E21] transition-[width] duration-150 ease-out"
                  style={{ width: `${Math.max(12, mobileProgress * 100)}%` }}
                />
              </div>
            </div>

            {/* Center Editorial Slogan Stage */}
            <div className="editorial-container relative flex-1">
              {ORGANIZATION.slogans.map((slogan, idx) => (
                <div
                  key={slogan.text}
                  style={getMobileSlideStyle(idx)}
                  className={`absolute inset-0 flex flex-col justify-center px-[clamp(1.25rem,4vw,3.5rem)] transition-[opacity,transform] duration-400 ease-out will-change-transform ${alignments[idx]}`}
                  aria-hidden={idx !== mobileIdx}
                >
                  <div className="w-full space-y-5">
                    <h2
                      className={`font-display text-[clamp(2.45rem,10.8vw,3.75rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em] ${
                        idx === 2 ? "text-[#F28E21]" : "text-[#F7931E]"
                      }`}
                    >
                      {slogan.text}
                    </h2>
                    <p
                      className={`max-w-[320px] text-[15px] leading-[1.65] text-[#C4C0B8] sm:max-w-md sm:text-base ${
                        idx === 1 ? "mx-auto" : idx === 2 ? "ml-auto" : ""
                      }`}
                    >
                      {slogan.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Minimal 3-Step Progress Indicator */}
            <div className="editorial-container flex items-center gap-2">
              {ORGANIZATION.slogans.map((s, idx) => (
                <span
                  key={s.text}
                  aria-hidden="true"
                  className={`h-[3px] transition-all duration-300 ${
                    idx === mobileIdx
                      ? "w-8 bg-[#F28E21]"
                      : "w-2 bg-[#F2F0EB]/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
