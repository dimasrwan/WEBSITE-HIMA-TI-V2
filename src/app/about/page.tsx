import type { Metadata } from "next";
import { AboutExperience } from "@/components/about/AboutExperience";

export const metadata: Metadata = {
  title: "Tentang HIMA-TI",
  description:
    "Sejarah, identitas, asas, landasan, visi, misi, dan filosofi logo resmi Himpunan Mahasiswa Teknologi Informasi (HIMA-TI) Fakultas Sains dan Teknologi UIN Ar-Raniry Banda Aceh.",
};

export default function AboutPage() {
  return <AboutExperience />;
}
