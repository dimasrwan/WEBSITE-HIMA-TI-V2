"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Mail } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { ORGANIZATION } from "@/data/organization";

gsap.registerPlugin(ScrollTrigger);

const MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Fakultas+Sains+dan+Teknologi+UIN+Ar-Raniry+Banda+Aceh";
const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Fakultas+Sains+dan+Teknologi+UIN+Ar-Raniry+Banda+Aceh&t=&z=16&ie=UTF8&iwloc=&output=embed";

export function ContactExperience() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".contact-hero-in", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".contact-reveal").forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* CHAPTER 1 — MINIMALIST SWISS EDITORIAL HERO (Pure Black #0B0B0B) */}
      <section className="flex min-h-screen items-center justify-center bg-[#0B0B0B] pt-24 pb-16 text-[#F2F0EB]">
        <div className="editorial-container flex flex-col items-center">
          <h1 className="text-center font-display text-[clamp(2.8rem,7.8vw,6.8rem)] font-bold uppercase leading-[0.94] tracking-[-0.035em] text-[#F2F0EB]">
            <span className="contact-hero-in block">ADA IDE?</span>
            <span className="contact-hero-in block font-light italic tracking-[-0.02em] text-[#C8C4BC]">
              ADA RENCANA?
            </span>
            <span className="contact-hero-in block">MARI KITA</span>
            <span className="contact-hero-in block text-[#F28E21]">
              WUJUDKAN.
            </span>
          </h1>
          <div
            className="contact-hero-in mt-12 h-[1px] w-14 bg-[#F2F0EB]/25"
            aria-hidden="true"
          />
        </div>
      </section>

      {/* CHAPTER 2 — EDITORIAL CONTACT INFORMATION (Warm Off-White) */}
      <section className="bg-[#F2F0EB] py-14 text-[#101010] md:py-40">
        <div className="editorial-container space-y-8 md:space-y-20">
          {/* Large Email */}
          <div className="contact-reveal space-y-1.5 md:space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] text-[#706C65] md:text-sm md:normal-case md:tracking-normal">
              Email Resmi
            </p>
            <a
              href={`mailto:${ORGANIZATION.contact.email}`}
              className="group inline-flex min-h-[44px] items-center gap-2 break-all py-1 font-display text-[clamp(1.2rem,5.2vw,1.65rem)] font-medium leading-tight tracking-[-0.025em] text-[#101010] transition-colors hover:text-[#D47312] md:flex-wrap md:gap-4 md:text-[clamp(1.7rem,4.8vw,4.4rem)] md:leading-none md:tracking-[-0.03em]"
            >
              <span className="border-b-2 border-transparent pb-0.5 transition-colors group-hover:border-[#D47312] md:pb-1">
                {ORGANIZATION.contact.email}
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 md:h-8 md:w-8" />
            </a>
          </div>

          {/* Large Phone */}
          <div className="contact-reveal space-y-1.5 md:space-y-3 lg:pl-20">
            <p className="text-xs uppercase tracking-[0.14em] text-[#706C65] md:text-sm md:normal-case md:tracking-normal">
              Telepon / WhatsApp
            </p>
            <a
              href={ORGANIZATION.contact.phoneHref}
              className="group inline-flex min-h-[44px] items-center gap-2 py-1 font-display text-[clamp(1.35rem,6vw,1.8rem)] font-medium leading-tight tracking-[-0.025em] text-[#101010] transition-colors hover:text-[#D47312] md:flex-wrap md:gap-4 md:text-[clamp(1.8rem,4.8vw,4.4rem)] md:leading-none md:tracking-[-0.03em]"
            >
              <span className="border-b-2 border-transparent pb-0.5 transition-colors group-hover:border-[#D47312] md:pb-1">
                {ORGANIZATION.contact.phone}
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 md:h-8 md:w-8" />
            </a>
          </div>

          {/* Secretariat Address */}
          <div className="contact-reveal grid grid-cols-1 gap-2.5 border-t border-[#101010]/12 pt-7 lg:grid-cols-12 lg:gap-6 lg:pt-12">
            <p className="text-xs uppercase tracking-[0.14em] text-[#706C65] md:text-sm md:normal-case md:tracking-normal lg:col-span-4">
              Sekretariat
            </p>
            <div className="space-y-1.5 md:space-y-2 lg:col-span-8">
              <p className="font-display text-lg font-medium leading-[1.45] text-[#101010] md:text-3xl md:leading-snug">
                {ORGANIZATION.contact.secretariat}
              </p>
              <p className="text-xs text-[#5C5852] md:text-sm">
                {ORGANIZATION.fullName} ({ORGANIZATION.shortName})
              </p>
            </div>
          </div>

          {/* Official Social Media & Email Channels */}
          <div className="contact-reveal grid grid-cols-1 gap-3 border-t border-[#101010]/12 pt-7 lg:grid-cols-12 lg:gap-6 lg:pt-12">
            <p className="text-xs uppercase tracking-[0.14em] text-[#706C65] md:text-sm md:normal-case md:tracking-normal lg:col-span-4">
              Media Sosial Resmi
            </p>
            <div className="grid grid-cols-1 divide-y divide-[#101010]/12 sm:grid-cols-2 sm:gap-6 sm:divide-y-0 lg:col-span-8">
              {ORGANIZATION.contact.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[56px] items-center justify-between gap-3 py-3 transition-colors sm:min-h-0 sm:border-b sm:border-[#101010]/15 sm:pt-0 sm:pb-4 sm:hover:border-[#D47312]"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="shrink-0 text-[#101010] transition-colors group-hover:text-[#D47312]">
                      <SocialIcon id={social.id} size={19} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#706C65] sm:text-xs">
                        {social.label}
                      </p>
                      <p className="truncate font-display text-sm font-medium text-[#101010] transition-colors group-hover:text-[#D47312] sm:text-base">
                        {social.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-[#706C65] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D47312]"
                  />
                </a>
              ))}

              <a
                href={`mailto:${ORGANIZATION.contact.email}`}
                className="group flex min-h-[56px] items-center justify-between gap-3 py-3 transition-colors sm:min-h-0 sm:border-b sm:border-[#101010]/15 sm:pt-0 sm:pb-4 sm:hover:border-[#D47312]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="shrink-0 text-[#101010] transition-colors group-hover:text-[#D47312]">
                    <Mail size={19} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#706C65] sm:text-xs">
                      Email
                    </p>
                    <p className="truncate font-display text-sm font-medium text-[#101010] transition-colors group-hover:text-[#D47312] sm:text-base">
                      {ORGANIZATION.contact.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-[#706C65] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D47312]"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 3 — LOCATION SECTION (Dark Charcoal) */}
      <section className="bg-[#141414] py-14 text-[#F2F0EB] md:py-36">
        <div className="editorial-container">
          <div className="contact-reveal grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-5 lg:space-y-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[#8A857C] md:text-sm md:normal-case md:tracking-normal">
                Lokasi Kampus
              </p>
              <h2 className="font-display text-2xl font-medium leading-tight tracking-[-0.025em] md:text-4xl">
                Sekretariat HIMA-TI FST UIN Ar-Raniry
              </h2>
              <p className="text-sm leading-relaxed text-[#929292] md:text-base">
                {ORGANIZATION.contact.secretariat}
              </p>
              <div className="pt-1 md:pt-2">
                <a
                  href={MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#F28E21] transition-opacity hover:opacity-85 lg:min-h-0"
                >
                  <span className="border-b border-[#F28E21]/40 pb-0.5 group-hover:border-[#F28E21]">
                    Buka Petunjuk Arah di Google Maps
                  </span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-[14px] border border-[#F2F0EB]/10 bg-[#1D1D1D] md:rounded-none md:border-0 lg:col-span-7">
              <iframe
                title="Peta Fakultas Sains dan Teknologi UIN Ar-Raniry Banda Aceh"
                src={MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[280px] w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180 md:h-[420px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 4 — BOLD ORANGE FINAL CTA (Asymmetric Editorial Split 60:40) */}
      <section className="bg-[#F28E21] py-11 text-[#101010] md:py-36">
        <div className="editorial-container">
          <div className="contact-reveal grid grid-cols-1 items-center gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14">
            {/* Left Column (60%): Bold Headline */}
            <h2 className="font-display text-[clamp(1.875rem,8vw,2.125rem)] font-bold uppercase leading-[1.04] tracking-[-0.03em] text-[#101010] md:text-[clamp(2.4rem,5.2vw,4.8rem)] md:leading-[0.95]">
              PUNYA SESUATU
              <br />
              UNTUK DIDISKUSIKAN?
            </h2>

            {/* Right Column (40%): Description + CTA Buttons */}
            <div className="space-y-5 border-t border-[#101010]/20 pt-5 lg:space-y-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="max-w-md text-[14.5px] leading-[1.65] text-[#101010]/85 md:text-lg md:leading-relaxed">
                Kami terbuka untuk membangun hubungan, kolaborasi, dan peluang
                baru bersama.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href={`mailto:${ORGANIZATION.contact.email}`}
                  className="group inline-flex min-h-[50px] w-full items-center justify-center gap-3 bg-[#101010] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F2F0EB] transition-colors hover:bg-[#1E1E1E] sm:min-h-0 sm:w-auto sm:py-4"
                >
                  <span>Kirim Email</span>
                  <ArrowUpRight size={15} />
                </a>
                <a
                  href={ORGANIZATION.contact.phoneHref}
                  className="group inline-flex min-h-[50px] w-full items-center justify-center gap-3 border border-[#101010] bg-transparent px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#101010] transition-colors hover:bg-[#101010] hover:text-[#F2F0EB] sm:min-h-0 sm:w-auto sm:py-4"
                >
                  <span>Hubungi Kami</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
