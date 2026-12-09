"use client";

import { useEffect, useRef, useState } from "react";
import { ORGANIZATION } from "@/data/organization";

type ElementKey = "i" | "t" | "fold" | "curve" | "color";

const ELEMENT_KEYS: ElementKey[] = ["i", "t", "fold", "curve", "color"];

function OfficialLogoHighlighted({ activeKey }: { activeKey: ElementKey }) {
  const getOpacity = (part: "i" | "t" | "fold" | "wordmark") => {
    if (activeKey === "curve" || activeKey === "color") return 1;
    if (activeKey === "i") return part === "i" ? 1 : 0.16;
    if (activeKey === "t") return part === "t" ? 1 : 0.16;
    if (activeKey === "fold") return part === "fold" ? 1 : 0.18;
    return 1;
  };

  return (
    <svg
      width="823"
      height="942"
      viewBox="0 0 823 942"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full select-none drop-shadow-[0_24px_60px_rgba(242,142,33,0.16)]"
      role="img"
      aria-label="Logo Resmi HIMA-TI"
    >
      {/* T — Top Beam */}
      <path
        d="M232.334 0H822.194V155C822.194 197.526 787.72 232 745.194 232H0L232.334 0Z"
        fill="#F28E21"
        className="transition-opacity duration-500 ease-out"
        style={{ opacity: getOpacity("t") }}
      />
      {/* T — Vertical Pillar */}
      <path
        d="M385 226.5H617V640C617 684.183 581.183 720 537 720H385V226.5Z"
        fill="#F28E21"
        className="transition-opacity duration-500 ease-out"
        style={{ opacity: getOpacity("t") }}
      />
      {/* I — Vertical Pillar */}
      <path
        d="M232 232H0V640C0 684.183 35.8172 720 80 720H232V232Z"
        fill="#F6AB39"
        className="transition-opacity duration-500 ease-out"
        style={{ opacity: getOpacity("i") }}
      />
      {/* Sudut Lipatan (Fold) */}
      <path
        d="M232 261V232H0L232 261Z"
        fill="#A46028"
        className="transition-opacity duration-500 ease-out"
        style={{ opacity: getOpacity("fold") }}
      />
      {/* Wordmark HIMA-TI */}
      <g
        className="transition-opacity duration-500 ease-out"
        style={{ opacity: getOpacity("wordmark") }}
      >
        <path
          d="M1.60696 941.361V771.639H29.715V842.231H98.3759V771.639H126.484V941.361H98.3759V866.048H29.715V941.361H1.60696Z"
          fill="#F28E21"
        />
        <path
          d="M164.462 941.361V771.639H192.785V941.361H164.462Z"
          fill="#F28E21"
        />
        <path
          d="M230.548 941.361V771.639H265.093L294.918 850.599C297.063 856.464 299.781 864.475 303.071 874.631C306.361 884.644 308.507 891.152 309.508 894.156H310.366C317.519 873.415 322.597 858.896 325.601 850.599L354.781 771.639H389.756V941.361H361.862V864.332C361.862 851.458 362.863 834.006 364.866 811.978H364.008L351.778 848.025L320.666 931.705H299.638L268.955 848.025L256.296 811.763H255.223C257.512 832.361 258.656 849.884 258.656 864.332V941.361H230.548Z"
          fill="#F28E21"
        />
        <path
          d="M459.275 876.562H509.912L495.536 832.576C494.535 829.429 493.391 825.924 492.103 822.062C490.959 818.2 489.672 813.98 488.241 809.403C486.954 804.682 485.952 801.178 485.237 798.889H483.95C483.521 800.32 480.088 811.549 473.651 832.576L459.275 876.562ZM407.779 941.361L469.145 771.639H500.257L561.408 941.361H531.369L517.422 899.306H451.765L437.818 941.361H407.779Z"
          fill="#F28E21"
        />
        <path
          d="M567.689 897.468V878.694H635.511V897.468H567.689Z"
          fill="#F28E21"
        />
        <path
          d="M644.879 795.885V771.639H771.043V795.885H722.122V941.361H693.799V795.885H644.879Z"
          fill="#F28E21"
        />
        <path
          d="M792.07 941.361V771.639H820.393V941.361H792.07Z"
          fill="#F28E21"
        />
      </g>
    </svg>
  );
}

