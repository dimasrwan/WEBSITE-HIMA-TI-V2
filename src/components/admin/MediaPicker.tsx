"use client";

import { useRef, useState } from "react";
import { Upload, Link2, Loader2, X, CheckCircle2, AlertCircle } from "lucide-react";
import type { MediaItem } from "@/lib/cms-types";

interface MediaPickerProps {
  label: string;
  folder: "activities" | "moments" | "members";
  value: MediaItem | null;
  onChange: (media: MediaItem | null) => void;
  helperText?: string;
}

const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export function MediaPicker({
  label,
  folder,
  value,
  onChange,
  helperText,
}: MediaPickerProps) {
  const [mode, setMode] = useState<"upload" | "drive">("upload");
  const [driveUrl, setDriveUrl] = useState("");
  const [draggingOver, setDraggingOver] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadFile = async (file: File) => {
    setError(null);
    setSuccess(null);

    if (!ALLOWED_TYPES.includes(file.type.toLowerCase())) {
      setError("Format file tidak didukung. Gunakan JPG, JPEG, PNG, atau WebP.");
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      setError("Ukuran file terlalu besar. Maksimal 5 MB.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal mengunggah gambar.");
      }
      onChange(data.media);
      setSuccess("Foto berhasil diunggah.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal mengunggah gambar.");
    } finally {
      setLoading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadFile(file);
  };

  const handleDrop = async (e: React.DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setDraggingOver(false);
    if (loading) return;
    const file = e.dataTransfer.files?.[0];
    if (file) await uploadFile(file);
  };

  const handleDriveImport = async () => {
    if (!driveUrl.trim()) {
      setError("Tempelkan link berbagi Google Drive terlebih dahulu.");
      return;
    }
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/import-drive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: driveUrl.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          data.error || "Gagal mengambil gambar dari Google Drive."
        );
      }
      onChange(data.media);
      setDriveUrl("");
      setSuccess("Foto berhasil diimpor dari Google Drive.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Gagal mengambil gambar dari Google Drive."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3 rounded-xl border border-[#292929] bg-[#141414] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B8B5AE]">
          {label}
        </label>
        <div className="inline-flex rounded-lg border border-[#292929] bg-[#111111] p-0.5 text-xs">
          <button
            type="button"
            onClick={() => {
              setMode("upload");
              setError(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-medium transition-colors ${
              mode === "upload"
                ? "bg-[#F28E21] text-[#111111]"
                : "text-[#929292] hover:text-[#F5F5F5]"
            }`}
          >
            <Upload size={13} />
            <span>Upload Manual</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("drive");
              setError(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-medium transition-colors ${
              mode === "drive"
                ? "bg-[#F28E21] text-[#111111]"
                : "text-[#929292] hover:text-[#F5F5F5]"
            }`}
          >
            <Link2 size={13} />
            <span>Google Drive</span>
          </button>
        </div>
      </div>

      {value?.url && (
        <div className="relative overflow-hidden rounded-lg border border-[#292929] bg-[#111111]">
          <img
            src={value.url}
            alt={value.alt || label}
            className="h-44 w-full object-cover"
          />
          <div className="flex items-center justify-between gap-2 border-t border-[#292929] bg-[#191919] px-3 py-2 text-xs text-[#929292]">
            <span className="truncate">
              Sumber:{" "}
              <strong className="font-medium text-[#F5F5F5]">
                {value.sourceType === "google-drive"
                  ? "Google Drive"
                  : "Upload Manual"}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => {
                onChange(null);
                setSuccess(null);
              }}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-red-400 transition-colors hover:bg-red-500/10"
            >
              <X size={13} />
              <span>Hapus</span>
            </button>
          </div>
        </div>
      )}

      {mode === "upload" ? (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            disabled={loading}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDraggingOver(true);
            }}
            onDragLeave={() => setDraggingOver(false)}
            onDrop={handleDrop}
            disabled={loading}
            className={`flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-6 text-center transition-colors disabled:opacity-60 ${
              draggingOver
                ? "border-[#F28E21] bg-[#F28E21]/10 text-[#F28E21]"
                : "border-[#383838] bg-[#111111] text-[#B8B5AE] hover:border-[#F28E21] hover:text-[#F5F5F5]"
            }`}
          >
            {loading ? (
              <>
                <Loader2 size={20} className="animate-spin text-[#F28E21]" />
                <span className="text-sm font-medium">Mengunggah gambar...</span>
              </>
            ) : (
              <>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#191919] text-[#F28E21]">
                  <Upload size={18} />
                </span>
                <span className="text-sm font-medium">
                  {value
                    ? "Tarik & lepas foto ke sini, atau klik untuk mengganti"
                    : "Tarik & lepas foto ke sini, atau klik untuk memilih"}
                </span>
                <span className="text-[11px] text-[#929292]">
                  Format JPG, JPEG, PNG, WebP · Maksimal 5 MB
                </span>
              </>
            )}
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="url"
              value={driveUrl}
              onChange={(e) => setDriveUrl(e.target.value)}
              placeholder="https://drive.google.com/file/d/FILE_ID/view?usp=sharing"
              disabled={loading}
              className="flex-1 rounded-lg border border-[#292929] bg-[#111111] px-3 py-2 text-sm text-[#F5F5F5] placeholder:text-[#929292]/60 focus:border-[#F28E21] focus:outline-none"
            />
            <button
              type="button"
              onClick={handleDriveImport}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F28E21] px-4 py-2 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#ff9c33] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Memproses...</span>
                </>
              ) : (
                <span>Ambil Foto</span>
              )}
            </button>
          </div>
          <p className="text-[11px] leading-relaxed text-[#929292]">
            Pastikan izin berbagi file Google Drive diatur ke{" "}
            <strong className="font-medium text-[#F5F5F5]">
              &ldquo;Siapa saja yang memiliki link&rdquo; (Anyone with the link)
            </strong>
            . Sistem akan mengunduh salinan gambar secara aman ke storage
            website.
          </p>
        </div>
      )}

      {helperText && !error && !success && (
        <p className="text-xs text-[#929292]">{helperText}</p>
      )}

      {error && (
        <p className="flex items-start gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
          <AlertCircle size={14} className="mt-0.5 shrink-0 text-red-400" />
          <span>{error}</span>
        </p>
      )}

      {success && (
        <p className="flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300">
          <CheckCircle2 size={14} className="shrink-0 text-emerald-400" />
          <span>{success}</span>
        </p>
      )}
    </div>
  );
}
