"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function JoinSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".cta-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex items-center overflow-hidden bg-[#F28E21] pt-20 pb-24 text-[#101010] sm:py-24 lg:block lg:py-36"
    >
      {/* Subtle Bottom-Right Typographic Watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 right-3 select-none font-display text-[4.25rem] font-bold leading-none tracking-[-0.05em] text-[#101010]/[0.08] sm:text-[6rem] lg:-bottom-6 lg:right-10 lg:text-[clamp(4.5rem,14vw,11.5rem)] lg:text-[#101010]/[0.07]"
      >
        HIMA-TI
      </span>

      <div className="editorial-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
          {/* Left Column (60%): Balanced 3-Line Headline */}
          <h2 className="cta-reveal font-display text-[clamp(2.35rem,10vw,3.2rem)] font-semibold uppercase leading-[0.96] tracking-[-0.03em] text-[#101010] lg:text-[clamp(2.4rem,5.2vw,4.8rem)] lg:leading-[0.95]">
            GAGASANMU.
            <br />
            LANGKAH KITA
            <br />
            SELANJUTNYA.
          </h2>

          {/* Right Column (40%): Description + CTA Button */}
          <div className="cta-reveal space-y-6 lg:space-y-8 lg:pl-4">
            <p className="max-w-[310px] text-[15px] leading-[1.65] text-[#101010]/85 sm:max-w-md lg:text-lg">
              Setiap perubahan besar berawal dari sebuah gagasan. Mari berkarya,
              berkolaborasi, dan berkembang bersama HIMA-TI.
            </p>

            <div>
              <Link
                href="/about"
                className="group inline-flex min-h-[48px] items-center gap-3 bg-[#101010] px-7 py-3.5 text-sm font-medium text-[#F2F0EB] transition-colors duration-200 hover:bg-[#1E1E1E] lg:px-8 lg:py-4"
              >
                <span>Kenali HIMA-TI</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
