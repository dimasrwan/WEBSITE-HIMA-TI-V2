import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminApi } from "@/lib/admin-auth";
import { readCmsDb, sanitizeText, writeCmsDb } from "@/lib/cms-db";
import type { CmsMoment, MediaItem, PublishStatus } from "@/lib/cms-types";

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
  const moments = [...db.moments].sort((a, b) => a.sortOrder - b.sortOrder);
  return NextResponse.json({ moments });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("error" in auth) return auth.error;

  try {
    const body = await req.json();
    const title = sanitizeText(body.title, 200);
    const caption = sanitizeText(body.caption, 400);
    const category = sanitizeText(body.category, 80) || "Dokumentasi";
    const eventDate = sanitizeText(body.eventDate, 20);
    const publishStatus: PublishStatus =
      body.publishStatus === "draft" ? "draft" : "published";
    const photo = parseMediaItem(body.photo);
    const photos: MediaItem[] = Array.isArray(body.photos)
      ? body.photos
          .map(parseMediaItem)
          .filter((item: MediaItem | null): item is MediaItem => item !== null)
      : [];

    if (!title) {
      return NextResponse.json(
        { error: "Judul momen wajib diisi." },
        { status: 400 }
      );
    }

    const db = await readCmsDb();
    const maxOrder = db.moments.reduce(
      (max, item) => Math.max(max, item.sortOrder),
      0
    );
    const nextOrder =
      typeof body.sortOrder === "number" && Number.isFinite(body.sortOrder)
        ? Math.max(1, Math.round(body.sortOrder))
        : maxOrder + 1;

    const now = new Date().toISOString();
    const newMoment: CmsMoment = {
      id: `moment-${crypto.randomBytes(5).toString("hex")}`,
      code: `ARC—${String(db.moments.length + 1).padStart(2, "0")}`,
      title,
      caption,
      eventDate,
      category,
      photo: photo || photos[0] || null,
      ...(photos.length > 0 ? { photos } : {}),
      sortOrder: nextOrder,
      publishStatus,
      createdAt: now,
      updatedAt: now,
    };

    db.moments.push(newMoment);
    await writeCmsDb(db);

    revalidatePath("/");
    revalidatePath("/activities");

    return NextResponse.json({ ok: true, moment: newMoment }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menambahkan foto arsip." },
      { status: 400 }
    );
  }
}
