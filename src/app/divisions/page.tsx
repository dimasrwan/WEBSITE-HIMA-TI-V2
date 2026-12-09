import type { Metadata } from "next";
import { DivisionsExperience } from "@/components/divisions/DivisionsExperience";

export const metadata: Metadata = {
  title: "Divisi",
  description:
    "Enam divisi resmi HIMA-TI Fakultas Sains dan Teknologi UIN Ar-Raniry Banda Aceh periode kepengurusan 2026/2027.",
};

export default function DivisionsPage() {
  return <DivisionsExperience />;
}
