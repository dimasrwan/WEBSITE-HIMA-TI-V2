import type { Metadata } from "next";
import { OrganizationDirectory } from "@/components/organization/OrganizationDirectory";
import { getMemberPhotos } from "@/lib/cms-db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kepengurusan 2026/2027",
  description:
    "Struktur kepengurusan resmi HIMA-TI Fakultas Sains dan Teknologi UIN Ar-Raniry Banda Aceh periode 2026/2027.",
};

export default async function OrganizationPage({
  searchParams,
}: {
  searchParams: Promise<{ division?: string }>;
}) {
  const [{ division }, memberPhotos] = await Promise.all([
    searchParams,
    getMemberPhotos(),
  ]);

  return (
    <OrganizationDirectory
      initialDivision={division || "all"}
      memberPhotos={memberPhotos}
    />
  );
}
