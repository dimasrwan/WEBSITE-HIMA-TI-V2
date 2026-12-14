import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import type { MediaItem } from "@/lib/cms-types";

const UPLOAD_ROOT = path.join(process.cwd(), "public", "uploads");
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_MIME_EXT: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

/**
 * Detect actual image type from magic bytes to prevent spoofed MIME types.
 */
export function detectImageMimeFromBytes(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "image/jpeg";
  }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a
  ) {
    return "image/png";
  }
  // WebP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }
  return null;
}

export async function saveImageBuffer(
  buf: Buffer,
  folder: "activities" | "moments" | "members" | "drive",
  sourceType: "upload" | "google-drive",
  sourceUrl?: string
): Promise<MediaItem> {
  if (buf.length === 0) {
    throw new Error("File gambar kosong.");
  }
  if (buf.length > MAX_FILE_BYTES) {
    throw new Error("Ukuran file melebihi batas maksimal 5 MB.");
  }

  const detectedMime = detectImageMimeFromBytes(buf);
  if (!detectedMime || !ALLOWED_MIME_EXT[detectedMime]) {
    throw new Error(
      "Format gambar tidak didukung. Gunakan JPG, JPEG, PNG, atau WebP."
    );
  }

  const ext = ALLOWED_MIME_EXT[detectedMime];
  const hash = crypto.createHash("sha256").update(buf).digest("hex").slice(0, 16);
  const filename = `${Date.now()}-${hash}${ext}`;
  const targetDir = path.join(UPLOAD_ROOT, folder);

  await fs.mkdir(targetDir, { recursive: true });
  await fs.writeFile(path.join(targetDir, filename), buf);

  return {
    url: `/uploads/${folder}/${filename}`,
    sourceType,
    ...(sourceUrl ? { sourceUrl } : {}),
  };
}

export function extractGoogleDriveFolderId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (host !== "drive.google.com" && host !== "docs.google.com") {
    return null;
  }

  // /drive/folders/<FOLDER_ID> or /drive/u/0/folders/<FOLDER_ID> or /folders/<FOLDER_ID>
  const folderMatch = parsed.pathname.match(/\/folders\/([a-zA-Z0-9_-]{10,})/);
  if (folderMatch?.[1]) return folderMatch[1];

  return null;
}

export interface DriveFolderImage {
  id: string;
  name: string;
  previewUrl: string;
  fileUrl: string;
}

/**
 * Lists image files inside a public Google Drive folder.
 * Uses Google Drive API v3 when GOOGLE_DRIVE_API_KEY is set,
 * otherwise parses the public embeddedfolderview HTML.
 */
export async function listGoogleDriveFolderImages(
  folderUrl: string
): Promise<{ folderId: string; files: DriveFolderImage[] }> {
  const folderId = extractGoogleDriveFolderId(folderUrl);
  if (!folderId) {
    throw new Error("Link folder Google Drive tidak valid.");
  }

  const apiKey = process.env.GOOGLE_DRIVE_API_KEY?.trim();
  if (apiKey) {
    const q = encodeURIComponent(
      `'${folderId}' in parents and mimeType contains 'image/' and trashed = false`
    );
    const apiUrl = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=files(id,name,mimeType)&pageSize=30&key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(apiUrl);
    if (res.ok) {
      const json = (await res.json()) as {
        files?: { id: string; name: string }[];
      };
      const files = (json.files || []).map((f) => ({
        id: f.id,
        name: f.name,
        previewUrl: `https://lh3.googleusercontent.com/d/${f.id}=w400`,
        fileUrl: `https://drive.google.com/file/d/${f.id}/view`,
      }));
      if (files.length > 0) return { folderId, files };
    }
  }

  // Fallback: public embeddedfolderview (works without API key for public folders)
  const embedUrl = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}#grid`;
  const res = await fetch(embedUrl, {
    redirect: "follow",
    headers: { "User-Agent": "HIMA-TI-CMS-MediaImporter/1.0" },
  });

  if (!res.ok) {
    throw new Error(
      "Folder Google Drive tidak dapat diakses. Pastikan izin berbagi folder diatur ke 'Siapa saja yang memiliki link' (Anyone with the link)."
    );
  }

  const html = await res.text();
  if (
    html.includes("ServiceLogin") ||
    html.includes("accounts.google.com")
  ) {
    throw new Error(
      "Folder Google Drive bersifat privat. Ubah izin berbagi folder ke 'Siapa saja yang memiliki link' (Anyone with the link)."
    );
  }

  const seen = new Set<string>();
  const files: DriveFolderImage[] = [];

  // Match file links in embeddedfolderview: /file/d/<ID>/view and nearby title
  const entryRegex =
    /href="https:\/\/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{10,})\/view[^"]*"[^>]*>[\s\S]*?(?:flip-entry-title">([^<]+)<)?/g;
  let match: RegExpExecArray | null;
  while ((match = entryRegex.exec(html)) !== null) {
    const id = match[1];
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const rawName = (match[2] || `Foto ${files.length + 1}`).trim();
    files.push({
      id,
      name: rawName,
      previewUrl: `https://lh3.googleusercontent.com/d/${id}=w400`,
      fileUrl: `https://drive.google.com/file/d/${id}/view`,
    });
    if (files.length >= 30) break;
  }

  if (files.length === 0) {
    throw new Error(
      "Tidak ditemukan file foto yang dapat diakses di dalam folder Google Drive ini. Pastikan folder berisi foto (JPG/PNG/WebP) dan izinnya publik."
    );
  }

  return { folderId, files };
}

