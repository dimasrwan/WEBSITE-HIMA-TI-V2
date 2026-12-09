import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminApi } from "@/lib/admin-auth";
import { readCmsDb, sanitizeText, slugify, writeCmsDb } from "@/lib/cms-db";
import type { CmsActivity, MediaItem, PublishStatus } from "@/lib/cms-types";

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

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("error" in auth) return auth.error;

  const db = await readCmsDb();
  return NextResponse.json({ activities: db.activities });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req);
  if ("error" in auth) return auth.error;

  try {
    const body = await req.json();
    const title = sanitizeText(body.title, 200);
    const category = sanitizeText(body.category, 100);
    const summary = sanitizeText(body.summary, 600);
    const details = sanitizeText(body.details, 6000);
    const eventDate = sanitizeText(body.eventDate, 20);
    const scheduleLabel =
      sanitizeText(body.scheduleLabel, 80) ||
      (eventDate ? eventDate : "Agenda Organisasi");
    const sourceRef = sanitizeText(body.sourceRef, 120) || "HIMA-TI 2026/2027";
    const publishStatus: PublishStatus =
      body.publishStatus === "published" ? "published" : "draft";
    const featured = Boolean(body.featured);

    if (!title) {
      return NextResponse.json(
        { error: "Judul kegiatan wajib diisi." },
        { status: 400 }
      );
    }
    if (!category) {
      return NextResponse.json(
        { error: "Kategori kegiatan wajib diisi." },
        { status: 400 }
      );
    }

    const db = await readCmsDb();
    const baseSlug = slugify(
      typeof body.slug === "string" && body.slug.trim() ? body.slug : title
    );
    let uniqueSlug = baseSlug || `kegiatan-${Date.now()}`;
    let suffix = 2;
    while (db.activities.some((a) => a.slug === uniqueSlug)) {
      uniqueSlug = `${baseSlug}-${suffix++}`;
    }

    const thumbnail = parseMediaItem(body.thumbnail);
    const gallery: MediaItem[] = Array.isArray(body.gallery)
      ? body.gallery
          .map(parseMediaItem)
          .filter((item: MediaItem | null): item is MediaItem => item !== null)
      : [];

    const now = new Date().toISOString();
    const newActivity: CmsActivity = {
      id: `act-${crypto.randomBytes(6).toString("hex")}`,
      slug: uniqueSlug,
      title,
      category,
      eventDate,
      scheduleLabel,
      sourceRef,
      summary: summary || details.slice(0, 180),
      details: details || summary,
      thumbnail,
      gallery,
      publishStatus,
      featured,
      createdAt: now,
      updatedAt: now,
    };

    if (featured) {
      db.activities = db.activities.map((a) => ({ ...a, featured: false }));
    }

    db.activities.unshift(newActivity);
    await writeCmsDb(db);

    revalidatePath("/");
    revalidatePath("/activities");
    revalidatePath(`/activities/${newActivity.slug}`);

    return NextResponse.json({ ok: true, activity: newActivity }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Gagal menambahkan kegiatan." },
      { status: 400 }
    );
  }
}
