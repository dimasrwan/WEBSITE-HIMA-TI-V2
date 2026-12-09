"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Refined Editorial Page Transition (~600ms total)
 * - Understated 2px HIMA-TI orange top accent line
 * - Smooth 20–24px vertical glide + subtle opacity transition
 * - No full-screen curtains, no loading screens, no heavy overlays
 */
export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const lineRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const prevPathnameRef = useRef(pathname);

  // Subtle exit transition on internal navigation clicks
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (
        !href ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(href, window.location.origin);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;

      e.preventDefault();

      const line = lineRef.current;
      const content = contentRef.current;

      if (!line || !content) {
        router.push(url.pathname + url.search + url.hash);
        return;
      }

      tlRef.current?.kill();

      const tl = gsap.timeline({
        onComplete: () => {
          router.push(url.pathname + url.search + url.hash);
        },
      });
      tlRef.current = tl;

      gsap.set(line, {
        scaleX: 0,
        opacity: 1,
        transformOrigin: "left center",
      });

      // Understated 220ms exit: gentle upward 20px glide + fade + thin orange progress line
      tl.to(
        content,
        { y: -20, opacity: 0, duration: 0.22, ease: "power2.in" },
        0
      ).to(
        line,
        { scaleX: 0.65, duration: 0.22, ease: "power2.out" },
        0
      );
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [router]);

  // Smooth editorial enter transition on pathname change (including Back/Forward)
  useEffect(() => {
    if (prevPathnameRef.current === pathname) return;
    prevPathnameRef.current = pathname;

    const line = lineRef.current;
    const content = contentRef.current;

    window.scrollTo(0, 0);

    if (
      !line ||
      !content ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      if (content) gsap.set(content, { clearProps: "opacity,transform" });
      if (line) gsap.set(line, { opacity: 0, scaleX: 0 });
      ScrollTrigger.refresh();
      return;
    }

    tlRef.current?.kill();

    gsap.set(content, { y: 24, opacity: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(content, { clearProps: "opacity,transform" });
        gsap.set(line, { scaleX: 0, opacity: 0 });
        ScrollTrigger.refresh();
      },
    });
    tlRef.current = tl;

    // 460ms refined editorial entrance + thin orange line completion
    tl.to(
      line,
      { scaleX: 1, duration: 0.26, ease: "power3.out" },
      0
    )
      .to(
        line,
        { opacity: 0, duration: 0.2, ease: "power2.out" },
        0.24
      )
      .to(
        content,
        { y: 0, opacity: 1, duration: 0.46, ease: "power3.out" },
        0.04
      );
  }, [pathname]);

  return (
    <>
      {/* Understated 2px HIMA-TI Orange Accent Line */}
      <div
        ref={lineRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] bg-[#F28E21] will-change-transform"
        style={{ opacity: 0, transform: "scaleX(0)" }}
      />

      {/* Page Content Wrapper (no permanent will-change-transform so GSAP pin:true works) */}
      <div ref={contentRef}>
        {children}
      </div>
    </>
  );
}
