import type { Metadata } from "next";
import { OrganizationDirectory } from "@/components/organization/OrganizationDirectory";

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
  const { division } = await searchParams;

  return <OrganizationDirectory initialDivision={division || "all"} />;
}
