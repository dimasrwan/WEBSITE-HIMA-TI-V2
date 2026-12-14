"use client";

import { useState } from "react";
import {
  Camera,
  X,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Trash2,
} from "lucide-react";
import { DPH_MEMBERS } from "@/data/leadership";
import type { MediaItem } from "@/lib/cms-types";
import { MediaPicker } from "@/components/admin/MediaPicker";

type DphMember = (typeof DPH_MEMBERS)[number];

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function MembersManager({
  initialMemberPhotos,
}: {
  initialMemberPhotos: Record<string, MediaItem>;
}) {
  const [photos, setPhotos] =
    useState<Record<string, MediaItem>>(initialMemberPhotos);
  const [editingMember, setEditingMember] = useState<DphMember | null>(null);
  const [draftPhoto, setDraftPhoto] = useState<MediaItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  const openEditor = (member: DphMember) => {
    setEditingMember(member);
    setDraftPhoto(photos[member.name] || null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMember) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/members", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          memberName: editingMember.name,
          photo: draftPhoto,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal menyimpan foto pengurus.");
      }
      setPhotos(data.memberPhotos || {});
      setEditingMember(null);
      showToast(
        "success",
        draftPhoto
          ? `Foto ${editingMember.name} berhasil diperbarui.`
          : `Foto ${editingMember.name} dihapus.`
      );
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Gagal menyimpan foto pengurus."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleQuickRemove = async (member: DphMember) => {
    try {
      const res = await fetch("/api/admin/members", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memberName: member.name, photo: null }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal menghapus foto.");
      }
      setPhotos(data.memberPhotos || {});
      showToast("success", `Foto ${member.name} dihapus.`);
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Gagal menghapus foto."
      );
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Toast */}
      {toast && (
        <div
          className={`fixed right-4 bottom-4 z-[70] flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium shadow-xl ${
            toast.type === "success"
              ? "border-[#292929] bg-[#191919] text-[#F5F5F5]"
              : "border-red-500/40 bg-red-600 text-white"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 size={16} className="text-[#F28E21]" />
          ) : (
            <AlertCircle size={16} />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#F5F5F5]">
          Foto Dewan Pengurus Harian
        </h1>
        <p className="mt-1 text-sm text-[#929292]">
          Unggah atau ganti foto resmi DPH HIMA-TI melalui Upload Manual atau
          Link Google Drive. Foto otomatis tampil di halaman Kepengurusan.
        </p>
      </div>

      {/* DPH Grid (4 Members) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {DPH_MEMBERS.map((member) => {
          const currentPhoto = photos[member.name];
          return (
            <div
              key={member.name}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#292929] bg-[#191919]"
            >
              <div className="relative aspect-[3/4] w-full bg-[#111111]">
                {currentPhoto?.url ? (
                  <img
                    src={currentPhoto.url}
                    alt={member.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#929292]/50">
                    <span className="font-display text-4xl font-semibold tracking-tight">
                      {getInitials(member.name)}
                    </span>
                    <span className="text-[11px]">Belum ada foto</span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F28E21]">
                    {member.role}
                  </p>
                  <h2 className="mt-1 font-display text-base font-bold text-[#F5F5F5]">
                    {member.name}
                  </h2>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-[#292929] pt-3">
                  <button
                    type="button"
                    onClick={() => openEditor(member)}
                    className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#F28E21] px-3 text-xs font-semibold text-[#111111] transition-colors hover:bg-[#ff9c33]"
                  >
                    <Camera size={14} />
                    <span>{currentPhoto ? "Ganti Foto" : "Tambah Foto"}</span>
                  </button>
                  {currentPhoto && (
                    <button
                      type="button"
                      onClick={() => handleQuickRemove(member)}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-500/25 bg-red-500/10 text-red-400 transition-colors hover:bg-red-500/20"
                      title="Hapus foto"
                      aria-label={`Hapus foto ${member.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Edit Photo Modal */}
      {editingMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-[3px] sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={`Atur Foto ${editingMember.name}`}
        >
          <form
            onSubmit={handleSave}
            className="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#2C2C2C] bg-[#141414] shadow-2xl"
          >
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#2C2C2C] px-5 py-4 sm:px-6">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F28E21]">
                  {editingMember.role}
                </p>
                <h2 className="mt-0.5 font-display text-lg font-bold text-[#F5F5F5]">
                  {editingMember.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditingMember(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#2C2C2C] bg-[#191919] text-[#929292] hover:border-[#F28E21]/50 hover:text-[#F5F5F5]"
                aria-label="Tutup modal"
              >
                <X size={17} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              <MediaPicker
                label="Foto Resmi Pengurus (Rasio Portrait 3:4 / 4:5)"
                folder="members"
                value={draftPhoto}
                onChange={setDraftPhoto}
              />
            </div>

            <div className="flex shrink-0 flex-col-reverse gap-2.5 border-t border-[#2C2C2C] bg-[#111111] px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
              <button
                type="button"
                onClick={() => setEditingMember(null)}
                className="min-h-[44px] w-full rounded-xl border border-[#2C2C2C] px-5 py-2.5 text-sm font-medium text-[#B8B5AE] hover:bg-white/[0.04] hover:text-[#F5F5F5] sm:w-auto"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#F28E21] px-6 py-2.5 text-sm font-semibold text-[#111111] hover:bg-[#ff9c33] disabled:opacity-60 sm:w-auto"
              >
                {saving && <Loader2 size={15} className="animate-spin" />}
                <span>{saving ? "Menyimpan..." : "Simpan Foto"}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
