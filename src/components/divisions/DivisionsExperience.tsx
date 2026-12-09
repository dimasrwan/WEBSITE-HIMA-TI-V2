"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { DIVISIONS } from "@/data/divisions";

gsap.registerPlugin(ScrollTrigger);

const THEMES = [
  { bg: "bg-[#F2F0EB]", text: "text-[#101010]", muted: "text-[#5C5852]", accent: "text-[#D47312]", num: "text-[#101010]/10 group-hover:text-[#D47312]" },
  { bg: "bg-[#0E0E0E]", text: "text-[#F2F0EB]", muted: "text-[#929292]", accent: "text-[#F28E21]", num: "text-[#F2F0EB]/10 group-hover:text-[#F28E21]" },
  { bg: "bg-[#151515]", text: "text-[#F2F0EB]", muted: "text-[#929292]", accent: "text-[#F28E21]", num: "text-[#F2F0EB]/10 group-hover:text-[#F28E21]" },
  { bg: "bg-[#EAE6DF]", text: "text-[#101010]", muted: "text-[#5C5852]", accent: "text-[#D47312]", num: "text-[#101010]/10 group-hover:text-[#D47312]" },
  { bg: "bg-[#0E0E0E]", text: "text-[#F2F0EB]", muted: "text-[#929292]", accent: "text-[#F28E21]", num: "text-[#F2F0EB]/10 group-hover:text-[#F28E21]" },
  { bg: "bg-[#F2F0EB]", text: "text-[#101010]", muted: "text-[#5C5852]", accent: "text-[#D47312]", num: "text-[#101010]/10 group-hover:text-[#D47312]" },
];

