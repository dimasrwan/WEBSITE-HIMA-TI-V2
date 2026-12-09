import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "@/styles/globals.css";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";
import { PageTransitionProvider } from "@/components/motion/PageTransitionProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "HIMA-TI — Himpunan Mahasiswa Teknologi Informasi FST UIN Ar-Raniry",
    template: "%s | HIMA-TI FST UIN Ar-Raniry",
  },
  description:
    "Website resmi Himpunan Mahasiswa Teknologi Informasi (HIMA-TI), Fakultas Sains dan Teknologi, UIN Ar-Raniry Banda Aceh. Kreativitas Tanpa Batas, Solidaritas Tanpa Batas, Teknologi Informasi Semakin di Atas.",
  keywords: [
    "HIMA-TI",
    "Himpunan Mahasiswa Teknologi Informasi",
    "UIN Ar-Raniry",
    "Fakultas Sains dan Teknologi",
    "Banda Aceh",
    "Teknologi Informasi",
  ],
  icons: {
    icon: "/images/hima-ti-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-[#101010] text-[#F2F0EB] font-sans antialiased">
        <div className="grain-overlay" aria-hidden="true" />
        <SmoothScrollProvider>
          <Navbar />
          <PageTransitionProvider>
            <main className="relative min-h-screen">{children}</main>
            <Footer />
          </PageTransitionProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
