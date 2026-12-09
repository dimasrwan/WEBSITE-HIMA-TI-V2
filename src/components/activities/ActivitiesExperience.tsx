"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";
import { DocumentationGallery } from "@/components/activities/DocumentationGallery";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import type { CmsActivity, CmsMoment } from "@/lib/cms-types";

gsap.registerPlugin(ScrollTrigger);

type FilterKey = "all" | "featured" | "wajib" | "tahunan";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Semua" },
  { key: "featured", label: "Agenda Unggulan" },
  { key: "wajib", label: "Agenda Wajib" },
  { key: "tahunan", label: "Agenda Tahunan" },
];

const PAGE_SIZE = 6;

function matchesFilter(item: CmsActivity, filter: FilterKey): boolean {
  if (filter === "all") return true;
  if (filter === "featured") return Boolean(item.featured);
  if (filter === "wajib") {
    return item.scheduleLabel.toLowerCase().includes("wajib");
  }
  if (filter === "tahunan") {
    return item.scheduleLabel.toLowerCase().includes("tahunan");
  }
  return true;
}

export function ActivitiesExperience({
  activities,
  moments,
}: {
  activities: CmsActivity[];
  moments: CmsMoment[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredActivities = useMemo(
    () => activities.filter((item) => matchesFilter(item, activeFilter)),
    [activities, activeFilter],
  );

  const featuredItem = useMemo(() => {
    if (activeFilter !== "all" && activeFilter !== "featured") return undefined;
    return filteredActivities.find((item) => item.featured);
  }, [activeFilter, filteredActivities]);

  const listItems = useMemo(() => {
    if (!featuredItem) return filteredActivities;
    return filteredActivities.filter((item) => item.slug !== featuredItem.slug);
  }, [filteredActivities, featuredItem]);

  const visibleListItems = listItems.slice(0, visibleCount);
  const hasMore = visibleCount < listItems.length;

  const handleFilterChange = (key: FilterKey) => {
    setActiveFilter(key);
    setVisibleCount(PAGE_SIZE);
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".act-hero-in", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".act-reveal").forEach((el) => {
        gsap.from(el, {
          y: 34,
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
      {/* CHAPTER 1 — PREMIUM MINIMALIST CENTERED EDITORIAL HERO (#0A0A0A) */}
      <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-[#0A0A0A] pt-28 pb-16 text-[#F2F0EB] md:pt-36 md:pb-24">
        {/* Subtle Oversized HIMA-TI Background Typography with Light Parallax */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
        >
          <ParallaxLayer offset={-28}>
            <span className="block whitespace-nowrap font-display text-[clamp(6rem,20vw,18rem)] font-bold leading-none tracking-[-0.06em] text-[#F2F0EB]/[0.03]">
              HIMA-TI
            </span>
          </ParallaxLayer>
        </div>

        <div className="editorial-container relative z-10 text-center">
          <h1 className="mx-auto max-w-4xl font-display text-[clamp(2.6rem,6.6vw,5.8rem)] font-bold uppercase leading-[0.95] tracking-[-0.035em] text-[#F2F0EB]">
            <span className="act-hero-in block">RUANG UNTUK</span>
            <span className="act-hero-in block">BERGERAK.</span>
            <span className="act-hero-in block">TEMPAT UNTUK</span>
            <span className="act-hero-in block text-[#F28E21]">BERTUMBUH.</span>
          </h1>

          <div
            className="act-hero-in mx-auto my-10 h-[2px] w-20 bg-[#F28E21]"
            aria-hidden="true"
          />

          <p className="act-hero-in mx-auto max-w-2xl text-base leading-relaxed text-[#B5B2AC] md:text-lg">
            Berbagai kegiatan dan program HIMA-TI menjadi ruang bagi mahasiswa
            Teknologi Informasi untuk belajar, berkolaborasi, dan berkembang
            bersama.
          </p>
        </div>
      </section>

      {/* CHAPTER 2 — EDITORIAL AGENDA LISTING (#0B0B0B, Mobile-First & Scalable) */}
      <section className="border-t border-[#F2F0EB]/10 bg-[#0B0B0B] py-14 text-[#F2F0EB] md:py-24">
        <div className="editorial-container">
          {/* A. Header Agenda */}
          <div className="act-reveal flex flex-col gap-3 pb-7 md:flex-row md:items-end md:justify-between md:pb-10">
            <div className="max-w-xl space-y-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#F28E21]">
                Agenda HIMA-TI
              </p>
              <h2 className="font-display text-[clamp(1.85rem,7vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F2F0EB]">
                Agenda &amp; Kegiatan
              </h2>
              <p className="text-sm leading-[1.65] text-[#9A968F] md:text-base">
                Rangkaian forum resmi, kaderisasi, dan program kerja HIMA-TI
                FST UIN Ar-Raniry periode kepengurusan 2026/2027.
              </p>
            </div>

            <p className="shrink-0 text-xs uppercase tracking-[0.16em] text-[#787570]">
              {filteredActivities.length} agenda
            </p>
          </div>

          {/* B. Filter Kategori (Horizontal Scrollable on Mobile, No Page Overflow) */}
          <div
            role="tablist"
            aria-label="Filter Kategori Agenda"
            className="act-reveal -mx-1 mb-8 flex items-center gap-2 overflow-x-auto px-1 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] md:mb-12 [&::-webkit-scrollbar]:hidden"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(filter.key)}
                  className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium tracking-[0.04em] transition-colors duration-200 ${
                    isActive
                      ? "border-[#F28E21] bg-[#F28E21] text-[#0B0B0B]"
                      : "border-[#F2F0EB]/12 bg-transparent text-[#9A968F] hover:border-[#F2F0EB]/28 hover:text-[#F2F0EB]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* C. Agenda Unggulan (Max 1, Shown When Available) */}
          {featuredItem && (
            <div className="act-reveal mb-8 border-b border-[#F2F0EB]/10 pb-8 md:mb-12 md:pb-12">
              <Link
                href={`/activities/${featuredItem.slug}`}
                className="group grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-10"
              >
                <div className="overflow-hidden rounded-lg lg:col-span-6">
                  {featuredItem.thumbnail?.url ? (
                    <img
                      src={featuredItem.thumbnail.url}
                      alt={featuredItem.title}
                      className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                  ) : (
                    <EditorialPlaceholder
                      label={featuredItem.title}
                      sublabel="Dokumentasi resmi periode 2026/2027"
                      className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                  )}
                </div>

                <div className="space-y-3 lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                    <span className="font-medium uppercase tracking-[0.16em] text-[#F28E21]">
                      {featuredItem.category}
                    </span>
                    <span className="text-[#F2F0EB]/20" aria-hidden="true">
                      /
                    </span>
                    <span className="text-[#8A857C]">
                      {featuredItem.scheduleLabel}
                    </span>
                  </div>

                  <h3 className="font-display text-[clamp(1.4rem,5.5vw,2.25rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-[#F2F0EB] transition-colors duration-200 group-hover:text-[#F28E21]">
                    {featuredItem.title}
                  </h3>

                  <p className="max-w-xl text-sm leading-[1.68] text-[#9A968F] md:text-[15px]">
                    {featuredItem.summary}
                  </p>

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <span className="text-[11px] text-[#787570]">
                      {featuredItem.sourceRef}
                    </span>

                    <span className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#F28E21] transition-opacity duration-200 group-hover:opacity-85 md:text-sm">
                      <span>Lihat Detail</span>
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* D. Daftar Agenda Lainnya — Compact Horizontal Agenda List */}
          {visibleListItems.length > 0 && (
            <div className="divide-y divide-[#F2F0EB]/10 border-b border-[#F2F0EB]/10">
              {visibleListItems.map((item) => (
                <Link
                  key={item.slug}
                  href={`/activities/${item.slug}`}
                  className="group flex items-start gap-4 py-5 transition-opacity duration-200 md:items-center md:gap-7 md:py-6"
                >
                  {/* Left: Compact Consistent Thumbnail */}
                  <div className="w-24 shrink-0 overflow-hidden rounded-md sm:w-32 md:w-44">
                    {item.thumbnail?.url ? (
                      <img
                        src={item.thumbnail.url}
                        alt={item.title}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    ) : (
                      <EditorialPlaceholder
                        label={item.category}
                        sublabel={item.scheduleLabel}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                    )}
                  </div>

                  {/* Right: Structured Agenda Metadata */}
                  <div className="min-w-0 flex-1 space-y-1.5 md:space-y-2">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10px] sm:text-[11px]">
                      <span className="font-medium uppercase tracking-[0.14em] text-[#F28E21]">
                        {item.category}
                      </span>
                      <span className="text-[#F2F0EB]/20" aria-hidden="true">
                        /
                      </span>
                      <span className="text-[#787570]">
                        {item.scheduleLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-[15px] font-semibold leading-snug tracking-[-0.015em] text-[#F2F0EB] transition-colors duration-200 group-hover:text-[#F28E21] sm:text-lg md:text-xl">
                      {item.title}
                    </h3>

                    <p className="line-clamp-2 text-xs leading-relaxed text-[#9A968F] sm:text-sm md:max-w-2xl">
                      {item.summary}
                    </p>

                    <div className="flex items-center justify-between gap-3 pt-0.5">
                      <span className="hidden text-[11px] text-[#787570] sm:inline">
                        {item.sourceRef}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#F28E21]">
                        <span>Lihat Detail</span>
                        <ArrowUpRight
                          size={14}
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Empty state if a filter has no matches */}
          {filteredActivities.length === 0 && (
            <p className="py-10 text-center text-sm text-[#8A857C]">
              Belum ada agenda untuk kategori ini.
            </p>
          )}

          {/* E. Load More Button (Scalable Pagination) */}
          {hasMore && (
            <div className="mt-8 flex justify-center md:mt-10">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#F2F0EB]/18 px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F2F0EB] transition-colors duration-200 hover:border-[#F28E21] hover:text-[#F28E21]"
              >
                Muat Lebih Banyak
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CHAPTER 4 — VISUAL DOCUMENTATION ARCHIVE WITH LIGHTBOX (Warm Off-White) */}
      <DocumentationGallery moments={moments} />
    </div>
  );
}
