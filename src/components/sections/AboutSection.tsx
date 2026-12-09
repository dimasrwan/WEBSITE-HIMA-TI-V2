"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { ORGANIZATION } from "@/data/organization";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 32,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about-section"
      ref={sectionRef}
      className="bg-[#F2F0EB] py-16 text-[#101010] md:py-44"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-3">
            <ParallaxLayer offset={-20}>
              <p className="about-reveal text-sm font-medium text-[#706C65]">
                Tentang HIMA-TI
              </p>
            </ParallaxLayer>
          </div>

          <div className="space-y-5 lg:col-span-9 lg:space-y-16">
            {/* Mobile-only Balanced Copy */}
            <h2 className="about-reveal text-left font-display text-[17px] font-medium leading-[1.6] tracking-[-0.01em] text-[#101010] md:hidden">
              Didirikan pada {ORGANIZATION.foundedDate}, HIMA-TI hadir sebagai
              wadah bagi mahasiswa Teknologi Informasi untuk belajar,
              berkembang, dan berkolaborasi. Melalui berbagai kegiatan dan
              program organisasi, HIMA-TI mendorong pengembangan kemampuan
              akademik, <span className="text-[#D47312]">soft skill</span>,
              serta <span className="text-[#D47312]">hard skill</span>{" "}
              mahasiswa secara berkelanjutan.
            </h2>

            {/* Desktop Full Editorial Statement (Unchanged) */}
            <div className="hidden md:block">
              <ParallaxLayer offset={18}>
                <h2 className="about-reveal font-display text-[clamp(2.1rem,4.6vw,4.1rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#101010]">
                  Didirikan pada {ORGANIZATION.foundedDate}, HIMA-TI hadir
                  sebagai ruang tumbuh mahasiswa Teknologi Informasi dalam
                  mengembangkan{" "}
                  <span className="text-[#D47312]">soft skill</span> dan{" "}
                  <span className="text-[#D47312]">hard skill</span> secara
                  berkelanjutan.
                </h2>
              </ParallaxLayer>
            </div>

            <div className="about-reveal grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
              <p className="hidden text-base leading-relaxed text-[#4A4742] md:col-span-6 md:block">
                {ORGANIZATION.status} Berazaskan {ORGANIZATION.azas}, serta
                berlandaskan {ORGANIZATION.landasan}.
              </p>

              <div className="space-y-5 md:col-span-5 md:col-start-8 md:space-y-6">
                <p className="hidden text-sm leading-relaxed text-[#5C5852] md:block">
                  {ORGANIZATION.visi}
                </p>
                <Link
                  href="/about"
                  className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#101010] transition-colors hover:text-[#D47312] lg:min-h-0"
                >
                  <span className="border-b border-[#101010]/30 pb-0.5 group-hover:border-[#D47312]">
                    Baca selengkapnya
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
