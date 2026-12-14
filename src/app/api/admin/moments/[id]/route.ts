import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminApi } from "@/lib/admin-auth";
import {
  cleanupUnusedMediaUrls,
  readCmsDb,
  sanitizeText,
  writeCmsDb,
} from "@/lib/cms-db";
import type { MediaItem, PublishStatus } from "@/lib/cms-types";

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

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req);
  if ("error" in auth) return auth.error;

  try {
    const { id } = await context.params;
    const body = await req.json();
    const db = await readCmsDb();
    const idx = db.moments.findIndex((m) => m.id === id);
    if (idx === -1) {
      return NextResponse.json(
        { error: "Foto arsip tidak ditemukan." },
        { status: 404 }
      );
    }

    const existing = db.moments[idx];
    const oldPhotoUrl = existing.photo?.url;

    const title = sanitizeText(body.title ?? existing.title, 200);
    const caption = sanitizeText(body.caption ?? existing.caption, 400);
    const category = sanitizeText(body.category ?? existing.category, 80);
    const eventDate = sanitizeText(body.eventDate ?? existing.eventDate, 20);
    const publishStatus: PublishStatus =
      body.publishStatus === "draft"
        ? "draft"
        : body.publishStatus === "published"
          ? "published"
          : existing.publishStatus;
    const sortOrder =
      typeof body.sortOrder === "number" && Number.isFinite(body.sortOrder)
        ? Math.max(1, Math.round(body.sortOrder))
        : existing.sortOrder;
    const photo =
      body.photo === undefined ? existing.photo : parseMediaItem(body.photo);
    const photos: MediaItem[] | undefined =
      body.photos === undefined
        ? existing.photos
        : Array.isArray(body.photos)
          ? body.photos
              .map(parseMediaItem)
              .filter(
                (item: MediaItem | null): item is MediaItem => item !== null
              )
          : existing.photos;

    if (!title) {
      return NextResponse.json(
        { error: "Judul momen wajib diisi." },
        { status: 400 }
      );
    }

    const updated = {
      ...existing,
      title,
      caption,
      category,
      eventDate,
      publishStatus,
      sortOrder,
      photo: photo || (photos && photos[0]) || null,
      photos,
      updatedAt: new Date().toISOString(),
    };

    db.moments[idx] = updated;
    await writeCmsDb(db);
    await cleanupUnusedMediaUrls(db, [oldPhotoUrl]);

    revalidatePath("/");
    revalidatePath("/activities");

    return NextResponse.json({ ok: true, moment: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui foto arsip." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req);
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  const db = await readCmsDb();
  const idx = db.moments.findIndex((m) => m.id === id);
  if (idx === -1) {
    return NextResponse.json(
      { error: "Foto arsip tidak ditemukan." },
      { status: 404 }
    );
  }

  const [removed] = db.moments.splice(idx, 1);
  await writeCmsDb(db);
  await cleanupUnusedMediaUrls(db, [removed.photo?.url]);

  revalidatePath("/");
  revalidatePath("/activities");

  return NextResponse.json({ ok: true, id });
}