export function DivisionsExperience() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".div-hero-in", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".div-chapter").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* OPENING SECTION — FLUID ASYMMETRIC EDITORIAL HERO (#0B0B0B) */}
      <section className="flex items-start bg-[#0B0B0B] pt-24 pb-12 text-[#F3F1EC] lg:min-h-[100svh] lg:items-center lg:pb-16">
        <div className="editorial-container">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Left: Expressive Offset Headline */}
            <div className="space-y-3 lg:col-span-7 lg:space-y-4">
              <p className="div-hero-in text-[11px] uppercase tracking-[0.22em] text-[#8A857C] lg:text-xs">
                Divisi HIMA-TI &mdash; 2026 / 2027
              </p>

              <h1 className="font-display text-[clamp(2.35rem,10.5vw,3.25rem)] font-bold uppercase leading-[1.03] tracking-[-0.035em] lg:text-[clamp(2.9rem,6.8vw,6.2rem)] lg:leading-[1.02]">
                <span className="div-hero-in block text-[#F3F1EC]">
                  ENAM DIVISI.
                </span>
                <span className="div-hero-in mt-1 block pl-[2.5vw] text-[#F3F1EC] lg:pl-[4.5vw]">
                  <span className="font-light italic tracking-[-0.02em] text-[#D8D4CC]">
                    SATU
                  </span>{" "}
                  <span className="text-[#F28E21]">TUJUAN.</span>
                </span>
              </h1>
            </div>

            {/* Right: Naturally Offset Description with Subtle Orange Accent */}
            <div className="div-hero-in lg:col-span-5 lg:mt-28 lg:pl-6">
              <p className="max-w-[34ch] border-l border-[#F28E21]/70 pl-4 text-sm leading-[1.7] text-[#B5B2AC] md:text-base lg:ml-auto lg:max-w-sm lg:pl-5 lg:leading-[1.75]">
                Enam ruang gerak yang menjadi wadah mahasiswa Teknologi
                Informasi untuk berkolaborasi, mengembangkan potensi, dan
                berkontribusi bersama HIMA-TI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SIX DIVISION SHOWCASE — Varied Editorial Chapters */}
      {DIVISIONS.map((div, idx) => {
        const theme = THEMES[idx % THEMES.length];
        const isReversed = idx % 2 === 1;
        const isCentered = idx === 2;

        return (
          <section
            key={div.id}
            id={div.id}
            className={`group ${theme.bg} ${theme.text} py-14 transition-colors md:py-36`}
          >
            <div className="editorial-container div-chapter">
              {isCentered ? (
                /* Centered Monumental Composition on Desktop (03 Multimedia), Consistent Editorial Left on Mobile */
                <div className="mx-auto max-w-4xl space-y-6 text-left lg:space-y-10 lg:text-center">
                  <span
                    className={`block font-display text-[clamp(4.25rem,18vw,5.5rem)] font-bold leading-none tracking-[-0.05em] transition-colors duration-500 lg:text-[clamp(5rem,12vw,9rem)] ${theme.num}`}
                  >
                    {div.number}
                  </span>
                  <div className="space-y-2.5 lg:space-y-4">
                    <p
                      className={`text-xs font-medium uppercase tracking-[0.16em] lg:text-sm lg:normal-case lg:tracking-normal ${theme.accent}`}
                    >
                      {div.focus}
                    </p>
                    <h2 className="font-display text-[clamp(1.9rem,8vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.03em] lg:text-[clamp(2.4rem,5.5vw,4.6rem)] lg:leading-[1.02]">
                      {div.name}
                    </h2>
                    <p
                      className={`max-w-2xl text-[15px] leading-[1.7] md:text-lg lg:mx-auto ${theme.muted}`}
                    >
                      {div.description}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-x-5 gap-y-4 border-t border-current/10 pt-5 text-sm lg:flex lg:flex-wrap lg:items-center lg:justify-center lg:gap-x-12 lg:gap-y-4 lg:border-t-0 lg:pt-4">
                    <div className="min-w-0">
                      <p
                        className={`text-[11px] uppercase tracking-[0.12em] lg:text-xs lg:normal-case lg:tracking-normal ${theme.muted}`}
                      >
                        Ketua Divisi
                      </p>
                      <p className="mt-1 font-medium leading-snug">
                        {div.chair}
                      </p>
                    </div>
                    <div className="min-w-0">
                      <p
                        className={`text-[11px] uppercase tracking-[0.12em] lg:text-xs lg:normal-case lg:tracking-normal ${theme.muted}`}
                      >
                        Wakil Ketua Divisi
                      </p>
                      <p className="mt-1 font-medium leading-snug">
                        {div.viceChair}
                      </p>
                    </div>
                    <div className="col-span-2 pt-1 lg:col-span-1 lg:pt-0">
                      <p
                        className={`text-[11px] uppercase tracking-[0.12em] lg:text-xs lg:normal-case lg:tracking-normal ${theme.muted}`}
                      >
                        Pengurus
                      </p>
                      <p className="mt-1 font-medium">
                        {div.memberCount} orang
                      </p>
                    </div>
                  </div>
                  <div className="pt-1 lg:pt-2">
                    <Link
                      href={`/organization?division=${div.id}`}
                      className={`group/cta inline-flex min-h-[44px] items-center gap-2 border-b border-current/30 pb-1 text-sm font-medium transition-all duration-200 hover:border-current hover:opacity-85 active:scale-[0.98] lg:min-h-0 lg:border-b-0 lg:pb-0 ${theme.accent}`}
                    >
                      <span>Lihat Anggota Divisi</span>
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </div>
              ) : (
                /* Asymmetric Split Composition (Alternating Left / Right) */
                <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-12">
                  <div
                    className={`lg:col-span-4 ${
                      isReversed ? "lg:order-2 lg:text-right" : "lg:order-1"
                    }`}
                  >
                    <span
                      className={`block font-display text-[clamp(4.25rem,18vw,5.5rem)] font-bold leading-none tracking-[-0.06em] transition-all duration-500 group-hover:translate-x-1 lg:text-[clamp(5.5rem,13vw,10.5rem)] ${theme.num}`}
                    >
                      {div.number}
                    </span>
                  </div>

                  <div
                    className={`space-y-6 lg:col-span-8 lg:space-y-8 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    {div.id === "kewirausahaan" ? (
                      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
                        <div className="min-w-0 space-y-2.5 lg:space-y-4">
                          <p
                            className={`text-xs font-medium uppercase tracking-[0.16em] lg:text-sm lg:normal-case lg:tracking-normal ${theme.accent}`}
                          >
                            {div.focus}
                          </p>
                          <h2 className="font-display text-[clamp(1.9rem,8vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.03em] lg:text-[clamp(2.2rem,5vw,4.2rem)] lg:leading-[1.04]">
                            {div.name}
                          </h2>
                          <p
                            className={`max-w-xl text-[15px] leading-[1.7] md:text-lg ${theme.muted}`}
                          >
                            {div.description}
                          </p>
                        </div>

                        <div className="shrink-0">
                          <Image
                            src="/images/logo-kwu.png"
                            alt="Logo Resmi Divisi Kewirausahaan HIMA-TI"
                            width={1656}
                            height={1395}
                            className="h-auto w-28 select-none object-contain sm:w-40 lg:w-[176px]"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2.5 lg:space-y-4">
                        <p
                          className={`text-xs font-medium uppercase tracking-[0.16em] lg:text-sm lg:normal-case lg:tracking-normal ${theme.accent}`}
                        >
                          {div.focus}
                        </p>
                        <h2 className="font-display text-[clamp(1.9rem,8vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.03em] lg:text-[clamp(2.2rem,5vw,4.2rem)] lg:leading-[1.04]">
                          {div.name}
                        </h2>
                        <p
                          className={`max-w-2xl text-[15px] leading-[1.7] md:text-lg ${theme.muted}`}
                        >
                          {div.description}
                        </p>
                      </div>
                    )}

                    <div className="flex flex-col items-start gap-6 border-t border-current/10 pt-5 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-8 lg:border-t-0 lg:pt-4">
                      <div className="grid w-full grid-cols-2 gap-x-5 gap-y-4 text-sm lg:flex lg:w-auto lg:flex-wrap lg:gap-x-10 lg:gap-y-4">
                        <div className="min-w-0">
                          <p
                            className={`text-[11px] uppercase tracking-[0.12em] lg:text-xs lg:normal-case lg:tracking-normal ${theme.muted}`}
                          >
                            Ketua Divisi
                          </p>
                          <p className="mt-1 font-medium leading-snug">
                            {div.chair}
                          </p>
                        </div>
                        <div className="min-w-0">
                          <p
                            className={`text-[11px] uppercase tracking-[0.12em] lg:text-xs lg:normal-case lg:tracking-normal ${theme.muted}`}
                          >
                            Wakil Ketua Divisi
                          </p>
                          <p className="mt-1 font-medium leading-snug">
                            {div.viceChair}
                          </p>
                        </div>
                        <div className="col-span-2 pt-1 lg:col-span-1 lg:pt-0">
                          <p
                            className={`text-[11px] uppercase tracking-[0.12em] lg:text-xs lg:normal-case lg:tracking-normal ${theme.muted}`}
                          >
                            Pengurus
                          </p>
                          <p className="mt-1 font-medium">
                            {div.memberCount} orang
                          </p>
                        </div>
                      </div>

                      <Link
                        href={`/organization?division=${div.id}`}
                        className={`group/cta inline-flex min-h-[44px] items-center gap-2 border-b border-current/30 pb-1 text-sm font-medium transition-all duration-200 hover:border-current hover:opacity-85 active:scale-[0.98] lg:min-h-0 lg:border-b-0 lg:pb-0 ${theme.accent}`}
                      >
                        <span>Lihat Anggota Divisi</span>
                        <ArrowUpRight
                          size={16}
                          className="transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
