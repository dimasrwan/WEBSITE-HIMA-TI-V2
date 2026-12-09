"use client";

import { usePathname } from "next/navigation";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { PageTransitionProvider } from "@/components/motion/PageTransitionProvider";
import { Navbar } from "@/components/layout/Navbar";

export function PublicChrome({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <div className="min-h-screen bg-[#111111] text-[#F5F5F5]">{children}</div>;
  }

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <SmoothScrollProvider>
        <Navbar />
        <PageTransitionProvider>
          <main className="relative min-h-screen">{children}</main>
          {footer}
        </PageTransitionProvider>
      </SmoothScrollProvider>
    </>
  );
}
