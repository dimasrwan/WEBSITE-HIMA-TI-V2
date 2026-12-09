import { NextRequest, NextResponse } from "next/server";
import {
  attachSessionCookie,
  verifyCredentials,
  verifySameOrigin,
} from "@/lib/admin-auth";

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json(
      { error: "Permintaan ditolak (CSRF origin tidak valid)." },
      { status: 403 }
    );
  }

  try {
    const body = await req.json();
    const username = typeof body.username === "string" ? body.username : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!username.trim() || !password) {
      return NextResponse.json(
        { error: "Username dan password wajib diisi." },
        { status: 400 }
      );
    }

    if (!verifyCredentials(username, password)) {
      return NextResponse.json(
        { error: "Username atau password salah." },
        { status: 401 }
      );
    }

    const res = NextResponse.json({
      ok: true,
      user: { username: username.trim(), role: "admin" },
    });
    attachSessionCookie(res, username.trim());
    return res;
  } catch {
    return NextResponse.json(
      { error: "Format permintaan tidak valid." },
      { status: 400 }
    );
  }
}
