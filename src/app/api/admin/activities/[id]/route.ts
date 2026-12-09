import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminApi } from "@/lib/admin-auth";
import {
  cleanupUnusedMediaUrls,
  readCmsDb,
  sanitizeText,
  slugify,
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
    ...(typeof obj.alt === "string" && obj.alt.trim()
      ? { alt: sanitizeText(obj.alt, 200) }
      : {}),
  };
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req);
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  const db = await readCmsDb();
  const activity = db.activities.find((a) => a.id === id);
  if (!activity) {
    return NextResponse.json(
      { error: "Kegiatan tidak ditemukan." },
      { status: 404 }
    );
  }
  return NextResponse.json({ activity });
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
    const idx = db.activities.findIndex((a) => a.id === id);
    if (idx === -1) {
      return NextResponse.json(
        { error: "Kegiatan tidak ditemukan." },
        { status: 404 }
      );
    }

    const existing = db.activities[idx];
    const oldMediaUrls = [
      existing.thumbnail?.url,
      ...existing.gallery.map((g) => g.url),
    ];

    const title = sanitizeText(body.title ?? existing.title, 200);
    const category = sanitizeText(body.category ?? existing.category, 100);
    const eventDate = sanitizeText(body.eventDate ?? existing.eventDate, 20);
    const scheduleLabel =
      sanitizeText(body.scheduleLabel ?? existing.scheduleLabel, 80) ||
      eventDate ||
      "Agenda Organisasi";
    const sourceRef = sanitizeText(body.sourceRef ?? existing.sourceRef, 120);
    const summary = sanitizeText(body.summary ?? existing.summary, 600);
    const details = sanitizeText(body.details ?? existing.details, 6000);
    const publishStatus: PublishStatus =
      body.publishStatus === "published"
        ? "published"
        : body.publishStatus === "draft"
          ? "draft"
          : existing.publishStatus;
    const featured =
      typeof body.featured === "boolean" ? body.featured : existing.featured;

    if (!title) {
      return NextResponse.json(
        { error: "Judul kegiatan wajib diisi." },
        { status: 400 }
      );
    }

    let nextSlug = existing.slug;
    if (typeof body.slug === "string" && body.slug.trim()) {
      const candidate = slugify(body.slug);
      if (
        candidate &&
        !db.activities.some((a) => a.id !== id && a.slug === candidate)
      ) {
        nextSlug = candidate;
      }
    }

    const thumbnail =
      body.thumbnail === undefined
        ? existing.thumbnail
        : parseMediaItem(body.thumbnail);
    const gallery: MediaItem[] =
      body.gallery === undefined
        ? existing.gallery
        : Array.isArray(body.gallery)
          ? body.gallery
              .map(parseMediaItem)
              .filter((item: MediaItem | null): item is MediaItem => item !== null)
          : existing.gallery;

    if (featured) {
      db.activities = db.activities.map((a) =>
        a.id === id ? a : { ...a, featured: false }
      );
    }

    const updated = {
      ...existing,
      slug: nextSlug,
      title,
      category,
      eventDate,
      scheduleLabel,
      sourceRef,
      summary,
      details,
      thumbnail,
      gallery,
      publishStatus,
      featured,
      updatedAt: new Date().toISOString(),
    };

    db.activities[idx] = updated;
    await writeCmsDb(db);
    await cleanupUnusedMediaUrls(db, oldMediaUrls);

    revalidatePath("/");
    revalidatePath("/activities");
    revalidatePath(`/activities/${existing.slug}`);
    revalidatePath(`/activities/${updated.slug}`);

    return NextResponse.json({ ok: true, activity: updated });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui kegiatan." },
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
  const idx = db.activities.findIndex((a) => a.id === id);
  if (idx === -1) {
    return NextResponse.json(
      { error: "Kegiatan tidak ditemukan." },
      { status: 404 }
    );
  }

  const [removed] = db.activities.splice(idx, 1);
  await writeCmsDb(db);
  await cleanupUnusedMediaUrls(db, [
    removed.thumbnail?.url,
    ...removed.gallery.map((g) => g.url),
  ]);

  revalidatePath("/");
  revalidatePath("/activities");
  revalidatePath(`/activities/${removed.slug}`);

  return NextResponse.json({ ok: true, id });
}
