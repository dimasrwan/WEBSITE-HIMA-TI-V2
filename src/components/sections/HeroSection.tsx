"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
});

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        yPercent: 108,
        opacity: 0,
        duration: 1.05,
        stagger: 0.09,
        ease: "power4.out",
      });
      gsap.from(".hero-fade", {
        y: 18,
        opacity: 0,
        duration: 0.95,
        delay: 0.32,
        stagger: 0.08,
        ease: "power3.out",
      });

      // Subtle multi-layer scroll parallax: typography & 3D logo move at different depths
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to(".hero-parallax-text", {
          y: -28,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
        gsap.to(".hero-parallax-logo", {
          y: 38,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#0E0E0E] pt-24 pb-12 lg:min-h-screen lg:pt-24 lg:pb-14"
    >
      <div className="editorial-container relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,58fr)_minmax(0,42fr)] lg:gap-4">
        {/* Editorial Typography — Centered on Mobile, Left-Aligned on Desktop */}
        <div className="hero-parallax-text order-2 min-w-0 text-center lg:order-1 lg:text-left">
          <h1 className="font-display text-[clamp(2.8rem,11.6vw,4.1rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-[#F2F0EB] lg:text-[clamp(2.8rem,6.1vw,6.1rem)]">
            <span className="block overflow-hidden py-[0.02em]">
              <span className="hero-line block">HIMPUNAN</span>
            </span>
            <span className="block overflow-hidden py-[0.02em]">
              <span className="hero-line block text-[#F2F0EB]/85 lg:pl-[2.5vw]">
                MAHASISWA
              </span>
            </span>
            <span className="block overflow-hidden py-[0.02em]">
              <span className="hero-line block">TEKNOLOGI</span>
            </span>
            <span className="block overflow-hidden py-[0.02em]">
              <span className="hero-line block text-[#F28E21]">
                INFORMASI<span className="text-[#F2F0EB]">.</span>
              </span>
            </span>
          </h1>

          <p className="hero-fade mx-auto mt-5 max-w-[300px] text-center text-sm leading-relaxed text-[#B5B2AC] md:text-base lg:mx-0 lg:mt-8 lg:max-w-md lg:border-l lg:border-[#F28E21]/50 lg:pl-5 lg:text-left">
            Ruang untuk berkarya, berkolaborasi, dan berinovasi melalui
            teknologi.
          </p>
        </div>

        {/* Official 3D HIMA-TI Logo — Centered Top on Mobile, Right on Desktop */}
        <div className="hero-parallax-logo order-1 relative h-[245px] w-full sm:h-[295px] lg:order-2 lg:h-[520px]">
          <HeroCanvas />
        </div>
      </div>
    </section>
  );
}
