import { readCmsDb } from "@/lib/cms-db";
import { MomentsManager } from "@/components/admin/MomentsManager";

export const dynamic = "force-dynamic";

export default async function AdminMomentsPage() {
  const db = await readCmsDb();
  const sorted = [...db.moments].sort((a, b) => a.sortOrder - b.sortOrder);
  return <MomentsManager initialMoments={sorted} />;
}
