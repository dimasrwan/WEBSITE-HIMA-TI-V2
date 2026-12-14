import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { ACTIVITIES, MOMENT_SLOTS } from "@/data/activities";
import type { CmsActivity, CmsDatabase, CmsMoment } from "@/lib/cms-types";
import { deleteManagedMediaFile } from "@/lib/media-storage";

const DB_PATH = path.join(process.cwd(), "data", "cms-db.json");

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function sanitizeText(input: unknown, maxLen = 4000): string {
  if (typeof input !== "string") return "";
  return input.replace(/[<>]/g, "").trim().slice(0, maxLen);
}

function buildInitialSeed(): CmsDatabase {
  const now = new Date().toISOString();

  const activities: CmsActivity[] = ACTIVITIES.map((a, idx) => ({
    id: `act-${idx + 1}`,
    slug: a.slug,
    title: a.title,
    category: a.category,
    eventDate: "",
    scheduleLabel: a.scheduleLabel,
    sourceRef: a.sourceRef,
    summary: a.summary,
    details: a.details,
    thumbnail: null,
    gallery: [],
    publishStatus: "published",
    featured: Boolean(a.featured),
    createdAt: now,
    updatedAt: now,
  }));

  const moments: CmsMoment[] = MOMENT_SLOTS.map((m, idx) => ({
    id: m.id,
    code: m.code,
    title: m.title,
    caption: m.caption,
    eventDate: "",
    category: m.category,
    photo: null,
    sortOrder: idx + 1,
    publishStatus: "published",
    createdAt: now,
    updatedAt: now,
  }));

  return { activities, moments };
}

export async function readCmsDb(): Promise<CmsDatabase> {
  try {
    const raw = await fs.readFile(DB_PATH, "utf8");
    const parsed = JSON.parse(raw) as CmsDatabase;
    if (Array.isArray(parsed.activities) && Array.isArray(parsed.moments)) {
      return parsed;
    }
  } catch {
    // Seed initial database on first run
  }

  const seeded = buildInitialSeed();
  await writeCmsDb(seeded);
  return seeded;
}

export async function writeCmsDb(db: CmsDatabase): Promise<void> {
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  const tmpPath = `${DB_PATH}.${crypto.randomBytes(4).toString("hex")}.tmp`;
  await fs.writeFile(tmpPath, JSON.stringify(db, null, 2), "utf8");
  await fs.rename(tmpPath, DB_PATH);
}

/**
 * Checks whether a local /uploads/ URL is still referenced by any activity or moment.
 */
export function isMediaUrlInUse(db: CmsDatabase, url: string): boolean {
  for (const act of db.activities) {
    if (act.thumbnail?.url === url) return true;
    if (act.gallery.some((g) => g.url === url)) return true;
  }
  for (const m of db.moments) {
    if (m.photo?.url === url) return true;
  }
  if (db.memberPhotos) {
    for (const photo of Object.values(db.memberPhotos)) {
      if (photo?.url === url) return true;
    }
  }
  return false;
}

export async function cleanupUnusedMediaUrls(
  db: CmsDatabase,
  candidateUrls: (string | null | undefined)[]
) {
  const unique = Array.from(new Set(candidateUrls.filter(Boolean) as string[]));
  for (const url of unique) {
    if (!isMediaUrlInUse(db, url)) {
      await deleteManagedMediaFile(url);
    }
  }
}

export async function getPublishedActivities(): Promise<CmsActivity[]> {
  const db = await readCmsDb();
  return db.activities.filter((a) => a.publishStatus === "published");
}

export async function getPublishedActivityBySlug(
  slug: string
): Promise<CmsActivity | null> {
  const db = await readCmsDb();
  return (
    db.activities.find(
      (a) => a.slug === slug && a.publishStatus === "published"
    ) || null
  );
}

export async function getPublishedMoments(): Promise<CmsMoment[]> {
  const db = await readCmsDb();
  return db.moments
    .filter((m) => m.publishStatus === "published")
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function getMemberPhotos(): Promise<Record<string, import("@/lib/cms-types").MediaItem>> {
  const db = await readCmsDb();
  return db.memberPhotos || {};
}
