"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

interface MagneticButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "outline";
}

export function MagneticButton({
  href,
  children,
  className = "",
  variant = "primary",
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    gsap.to(el, { x, y, duration: 0.35, ease: "power2.out" });
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
  };

  const baseStyles =
    variant === "primary"
      ? "bg-[#F28E21] text-[#101010] hover:bg-[#F6AB39]"
      : "border border-[#F2F0EB]/25 text-[#F2F0EB] hover:border-[#F28E21] hover:text-[#F28E21]";

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex items-center gap-3 px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${baseStyles} ${className}`}
    >
      {children}
    </Link>
  );
}
