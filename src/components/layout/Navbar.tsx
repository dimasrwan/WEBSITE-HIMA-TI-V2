"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronRight } from "lucide-react";
import { OfficialLogo } from "@/components/ui/OfficialLogo";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/about", label: "Tentang" },
  { href: "/divisions", label: "Divisi" },
  { href: "/activities", label: "Kegiatan" },
  { href: "/organization", label: "Kepengurusan" },
  { href: "/contact", label: "Kontak" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  return (
    <>
      {/* Mobile Page Backdrop Blur (behind z-50 header) */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/45 transition-[opacity,backdrop-filter] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-0 lg:hidden ${
          open
            ? "pointer-events-auto opacity-100 backdrop-blur-[6px]"
            : "pointer-events-none opacity-0 backdrop-blur-0"
        }`}
        aria-hidden="true"
      />

      <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,padding] duration-300 ${
        scrolled ? "py-3" : "py-5"
      } ${
        open
          ? "bg-[#101010]/94 backdrop-blur-md lg:bg-[#101010]/85"
          : scrolled
            ? "bg-[#101010]/85 backdrop-blur-md"
            : "bg-transparent"
      }`}
    >
      <div className="editorial-container flex items-center justify-between">
        {/* Left: Official Logo */}
        <Link
          href="/"
          className="group flex min-h-[44px] shrink-0 items-center gap-3.5 focus-visible:outline-none"
          aria-label="HIMA-TI Beranda"
        >
          <OfficialLogo size={30} priority />
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-[0.14em] text-[#F2F0EB] transition-colors duration-200 group-hover:text-[#F28E21]">
              HIMA-TI
            </span>
            <span className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#929292]">
              FST UIN Ar-Raniry
            </span>
          </div>
        </Link>

        {/* Center: Seamless Editorial Navigation */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1.5 text-xs uppercase tracking-[0.18em] transition-colors duration-200 ${
                  active
                    ? "text-[#F2F0EB]"
                    : "text-[#A8A49E] hover:text-[#F2F0EB]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#F28E21]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Period + Mobile Menu Button */}
        <div className="flex shrink-0 items-center gap-4">
          <span className="hidden text-xs uppercase tracking-[0.2em] text-[#929292] lg:inline-block">
            2026 / 2027
          </span>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center border-0 bg-transparent text-[#F2F0EB] transition-colors duration-200 hover:text-[#F28E21] focus-visible:outline-none lg:hidden"
            aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
            aria-expanded={open}
            aria-controls="mobile-inline-nav"
          >
            <span className="relative flex h-5 w-5 items-center justify-center">
              <Menu
                size={18}
                strokeWidth={1.75}
                className={`absolute transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-0 ${
                  open
                    ? "rotate-90 scale-75 opacity-0"
                    : "rotate-0 scale-100 opacity-100"
                }`}
              />
              <X
                size={18}
                strokeWidth={1.75}
                className={`absolute transition-all duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-0 ${
                  open
                    ? "rotate-0 scale-100 opacity-100"
                    : "-rotate-90 scale-75 opacity-0"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Inline Expanding Navigation (seamless extension of header) */}
      <div
        id="mobile-inline-nav"
        aria-hidden={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-0 lg:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Menu Navigasi Mobile"
            className={`editorial-container mt-2 flex flex-col gap-1 pt-2 pb-2 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-0 ${
              open ? "translate-y-0" : "-translate-y-2.5"
            }`}
          >
            {NAV_LINKS.map((item, idx) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  style={{
                    transitionDelay: open
                      ? `${45 + idx * 35}ms`
                      : `${(NAV_LINKS.length - 1 - idx) * 18}ms`,
                  }}
                  className={`group flex min-h-[46px] items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] font-medium tracking-[-0.01em] transition-[transform,opacity,background-color,color] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:delay-0 motion-reduce:duration-0 ${
                    open
                      ? "translate-y-0 opacity-100"
                      : "-translate-y-1.5 opacity-0"
                  } ${
                    active
                      ? "bg-[#F28E21]/[0.12] text-[#F28E21]"
                      : "text-[#D6D3CD] hover:bg-[#F2F0EB]/[0.05] hover:text-[#F2F0EB] active:bg-[#F2F0EB]/[0.08]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight
                    size={16}
                    strokeWidth={1.75}
                    className={`shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${
                      active
                        ? "text-[#F28E21]"
                        : "text-[#7A766F] group-hover:text-[#F2F0EB]"
                    }`}
                  />
                </Link>
              );
            })}

            {/* Clean Full-Width 1px Separator */}
            <div
              className="mt-3.5 pt-1 pb-1.5"
              aria-hidden="true"
            >
              <div className="h-[1px] w-full bg-white/[0.12]" />
            </div>
          </nav>
        </div>
      </div>
    </header>
    </>
  );
}
