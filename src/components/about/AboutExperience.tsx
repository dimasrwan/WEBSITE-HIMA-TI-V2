"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { InteractiveLogoPhilosophy } from "@/components/about/InteractiveLogoPhilosophy";
import { ORGANIZATION } from "@/data/organization";

gsap.registerPlugin(ScrollTrigger);

const FOUNDATIONS = [
  {
    num: "01",
    label: "Asas Organisasi",
    value: ORGANIZATION.azas,
    ref: "Anggaran Dasar Pasal 4",
  },
  {
    num: "02",
    label: "Landasan",
    value: ORGANIZATION.landasan,
    ref: "Anggaran Dasar Pasal 5",
  },
  {
    num: "03",
    label: "Kekuasaan Tertinggi",
    value: "Musyawarah Besar (MUBES)",
    ref: "Anggaran Dasar Pasal 10",
  },
];

export function AboutExperience() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-hero-in", {
        y: 44,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".about-scroll-reveal").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* CHAPTER 1 — OPENING: EDITORIAL MONOGRAPH LAYOUT (Deep Black #0B0B0B) */}
      <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#0B0B0B] pt-24 pb-12 text-[#F2F0EB] md:block md:min-h-0 md:pt-40 md:pb-32">
        <div className="editorial-container">
          {/* Monumental Founding Year Typographic Anchor */}
          <div className="about-hero-in flex flex-col justify-between gap-3 border-b border-[#F2F0EB]/12 pb-7 md:flex-row md:items-end md:gap-4 md:pb-10">
            <span className="self-end text-right font-display text-[clamp(4.4rem,22vw,6.2rem)] font-bold leading-[0.82] tracking-[-0.06em] text-[#F2F0EB]/[0.1] select-none md:self-auto md:text-left md:text-[clamp(5.5rem,17vw,14rem)] md:leading-[0.8]">
              2018
            </span>
            <div className="space-y-0.5 md:space-y-1 md:text-right">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8A857C] md:text-xs md:tracking-[0.22em]">
                Didirikan pada
              </p>
              <p className="font-display text-xl font-semibold tracking-tight text-[#F28E21] md:text-3xl">
                13 SEPTEMBER 2018
              </p>
              <p className="text-xs leading-snug text-[#8A857C]">
                {ORGANIZATION.faculty} &mdash; {ORGANIZATION.university}
              </p>
            </div>
          </div>

          {/* Lower Editorial Identity Block — Left-Aligned on Mobile, Centered on Desktop */}
          <div className="mx-auto flex flex-col items-start justify-center py-10 text-left md:items-center md:py-24 md:text-center">
            <h1 className="about-hero-in max-w-5xl font-display text-[clamp(2rem,8.4vw,2.7rem)] font-semibold uppercase leading-[1.04] tracking-[-0.03em] text-[#F2F0EB] md:mx-auto md:text-[clamp(2.2rem,5.4vw,4.8rem)] md:leading-[0.98]">
              IDENTITAS, VISI &amp;{" "}
              <span className="text-[#F28E21]">FILOSOFI.</span>
            </h1>
            <p className="about-hero-in mt-5 max-w-[38ch] text-left text-[15px] leading-[1.65] text-[#B5B2AC] sm:max-w-[56ch] md:mx-auto md:mt-8 md:max-w-[800px] md:text-center md:text-lg md:leading-relaxed">
              {ORGANIZATION.fullName} ({ORGANIZATION.shortName}) adalah{" "}
              {ORGANIZATION.status.charAt(0).toLowerCase() +
                ORGANIZATION.status.slice(1)}
            </p>
          </div>
        </div>
      </section>

      {/* CHAPTER 2 — LANDASAN ORGANISASI (Warm Off-White) */}
      <section className="bg-[#F2F0EB] py-16 text-[#101010] md:py-40">
        <div className="editorial-container">
          <div className="mb-10 max-w-2xl space-y-2.5 md:mb-16 md:space-y-3">
            <p className="text-sm text-[#706C65]">Landasan Organisasi</p>
            <h2 className="font-display text-[1.95rem] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[2.15rem] md:text-[clamp(2.2rem,4.5vw,3.8rem)] md:leading-[1.05]">
              Fondasi nilai dan tata kelola himpunan.
            </h2>
          </div>

          <div className="divide-y divide-[#101010]/12 border-y border-[#101010]/12 lg:space-y-16 lg:divide-y-0 lg:border-y-0">
            {FOUNDATIONS.map((item, idx) => (
              <div
                key={item.num}
                className={`about-scroll-reveal grid grid-cols-1 items-baseline gap-2.5 py-6 lg:grid-cols-12 lg:gap-6 lg:py-0 ${
                  idx === 1 ? "lg:pl-16" : idx === 2 ? "lg:pl-32" : ""
                }`}
              >
                <div className="flex items-baseline gap-2.5 lg:col-span-4 lg:gap-5">
                  <span className="font-display text-lg font-semibold text-[#D47312] lg:text-2xl">
                    {item.num}
                  </span>
                  <span
                    className="text-xs text-[#101010]/30 lg:hidden"
                    aria-hidden="true"
                  >
                    &mdash;
                  </span>
                  <span className="text-sm font-medium text-[#6B675F]">
                    {item.label}
                  </span>
                </div>
                <div className="space-y-1.5 lg:col-span-8 lg:space-y-2">
                  <p className="font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-[#101010] sm:text-[1.75rem] md:text-5xl md:leading-tight">
                    {item.value}
                  </p>
                  <p className="text-xs text-[#78746C]">{item.ref}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 3A — VISI ORGANISASI (Centered Dark Charcoal) */}
      <section className="bg-[#121212] py-28 text-[#F2F0EB] md:py-40">
        <div className="editorial-container">
          <div className="about-scroll-reveal mx-auto flex max-w-4xl flex-col items-center text-center">
            <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#8A857C]">
              Visi Organisasi
            </p>
            <blockquote className="font-display text-[clamp(1.85rem,4vw,3.5rem)] font-medium leading-[1.15] tracking-[-0.025em] text-[#F2F0EB]">
              &ldquo;Menjadi Himpunan yang mampu{" "}
              <span className="text-[#F28E21]">berdaya saing tinggi</span> dan
              unggul dalam pengembangan{" "}
              <span className="text-[#F28E21]">Softskill</span> dan{" "}
              <span className="text-[#F28E21]">Hardskill</span> Mahasiswa
              Program Studi Teknologi Informasi Fakultas Sains dan Teknologi UIN
              Ar-Raniry Banda Aceh.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      {/* CHAPTER 3B — MISI ORGANISASI (Editorial Split Layout 40:60 — Same #121212 as Visi) */}
      <section className="border-t border-[#F2F0EB]/10 bg-[#121212] py-20 text-[#F2F0EB] md:py-28">
        <div className="editorial-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
            {/* Left Column (40%): Label + Bold Commanding Heading */}
            <div className="about-scroll-reveal space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8A857C]">
                Misi Organisasi
              </p>
              <h2 className="font-display text-[clamp(2.4rem,4.8vw,4.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em] text-[#F2F0EB]">
                EMPAT ARAH
                <br />
                GERAK.
                <br />
                SATU <span className="text-[#F28E21]">TUJUAN.</span>
              </h2>
            </div>

            {/* Right Column (60%): Four Editorial Mission Rows */}
            <ol className="divide-y divide-[#F2F0EB]/12 border-y border-[#F2F0EB]/12">
              {ORGANIZATION.misi.map((misi, idx) => (
                <li
                  key={misi}
                  className="about-scroll-reveal group flex items-baseline gap-5 py-7 transition-colors duration-300 sm:gap-8 md:py-8"
                >
                  <span className="w-12 shrink-0 font-display text-3xl font-bold tracking-[-0.03em] text-[#F28E21] sm:w-16 sm:text-4xl">
                    0{idx + 1}
                  </span>
                  <p className="text-base leading-relaxed text-[#D6D3CC] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#F2F0EB] sm:text-lg">
                    {misi}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* CHAPTER 4 — FILOSOFI LOGO: IMMERSIVE LOGO SHOWCASE (Deep Charcoal #111111) */}
      <section className="border-t border-[#F2F0EB]/10 bg-[#111111] text-[#F2F0EB]">
        <InteractiveLogoPhilosophy />
      </section>
    </div>
  );
}
