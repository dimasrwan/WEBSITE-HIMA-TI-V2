"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, X } from "lucide-react";
import { DIVISIONS } from "@/data/divisions";
import {
  DPH_MEMBERS,
  DIVISION_ROSTERS,
  TOTAL_MEMBERS,
} from "@/data/leadership";
import { ORGANIZATION } from "@/data/organization";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import type { MediaItem } from "@/lib/cms-types";

gsap.registerPlugin(ScrollTrigger);

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function OrganizationDirectory({
  initialDivision = "all",
  memberPhotos = {},
}: {
  initialDivision?: string;
  memberPhotos?: Record<string, MediaItem>;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const membersCountRef = useRef<HTMLSpanElement>(null);
  const divisionsCountRef = useRef<HTMLSpanElement>(null);
  const yearStartRef = useRef<HTMLSpanElement>(null);
  const [selectedDivision, setSelectedDivision] = useState(initialDivision);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".org-hero-in", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
      });
      gsap.from(".org-stat-in", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        delay: 0.2,
        stagger: 0.1,
        ease: "power3.out",
      });

      // Smooth counter animation when statistics enter viewport
      const counterState = { members: 0, divisions: 0, year: 2018 };
      gsap.to(counterState, {
        members: TOTAL_MEMBERS,
        divisions: 6,
        year: 2026,
        duration: 1.4,
        delay: 0.2,
        ease: "power3.out",
        onUpdate: () => {
          if (membersCountRef.current) {
            membersCountRef.current.textContent = String(
              Math.round(counterState.members)
            );
          }
          if (divisionsCountRef.current) {
            divisionsCountRef.current.textContent = String(
              Math.round(counterState.divisions)
            ).padStart(2, "0");
          }
          if (yearStartRef.current) {
            yearStartRef.current.textContent = String(
              Math.round(counterState.year)
            );
          }
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const visibleDivisions = DIVISIONS.filter((div) => {
    if (selectedDivision !== "all" && div.id !== selectedDivision) return false;
    if (!normalizedQuery) return true;
    const members = DIVISION_ROSTERS[div.id] || [];
    return (
      div.name.toLowerCase().includes(normalizedQuery) ||
      members.some(
        (m) =>
          m.name.toLowerCase().includes(normalizedQuery) ||
          m.role.toLowerCase().includes(normalizedQuery)
      )
    );
  });

  return (
    <div ref={rootRef}>
      {/* CHAPTER 1 — LEADERSHIP METRICS HERO (Deep Black #0B0B0B) */}
      <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#0B0B0B] pt-24 pb-10 text-[#F2F0EB] md:pt-28 md:pb-16">
        {/* Subtle Background Typographic Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden select-none"
        >
          <ParallaxLayer offset={-20}>
            <span className="block pr-6 text-right font-display text-[clamp(6rem,18vw,16rem)] font-bold leading-none tracking-[-0.06em] text-[#F2F0EB]/[0.022]">
              HIMA-TI
            </span>
          </ParallaxLayer>
        </div>

        <div className="editorial-container relative z-10 flex flex-col gap-7 md:gap-16">
          {/* Top Split: Left Headline & Right Vertically-Aligned Description */}
          <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="org-hero-in font-display text-[clamp(2.15rem,9.2vw,2.75rem)] font-bold uppercase leading-[0.98] tracking-[-0.035em] text-[#F2F0EB] md:text-[clamp(2.5rem,5.8vw,5.4rem)] md:leading-[0.96]">
                ORANG-ORANG
                <br />
                DI BALIK <span className="text-[#F28E21]">HIMA-TI.</span>
              </h1>
            </div>

            <div className="org-hero-in lg:col-span-5 lg:pl-6">
              <p className="max-w-md border-l border-[#F2F0EB]/15 pl-4 text-[13.5px] leading-[1.68] text-[#B5B2AC] sm:text-base md:pl-6 md:text-lg md:leading-[1.75]">
                Kenali individu yang bekerja, berkolaborasi, dan berkontribusi
                dalam menjalankan Himpunan Mahasiswa Teknologi Informasi periode{" "}
                {ORGANIZATION.period}.
              </p>
            </div>
          </div>

          {/* Elevated Editorial Statistics: 2-col + full-width row on mobile, 3-col on desktop */}
          <div className="grid grid-cols-2 border-t border-[#F2F0EB]/12 md:grid-cols-3 md:divide-x md:divide-[#F2F0EB]/10">
            {/* Stat 1: 86 (Off-White) */}
            <div className="org-stat-in group border-r border-[#F2F0EB]/10 py-5 pr-4 transition-colors md:border-r-0 md:py-10 md:pr-6 lg:pr-10">
              <p className="font-display text-[clamp(2.25rem,10vw,2.85rem)] font-bold tabular-nums leading-none tracking-[-0.045em] text-[#F2F0EB] transition-transform duration-300 group-hover:translate-x-1 md:text-[clamp(2.8rem,5.6vw,5.6rem)]">
                <span ref={membersCountRef}>{TOTAL_MEMBERS}</span>
              </p>
              <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.15em] text-[#9A968E] transition-colors duration-300 group-hover:text-[#F2F0EB] md:mt-4 md:text-xs md:tracking-[0.18em]">
                Total Pengurus Aktif
              </p>
            </div>

            {/* Stat 2: 06 (Off-White) */}
            <div className="org-stat-in group py-5 pl-4 transition-colors md:px-6 md:py-10 lg:px-10">
              <p className="font-display text-[clamp(2.25rem,10vw,2.85rem)] font-bold tabular-nums leading-none tracking-[-0.045em] text-[#F2F0EB] transition-transform duration-300 group-hover:translate-x-1 md:text-[clamp(2.8rem,5.6vw,5.6rem)]">
                <span ref={divisionsCountRef}>06</span>
              </p>
              <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.15em] text-[#9A968E] transition-colors duration-300 group-hover:text-[#F2F0EB] md:mt-4 md:text-xs md:tracking-[0.18em]">
                Divisi Resmi Organisasi
              </p>
            </div>

            {/* Stat 3: 2026/2027 (Full-width row on mobile, 3rd col on desktop) */}
            <div className="org-stat-in group col-span-2 border-t border-[#F2F0EB]/10 py-5 transition-colors md:col-span-1 md:border-t-0 md:py-10 md:pl-6 lg:pl-10">
              <p className="font-display text-[clamp(1.85rem,8vw,2.35rem)] font-bold tabular-nums leading-none tracking-[-0.04em] text-[#F2F0EB] transition-transform duration-300 group-hover:translate-x-1 md:pt-1.5 md:text-[clamp(2.1rem,3.9vw,4.6rem)] lg:pt-2">
                <span ref={yearStartRef}>2026</span>/2027
              </p>
              <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.15em] text-[#9A968E] transition-colors duration-300 group-hover:text-[#F2F0EB] md:mt-4 md:text-xs md:tracking-[0.18em]">
                Periode Kepengurusan
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 2 — CORE LEADERSHIP / DPH (Warm Off-White) */}
      <section className="bg-[#F2F0EB] py-14 text-[#101010] md:py-32">
        <div className="editorial-container">
          <div className="mx-auto mb-7 max-w-2xl text-center md:mb-12">
            <h2 className="font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.025em] text-[#101010] sm:text-4xl lg:text-[2.5rem]">
              Dewan Pengurus Harian
            </h2>
          </div>

          {/* 2x2 Grid on Mobile, Asymmetric Staggered 4-Col Portraits on Desktop */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-10 sm:gap-y-16 lg:grid-cols-4">
            {DPH_MEMBERS.map((member, idx) => (
              <article
                key={member.name}
                className={`group space-y-2.5 sm:space-y-4 ${idx % 2 === 1 ? "lg:mt-14" : ""}`}
              >
                <div className="overflow-hidden rounded-lg sm:rounded-none">
                  <ParallaxLayer offset={idx % 2 === 1 ? -18 : 18}>
                    {memberPhotos[member.name]?.url ? (
                      <img
                        src={memberPhotos[member.name].url}
                        alt={member.name}
                        className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:aspect-[3/4]"
                      />
                    ) : (
                      <EditorialPlaceholder
                        variant="portrait"
                        tone="light"
                        label={member.name}
                        initials={getInitials(member.name)}
                        className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:aspect-[3/4]"
                      />
                    )}
                  </ParallaxLayer>
                </div>
                <div className="min-w-0 text-center sm:text-left">
                  <p className="text-[11px] font-medium text-[#F28E21] sm:text-xs sm:text-[#D47312]">
                    {member.role}
                  </p>
                  <h3 className="mt-0.5 font-display text-base font-semibold leading-snug tracking-tight text-[#101010] sm:mt-1 sm:text-2xl sm:font-medium">
                    {member.name}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STICKY EDITORIAL DIVISION NAVIGATION & SEARCH BAR (Matches exact 68px scrolled Navbar height) */}
      <div className="sticky top-[68px] z-30 border-y border-[#F2F0EB]/10 bg-[#0B0B0B]/92 backdrop-blur-md">
        <div className="editorial-container flex flex-col gap-3 py-2.5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <nav
            aria-label="Filter Divisi"
            className="flex items-center gap-6 overflow-x-auto pb-1 lg:gap-7 lg:pb-0"
            style={{ scrollbarWidth: "none" }}
          >
            <button
              type="button"
              onClick={() => setSelectedDivision("all")}
              className={`group relative inline-flex min-h-[44px] shrink-0 items-center text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                selectedDivision === "all"
                  ? "text-[#F28E21]"
                  : "text-[#929292] hover:text-[#F2F0EB]"
              }`}
            >
              <span>Semua</span>
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#F28E21] transition-transform duration-300 ${
                  selectedDivision === "all"
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-50"
                }`}
              />
            </button>
            {DIVISIONS.map((div) => {
              const isActive = selectedDivision === div.id;
              return (
                <button
                  key={div.id}
                  type="button"
                  onClick={() => setSelectedDivision(div.id)}
                  className={`group relative inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-xs font-medium uppercase tracking-[0.15em] transition-colors duration-200 ${
                    isActive
                      ? "text-[#F28E21]"
                      : "text-[#929292] hover:text-[#F2F0EB]"
                  }`}
                >
                  <span className="font-display text-[11px] opacity-65">
                    {div.number}
                  </span>
                  <span>{div.shortName}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#F28E21] transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-50"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="relative w-full shrink-0 lg:w-64">
            <Search
              size={15}
              className="pointer-events-none absolute left-1 top-1/2 -translate-y-1/2 text-[#8A857C]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama pengurus..."
              aria-label="Cari nama pengurus"
              className="min-h-[44px] w-full border-b border-[#F2F0EB]/20 bg-transparent py-2.5 pl-7 pr-10 text-sm text-[#F2F0EB] placeholder:text-[#787570] transition-colors focus:border-[#F28E21] focus:outline-none lg:min-h-[40px]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-0 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center text-[#8A857C] transition-colors hover:text-[#F2F0EB]"
                aria-label="Hapus pencarian"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* CHAPTER 3 — SIX DIVISIONS EDITORIAL DIRECTORY */}
      <div
        key={selectedDivision}
        className="bg-[#0B0B0B] text-[#F2F0EB] animate-[orgFadeIn_320ms_ease-out]"
      >
        {visibleDivisions.length === 0 ? (
          <div className="editorial-container py-28 text-center">
            <p className="text-base text-[#929292]">
              Tidak ditemukan pengurus yang cocok dengan pencarian &ldquo;
              {query}&rdquo;.
            </p>
          </div>
        ) : (
          visibleDivisions.map((div, idx) => {
            const roster = DIVISION_ROSTERS[div.id] || [];
            const filteredRoster = normalizedQuery
              ? roster.filter(
                  (m) =>
                    m.name.toLowerCase().includes(normalizedQuery) ||
                    m.role.toLowerCase().includes(normalizedQuery) ||
                    div.name.toLowerCase().includes(normalizedQuery)
                )
              : roster;

            const leads = filteredRoster.filter((m) => m.tier === "lead");
            const members = filteredRoster.filter((m) => m.tier === "member");

            return (
              <section
                key={div.id}
                id={div.id}
                className={`border-b border-[#F2F0EB]/8 py-24 md:py-32 ${
                  idx % 2 === 1 ? "bg-[#111111]" : "bg-[#0B0B0B]"
                }`}
              >
                <div className="editorial-container">
                  {/* Asymmetric Division Header */}
                  <div className="mb-16 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-7 lg:col-span-7">
                      <span
                        aria-hidden="true"
                        className="font-display text-[clamp(3.6rem,7.5vw,6.2rem)] font-bold leading-[0.82] tracking-[-0.05em] text-[#F2F0EB]/[0.1] select-none"
                      >
                        {div.number}
                      </span>
                      <div className="space-y-2">
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#8A857C]">
                          {div.memberCount} Pengurus
                        </p>
                        <h2 className="font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#F2F0EB] sm:text-4xl md:text-[2.75rem]">
                          {div.name}
                        </h2>
                      </div>
                    </div>

                    <p className="max-w-md text-sm leading-relaxed text-[#9A968E] md:text-base lg:col-span-5 lg:justify-self-end">
                      {div.description}
                    </p>
                  </div>

                  {/* Editorial Leadership Spotlight: Ketua & Wakil Ketua Divisi */}
                  {leads.length > 0 && (
                    <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
                      {leads.map((lead) => (
                        <div
                          key={lead.name}
                          className="group relative border-t border-[#F2F0EB]/14 pt-7 pb-4 transition-colors duration-300"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-0 h-[1.5px] w-14 bg-[#F28E21] transition-all duration-300 group-hover:w-28"
                          />
                          <div className="flex items-end justify-between gap-6">
                            <div className="space-y-2">
                              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#F28E21]">
                                {lead.role}
                              </p>
                              <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[#F2F0EB] transition-transform duration-300 group-hover:translate-x-1 sm:text-3xl">
                                {lead.name}
                              </h3>
                            </div>
                            <span
                              aria-hidden="true"
                              className="shrink-0 font-display text-4xl font-bold leading-none tracking-[-0.04em] text-[#F2F0EB]/[0.08] transition-colors duration-300 group-hover:text-[#F28E21]/30 sm:text-5xl"
                            >
                              {getInitials(lead.name)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Division Members — 3-Column Editorial Typographic Roster */}
                  {members.length > 0 && (
                    <div>
                      <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-[#787570]">
                        Anggota Divisi
                      </p>
                      <ol className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                        {members.map((member, mIdx) => (
                          <li
                            key={`${member.name}-${mIdx}`}
                            className="group flex items-baseline gap-4 border-b border-[#F2F0EB]/10 py-4 transition-colors duration-200 hover:border-[#F28E21]/45"
                          >
                            <span className="w-6 shrink-0 font-display text-xs font-medium tabular-nums text-[#6E6A62] transition-colors duration-200 group-hover:text-[#F28E21]">
                              {String(mIdx + 1).padStart(2, "0")}
                            </span>
                            <span className="font-display text-base font-medium text-[#E5E2DC] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#F2F0EB]">
                              {member.name}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>
              </section>
            );
          })
        )}
      </div>

      <style jsx>{`
        @keyframes orgFadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