/**
 * Immersive Logo Showcase — Scroll-Driven Full-Viewport Chapter Experience.
 * Uses native sticky + rAF scroll progress (no scroll-locking, zero conflict with Lenis/GSAP).
 */
export function InteractiveLogoPhilosophy() {
  const trackRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const total = ORGANIZATION.logoPhilosophy.length;

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setReducedMotion(prefersReduced);

    let rafId = 0;

    const update = () => {
      const isDesktop = window.innerWidth >= 1024;
      const track = isDesktop ? trackRef.current : mobileTrackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;

      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      setProgress(raw);

      const idx = Math.min(total - 1, Math.floor(raw * total));
      setActiveIdx(idx);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [total]);

  const activeKey = ELEMENT_KEYS[activeIdx];

  return (
    <>
      {/* DESKTOP: Immersive Sticky Full-Viewport Chapter Showcase */}
      <div ref={trackRef} className="relative hidden h-[420vh] lg:block">
        <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden py-16">
          {/* Subtle Ambient Glow */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-[140px]"
            style={{
              background:
                "radial-gradient(circle, rgba(242,142,33,0.55) 0%, rgba(17,17,17,0) 70%)",
            }}
            aria-hidden="true"
          />

          {/* Top Bar */}
          <div className="editorial-container relative z-10 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-[#8A857C]">
            <span>Filosofi Logo HIMA-TI</span>
            <span className="font-display text-[#F28E21]">
              0{activeIdx + 1} / 0{total}
            </span>
          </div>

          {/* Center Immersive Stage */}
          <div className="editorial-container relative z-10 my-auto grid grid-cols-12 items-center gap-12">
            {/* Monumental Watermark Chapter Number with Subtle Parallax */}
            <span
              className="pointer-events-none absolute -top-16 left-6 font-display text-[15rem] font-bold leading-none tracking-[-0.06em] text-[#F2F0EB]/[0.035] select-none transition-transform duration-500 ease-out"
              style={{ transform: `translate3d(0, ${(0.5 - progress) * 40}px, 0)` }}
              aria-hidden="true"
            >
              0{activeIdx + 1}
            </span>

            {/* Left/Center: Active Chapter Editorial Copy (Only 1 visible at a time) */}
            <div className="relative col-span-7 min-h-[280px]">
              {ORGANIZATION.logoPhilosophy.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div
                    key={item.element}
                    className={`absolute inset-0 flex flex-col justify-center space-y-5 transition-all duration-500 ease-out ${
                      isActive
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none translate-y-5 opacity-0"
                    }`}
                    aria-hidden={!isActive}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-display text-xl font-semibold text-[#F28E21]">
                        0{idx + 1}
                      </span>
                      <span className="h-[1px] w-10 bg-[#F28E21]/50" />
                      <span className="text-xs uppercase tracking-[0.22em] text-[#929292]">
                        {item.meaning}
                      </span>
                    </div>

                    <h3 className="font-display text-[clamp(2.6rem,4.8vw,4.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.03em] text-[#F2F0EB]">
                      {item.element}
                    </h3>

                    <p className="max-w-xl text-base leading-relaxed text-[#B5B2AC] md:text-lg">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Right: Highlighted Official Logo Focal Visual */}
            <div className="col-span-5 flex flex-col items-center justify-center">
              <div
                className="w-full max-w-[300px] transition-transform duration-500 ease-out"
                style={{ transform: `translate3d(0, ${(progress - 0.5) * -28}px, 0)` }}
              >
                <OfficialLogoHighlighted activeKey={activeKey} />
              </div>
            </div>
          </div>

          {/* Bottom Minimalist Horizontal Progress Bar */}
          <div className="editorial-container relative z-10 space-y-3">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#787570]">
              <span>{ORGANIZATION.logoPhilosophy[activeIdx].element}</span>
              <span>Gulir untuk melanjutkan</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden bg-[#F2F0EB]/12">
              <div
                className="h-full bg-[#F28E21] transition-[width] duration-200 ease-out"
                style={{ width: `${Math.max(8, progress * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET: Scroll-Driven Sticky Immersive Logo Showcase (< 1024px) */}
      {reducedMotion ? (
        <div className="editorial-container space-y-20 py-20 lg:hidden">
          {ORGANIZATION.logoPhilosophy.map((item, idx) => (
            <article
              key={item.element}
              className="space-y-8 border-t border-[#F2F0EB]/10 pt-12 first:border-t-0 first:pt-0"
            >
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em]">
                <span className="font-display text-[#F28E21]">
                  0{idx + 1} / 0{total}
                </span>
                <span className="text-[#8A857C]">{item.meaning}</span>
              </div>

              <div className="mx-auto max-w-[200px]">
                <OfficialLogoHighlighted activeKey={ELEMENT_KEYS[idx]} />
              </div>

              <div className="space-y-3">
                <h3 className="font-display text-3xl font-bold uppercase tracking-[-0.02em] text-[#F2F0EB]">
                  {item.element}
                </h3>
                <p className="text-sm leading-relaxed text-[#B5B2AC]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div ref={mobileTrackRef} className="relative h-[340svh] lg:hidden">
          <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden pt-24 pb-12">
            {/* Top Progress Header */}
            <div className="editorial-container space-y-2.5">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#8A857C]">
                <span>Filosofi Logo HIMA-TI</span>
                <span className="font-display font-semibold text-[#F28E21]">
                  0{activeIdx + 1} / 0{total}
                </span>
              </div>
              <div className="h-[2px] w-full overflow-hidden bg-[#F2F0EB]/12">
                <div
                  className="h-full bg-[#F28E21] transition-[width] duration-150 ease-out"
                  style={{ width: `${Math.max(10, progress * 100)}%` }}
                />
              </div>
            </div>

            {/* Center Stage: Official SVG Logo + Active Chapter Copy tightly grouped */}
            <div className="my-auto flex flex-col gap-8 sm:gap-9">
              <div className="editorial-container relative z-10 flex flex-col items-center justify-center">
                <div
                  className="w-full max-w-[165px] transition-transform duration-500 ease-out sm:max-w-[200px]"
                  style={{
                    transform: `translate3d(0, ${(0.5 - progress) * 14}px, 0) scale(${
                      0.97 + Math.sin(progress * Math.PI) * 0.05
                    })`,
                  }}
                >
                  <OfficialLogoHighlighted activeKey={activeKey} />
                </div>
              </div>

              {/* Active Chapter Copy (1 at a time with smooth crossfade) */}
              <div className="editorial-container relative min-h-[180px] sm:min-h-[175px]">
                {/* Giant decorative chapter numeral on the right behind mobile copy */}
                <span
                  className="pointer-events-none absolute -top-10 right-[clamp(1rem,3vw,2.5rem)] z-0 font-display text-[clamp(8.5rem,34vw,11.5rem)] font-bold leading-none tracking-[-0.06em] text-[#F2F0EB]/[0.04] select-none transition-transform duration-500 ease-out"
                  style={{
                    transform: `translate3d(0, ${(0.5 - progress) * 20}px, 0)`,
                  }}
                  aria-hidden="true"
                >
                  0{activeIdx + 1}
                </span>

                {ORGANIZATION.logoPhilosophy.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <div
                      key={item.element}
                      className={`absolute inset-x-[clamp(1.25rem,4vw,3.5rem)] top-0 z-10 space-y-2.5 transition-all duration-500 ease-out ${
                        isActive
                          ? "pointer-events-auto translate-y-0 opacity-100"
                          : "pointer-events-none translate-y-4 opacity-0"
                      }`}
                      aria-hidden={!isActive}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-display text-sm font-semibold text-[#F28E21]">
                          0{idx + 1}
                        </span>
                        <span className="h-[1px] w-6 bg-[#F28E21]/50" />
                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#929292]">
                          {item.meaning}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold uppercase leading-tight tracking-[-0.02em] text-[#F2F0EB] sm:text-3xl">
                        {item.element}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#B5B2AC] sm:text-base">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
