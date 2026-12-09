import { NextRequest, NextResponse } from "next/server";
import { clearSessionCookie, verifySameOrigin } from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json(
      { error: "Permintaan ditolak (CSRF origin tidak valid)." },
      { status: 403 }
    );
  }

  const res = NextResponse.json({ ok: true });
  clearSessionCookie(res);
  return res;
}
