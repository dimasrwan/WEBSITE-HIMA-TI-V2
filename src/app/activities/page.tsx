import type { Metadata } from "next";
import { ActivitiesExperience } from "@/components/activities/ActivitiesExperience";

export const metadata: Metadata = {
  title: "Kegiatan & Program",
  description:
    "Jurnal kegiatan, agenda resmi, dan dokumentasi HIMA-TI Fakultas Sains dan Teknologi UIN Ar-Raniry Banda Aceh.",
};

export default function ActivitiesPage() {
  return <ActivitiesExperience />;
}
