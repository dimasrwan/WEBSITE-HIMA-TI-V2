import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminApi } from "@/lib/admin-auth";
import {
  cleanupUnusedMediaUrls,
  readCmsDb,
  sanitizeText,
  writeCmsDb,
} from "@/lib/cms-db";
import type { MediaItem } from "@/lib/cms-types";

function parseMediaItem(input: unknown): MediaItem | null {
  if (!input || typeof input !== "object") return null;
  const obj = input as Record<string, unknown>;
  if (typeof obj.url !== "string" || !obj.url.trim()) return null;
  const sourceType =
    obj.sourceType === "google-drive"
      ? "google-drive"
      : obj.sourceType === "placeholder"
        ? "placeholder"
        : "upload";
  return {
    url: obj.url.trim(),
    sourceType,
    ...(typeof obj.sourceUrl === "string" && obj.sourceUrl.trim()
      ? { sourceUrl: obj.sourceUrl.trim() }
      : {}),
  };
}

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("error" in auth) return auth.error;

  const db = await readCmsDb();
  return NextResponse.json({ memberPhotos: db.memberPhotos || {} });
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("error" in auth) return auth.error;

  try {
    const body = await req.json();
    const memberName = sanitizeText(body.memberName, 160);
    if (!memberName) {
      return NextResponse.json(
        { error: "Nama pengurus wajib diisi." },
        { status: 400 }
      );
    }

    const db = await readCmsDb();
    if (!db.memberPhotos) db.memberPhotos = {};

    const oldUrl = db.memberPhotos[memberName]?.url;
    const nextPhoto = parseMediaItem(body.photo);

    if (nextPhoto) {
      db.memberPhotos[memberName] = nextPhoto;
    } else {
      delete db.memberPhotos[memberName];
    }

    await writeCmsDb(db);
    await cleanupUnusedMediaUrls(db, [oldUrl]);

    revalidatePath("/");
    revalidatePath("/organization");

    return NextResponse.json({
      ok: true,
      memberName,
      photo: nextPhoto,
      memberPhotos: db.memberPhotos,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal menyimpan foto pengurus." },
      { status: 400 }
    );
  }
}
