import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/admin-auth";
import { importImageFromGoogleDrive } from "@/lib/media-storage";

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("error" in auth) return auth.error;

  try {
    const body = await req.json();
    const url = typeof body.url === "string" ? body.url : "";

    if (!url.trim()) {
      return NextResponse.json(
        { error: "Link Google Drive wajib diisi." },
        { status: 400 }
      );
    }

    const media = await importImageFromGoogleDrive(url);
    return NextResponse.json({ ok: true, media });
  } catch (err) {
    const message =
      err instanceof Error
        ? err.message
        : "Gagal mengambil gambar dari Google Drive.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
