"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { OfficialLogo } from "@/components/ui/OfficialLogo";
import { DIVISIONS } from "@/data/divisions";

export function DivisionsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(null);
  const active = DIVISIONS[activeIndex];

  return (
    <section className="bg-[#EAE7DF] py-24 text-[#101010] md:py-32">
      <div className="editorial-container">
        {/* Desktop: Premium Editorial Split Layout (55fr Left / 45fr Right) */}
        <div className="hidden items-start gap-12 lg:grid lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] xl:gap-16">
          {/* KOLOM KIRI (55%) — Heading + Editorial Navigation List */}
          <div className="min-w-0">
            <div className="mb-10 space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#6E6A62]">
                Divisi HIMA-TI
              </p>
              <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-[#101010] xl:text-[2.75rem]">
                Enam Ruang Gerak Organisasi
              </h2>
              <p className="max-w-lg text-sm leading-relaxed text-[#5C5852]">
                Enam bidang kerja yang menggerakkan kolaborasi, pengembangan
                potensi, dan kontribusi mahasiswa Teknologi Informasi.
              </p>
            </div>

            <div className="border-t border-[#101010]/15">
              {DIVISIONS.map((div, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={div.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex w-full items-center justify-between border-b border-[#101010]/15 py-5 text-left transition-colors duration-200 ${
                      isActive ? "text-[#101010]" : "text-[#101010]/55 hover:text-[#101010]"
                    }`}
                  >
                    <div className="flex items-baseline gap-6 pr-4">
                      <span
                        className={`font-display text-xs font-medium tracking-[0.2em] transition-colors duration-200 ${
                          isActive
                            ? "text-[#F28E21]"
                            : "text-[#8A857C] group-hover:text-[#F28E21]"
                        }`}
                      >
                        {div.number}
                      </span>
                      <span
                        className={`font-display text-xl font-medium tracking-[-0.015em] transition-transform duration-200 xl:text-2xl ${
                          isActive ? "translate-x-1.5" : "group-hover:translate-x-1"
                        }`}
                      >
                        {div.name}
                      </span>
                    </div>

                    <ArrowRight
                      size={17}
                      className={`shrink-0 transition-all duration-200 ${
                        isActive
                          ? "translate-x-0.5 text-[#F28E21] opacity-100"
                          : "text-[#8A857C] opacity-40 group-hover:translate-x-0.5 group-hover:text-[#F28E21] group-hover:opacity-100"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href="/divisions"
                className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#101010] transition-colors hover:text-[#F28E21] lg:min-h-0"
              >
                <span className="border-b border-[#101010]/30 pb-0.5 group-hover:border-[#F28E21]">
                  Lihat halaman divisi lengkap
                </span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>

          {/* KOLOM KANAN (45%) — Active Division Detail Panel + Official Logo */}
          <div className="sticky top-32 min-w-0 border-l border-[#101010]/15 pl-10 xl:pl-14">
            <div className="mb-10 flex items-start justify-between gap-6">
              <span className="pt-1 font-display text-xs font-medium uppercase tracking-[0.22em] text-[#F28E21]">
                {active.number} &mdash; {active.focus}
              </span>
              <OfficialLogo size={44} className="shrink-0" />
            </div>

            {/* Smoothly transitioning detail content */}
            <div
              key={active.id}
              className="space-y-8 animate-[fadeSlideIn_350ms_ease-out]"
            >
              <div className="space-y-4">
                <h3 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.025em] text-[#101010] xl:text-4xl">
                  {active.name}
                </h3>
                <p className="text-base leading-relaxed text-[#4A4742]">
                  {active.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#101010]/15 pt-7 text-sm">
                <div>
                  <p className="text-xs text-[#78746C]">Ketua Divisi</p>
                  <p className="mt-1 font-medium text-[#101010]">
                    {active.chair}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#78746C]">Wakil Ketua Divisi</p>
                  <p className="mt-1 font-medium text-[#101010]">
                    {active.viceChair}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#78746C]">Jumlah Pengurus</p>
                  <p className="mt-1 font-medium text-[#101010]">
                    {active.memberCount} orang
                  </p>
                </div>
                <div className="flex items-end">
                  <Link
                    href={`/organization?division=${active.id}`}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#101010] transition-colors hover:text-[#F28E21]"
                  >
                    <span className="border-b border-[#101010]/30 pb-0.5 group-hover:border-[#F28E21]">
                      Lihat anggota
                    </span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet: Expandable Editorial Accordion */}
        <div className="lg:hidden">
          <div className="mb-10 space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#6E6A62]">
              Divisi HIMA-TI
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight tracking-[-0.025em] text-[#101010] sm:text-4xl">
              Enam Ruang Gerak Organisasi
            </h2>
            <p className="text-sm leading-relaxed text-[#5C5852]">
              Enam bidang kerja yang menggerakkan kolaborasi, pengembangan
              potensi, dan kontribusi mahasiswa Teknologi Informasi.
            </p>
          </div>

          <div className="border-t border-[#101010]/15">
            {DIVISIONS.map((div, idx) => {
              const isOpen = mobileOpenIndex === idx;
              return (
                <div key={div.id} className="border-b border-[#101010]/15">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileOpenIndex(isOpen ? null : idx)
                    }
                    className="flex w-full items-center justify-between py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-baseline gap-4 pr-4">
                      <span className="font-display text-xs font-medium tracking-[0.18em] text-[#F28E21]">
                        {div.number}
                      </span>
                      <span className="font-display text-lg font-medium text-[#101010] sm:text-xl">
                        {div.name}
                      </span>
                    </div>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#6E6A62] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#F28E21]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="space-y-5 pb-6 pl-9">
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#F28E21]">
                        {div.focus}
                      </p>
                      <p className="text-sm leading-relaxed text-[#4A4742]">
                        {div.description}
                      </p>
                      <div className="grid grid-cols-2 gap-4 text-xs sm:grid-cols-3">
                        <div>
                          <p className="text-[#78746C]">Ketua Divisi</p>
                          <p className="mt-0.5 font-medium text-[#101010]">
                            {div.chair}
                          </p>
                        </div>
                        <div>
                          <p className="text-[#78746C]">Wakil Ketua</p>
                          <p className="mt-0.5 font-medium text-[#101010]">
                            {div.viceChair}
                          </p>
                        </div>
                        <div>
                          <p className="text-[#78746C]">Pengurus</p>
                          <p className="mt-0.5 font-medium text-[#101010]">
                            {div.memberCount} orang
                          </p>
                        </div>
                      </div>
                      <Link
                        href={`/organization?division=${div.id}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-[#101010] hover:text-[#F28E21]"
                      >
                        <span className="border-b border-[#101010]/30 pb-0.5">
                          Lihat anggota divisi ini
                        </span>
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeSlideIn {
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
    </section>
  );
}