/**
 * Extract Google Drive FILE_ID from common share URL formats:
 * - https://drive.google.com/file/d/FILE_ID/view?usp=sharing
 * - https://drive.google.com/open?id=FILE_ID
 * - https://drive.google.com/uc?id=FILE_ID&export=download
 * - https://drive.google.com/thumbnail?id=FILE_ID
 */
export function extractGoogleDriveFileId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (
    host !== "drive.google.com" &&
    host !== "docs.google.com" &&
    host !== "lh3.googleusercontent.com"
  ) {
    return null;
  }

  // /file/d/<FILE_ID>/...
  const fileMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]{10,})/);
  if (fileMatch?.[1]) return fileMatch[1];

  // /d/<FILE_ID>
  const dMatch = parsed.pathname.match(/\/d\/([a-zA-Z0-9_-]{10,})/);
  if (dMatch?.[1]) return dMatch[1];

  // ?id=<FILE_ID>
  const idParam = parsed.searchParams.get("id");
  if (idParam && /^[a-zA-Z0-9_-]{10,}$/.test(idParam)) {
    return idParam;
  }

  return null;
}

/**
 * Downloads an image from Google Drive (via Drive API v3 if GOOGLE_DRIVE_API_KEY
 * is set, otherwise via public direct download endpoints), validates its bytes,
 * and stores a local copy in public/uploads/drive/.
 */
export async function importImageFromGoogleDrive(
  shareUrl: string
): Promise<MediaItem> {
  const fileId = extractGoogleDriveFileId(shareUrl);
  if (!fileId) {
    throw new Error(
      "Link Google Drive tidak valid. Pastikan menggunakan format seperti https://drive.google.com/file/d/FILE_ID/view?usp=sharing"
    );
  }

  const apiKey = process.env.GOOGLE_DRIVE_API_KEY?.trim();
  const candidateUrls: string[] = [];

  if (apiKey) {
    candidateUrls.push(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media&key=${encodeURIComponent(apiKey)}`
    );
  }
  candidateUrls.push(
    `https://drive.google.com/uc?export=download&id=${encodeURIComponent(fileId)}`,
    `https://lh3.googleusercontent.com/d/${encodeURIComponent(fileId)}=w1600`
  );

  let lastError =
    "File Google Drive tidak dapat diakses. Pastikan izin berbagi diatur ke 'Siapa saja yang memiliki link' (Anyone with the link) dan file berupa gambar JPG/PNG/WebP.";

  for (const url of candidateUrls) {
    try {
      const res = await fetch(url, {
        redirect: "follow",
        headers: {
          "User-Agent": "HIMA-TI-CMS-MediaImporter/1.0",
        },
      });

      if (!res.ok) {
        if (res.status === 403 || res.status === 404) {
          lastError =
            "File Google Drive tidak dapat diakses (403/404). Pastikan izin berbagi file diatur ke publik ('Siapa saja yang memiliki link').";
        }
        continue;
      }

      const contentType = (res.headers.get("content-type") || "").toLowerCase();
      if (contentType.includes("text/html")) {
        lastError =
          "Google Drive mengembalikan halaman preview/login, bukan file gambar. Pastikan file bersifat publik ('Siapa saja yang memiliki link') dan ukurannya di bawah 5 MB.";
        continue;
      }

      const arrayBuf = await res.arrayBuffer();
      const buf = Buffer.from(arrayBuf);
      const detectedMime = detectImageMimeFromBytes(buf);
      if (!detectedMime) {
        lastError =
          "File dari Google Drive bukan gambar yang didukung (JPG, PNG, atau WebP).";
        continue;
      }

      return await saveImageBuffer(buf, "drive", "google-drive", shareUrl.trim());
    } catch {
      // Try next candidate URL
    }
  }

  throw new Error(lastError);
}

/**
 * Safely deletes a locally managed upload file inside public/uploads/.
 */
export async function deleteManagedMediaFile(url: string | null | undefined) {
  if (!url || !url.startsWith("/uploads/")) return;
  const relPath = url.replace(/^\/uploads\//, "");
  const fullPath = path.resolve(UPLOAD_ROOT, relPath);

  // Prevent path traversal outside public/uploads
  if (!fullPath.startsWith(UPLOAD_ROOT)) return;

  try {
    await fs.unlink(fullPath);
  } catch {
    // File may already be deleted
  }
}
