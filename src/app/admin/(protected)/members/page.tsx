import { getMemberPhotos } from "@/lib/cms-db";
import { MembersManager } from "@/components/admin/MembersManager";

export const dynamic = "force-dynamic";

export default async function AdminMembersPage() {
  const memberPhotos = await getMemberPhotos();
  return <MembersManager initialMemberPhotos={memberPhotos} />;
}
