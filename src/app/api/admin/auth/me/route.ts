import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-auth";

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("error" in auth) return auth.error;

  return NextResponse.json({
    authenticated: true,
    user: { username: auth.session.sub, role: auth.session.role },
  });
}
