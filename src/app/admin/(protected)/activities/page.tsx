import { readCmsDb } from "@/lib/cms-db";
import { ActivitiesManager } from "@/components/admin/ActivitiesManager";

export const dynamic = "force-dynamic";

export default async function AdminActivitiesPage() {
  const db = await readCmsDb();
  return <ActivitiesManager initialActivities={db.activities} />;
}
