import type { Metadata } from "next";
import { ActivitiesExperience } from "@/components/activities/ActivitiesExperience";
import { getPublishedActivities, getPublishedMoments } from "@/lib/cms-db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kegiatan & Program",
  description:
    "Jurnal kegiatan, agenda resmi, dan dokumentasi HIMA-TI Fakultas Sains dan Teknologi UIN Ar-Raniry Banda Aceh.",
};

export default async function ActivitiesPage() {
  const [activities, moments] = await Promise.all([
    getPublishedActivities(),
    getPublishedMoments(),
  ]);

  return <ActivitiesExperience activities={activities} moments={moments} />;
}
