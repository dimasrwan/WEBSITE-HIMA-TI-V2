"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  Search,
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  AlertCircle,
  Image as ImageIcon,
} from "lucide-react";
import type { CmsMoment, MediaItem, PublishStatus } from "@/lib/cms-types";
import { MediaPicker } from "@/components/admin/MediaPicker";
import { AdminSelect } from "@/components/admin/AdminSelect";

interface MomentFormState {
  title: string;
  caption: string;
  eventDate: string;
  category: string;
  photo: MediaItem | null;
  photos: MediaItem[];
  sortOrder: number;
  publishStatus: PublishStatus;
}

const EMPTY_FORM: MomentFormState = {
  title: "",
  caption: "",
  eventDate: "",
  category: "Dokumentasi",
  photo: null,
  photos: [],
  sortOrder: 1,
  publishStatus: "published",
};

export function MomentsManager({
  initialMoments,
}: {
  initialMoments: CmsMoment[];
}) {
  const [moments, setMoments] = useState<CmsMoment[]>(initialMoments);
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState<"order" | "date-desc" | "date-asc">("order");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<MomentFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<CmsMoment | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  const categories = useMemo(() => {
    const set = new Set(moments.map((m) => m.category).filter(Boolean));
    return Array.from(set);
  }, [moments]);

  const filteredMoments = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = moments.filter((m) => {
      if (categoryFilter !== "all" && m.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        m.title.toLowerCase().includes(q) ||
        m.caption.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
      );
    });

    if (sortBy === "date-desc") {
      return [...list].sort((a, b) =>
        (b.eventDate || b.updatedAt).localeCompare(a.eventDate || a.updatedAt)
      );
    }
    if (sortBy === "date-asc") {
      return [...list].sort((a, b) =>
        (a.eventDate || a.updatedAt).localeCompare(b.eventDate || b.updatedAt)
      );
    }
    return [...list].sort((a, b) => a.sortOrder - b.sortOrder);
  }, [moments, query, categoryFilter, sortBy]);

  const openCreate = () => {
    const maxOrder = moments.reduce((m, item) => Math.max(m, item.sortOrder), 0);
    setEditingId(null);
    setForm({ ...EMPTY_FORM, sortOrder: maxOrder + 1 });
    setModalOpen(true);
  };

  const openEdit = (m: CmsMoment) => {
    setEditingId(m.id);
    setForm({
      title: m.title,
      caption: m.caption,
      eventDate: m.eventDate || "",
      category: m.category,
      photo: m.photo,
      photos: m.photos || [],
      sortOrder: m.sortOrder,
      publishStatus: m.publishStatus,
    });
    setModalOpen(true);
  };

  const refreshMoments = async () => {
    const res = await fetch("/api/admin/moments");
    const data = await res.json();
    if (res.ok && Array.isArray(data.moments)) {
      setMoments(data.moments);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const endpoint = editingId
        ? `/api/admin/moments/${editingId}`
        : "/api/admin/moments";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal menyimpan foto arsip.");
      }

      await refreshMoments();
      setModalOpen(false);
      showToast(
        "success",
        editingId
          ? "Foto arsip berhasil diperbarui."
          : "Foto arsip baru berhasil ditambahkan."
      );
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Gagal menyimpan foto arsip."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleReorder = async (moment: CmsMoment, delta: number) => {
    const nextOrder = Math.max(1, moment.sortOrder + delta);
    try {
      const res = await fetch(`/api/admin/moments/${moment.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sortOrder: nextOrder }),
      });
      if (res.ok) {
        await refreshMoments();
      }
    } catch {
      showToast("error", "Gagal mengubah urutan foto.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/moments/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal menghapus foto arsip.");
      }
      setMoments((prev) => prev.filter((m) => m.id !== deleteTarget.id));
      setDeleteTarget(null);
      showToast("success", "Foto arsip berhasil dihapus.");
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Gagal menghapus foto arsip."
      );
    } finally {
      setDeleting(false);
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
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[#F5F5F5]">
            Arsip Momen HIMA-TI
          </h1>
          <p className="mt-1 text-sm text-[#929292]">
            Kelola foto dokumentasi via Upload Manual atau Link Google Drive.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F28E21] px-4 py-2.5 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#ff9c33]"
        >
          <Plus size={16} />
          <span>Tambah Foto Arsip</span>
        </button>
      </div>

      {/* Search, Filter & Sort */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#292929] bg-[#191919] p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            size={15}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#929292]"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari judul atau keterangan momen..."
            className="w-full rounded-xl border border-[#292929] bg-[#111111] py-2 pr-3 pl-9 text-sm text-[#F5F5F5] placeholder:text-[#929292]/60 focus:border-[#F28E21] focus:outline-none"
          />
        </div>
        <AdminSelect
          value={categoryFilter}
          onChange={setCategoryFilter}
          ariaLabel="Filter kategori arsip momen"
          className="w-full sm:w-48"
          options={[
            { value: "all", label: "Semua Kategori" },
            ...categories.map((cat) => ({ value: cat, label: cat })),
          ]}
        />
        <AdminSelect
          value={sortBy}
          onChange={(val) =>
            setSortBy(val as "order" | "date-desc" | "date-asc")
          }
          ariaLabel="Urutkan arsip momen"
          className="w-full sm:w-44"
          options={[
            { value: "order", label: "Urutan Tampil" },
            { value: "date-desc", label: "Tanggal Terbaru" },
            { value: "date-asc", label: "Tanggal Terlama" },
          ]}
        />
      </div>

      {/* Grid Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredMoments.map((m) => (
          <div
            key={m.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#292929] bg-[#191919]"
          >
            <div className="relative aspect-[16/10] w-full bg-[#111111]">
              {m.photo?.url ? (
                <img
                  src={m.photo.url}
                  alt={m.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-1 text-[#929292]/50">
                  <ImageIcon size={22} />
                  <span className="text-[11px]">Belum ada foto</span>
                </div>
              )}
              <span
                className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                  m.publishStatus === "published"
                    ? "bg-emerald-600 text-white"
                    : "bg-black/80 text-[#B8B5AE]"
                }`}
              >
                {m.publishStatus === "published" ? "Published" : "Draft"}
              </span>
              <span className="absolute top-2.5 right-2.5 rounded-full bg-black/70 px-2 py-0.5 text-[10px] font-medium text-[#F5F5F5]">
                #{m.sortOrder}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#F28E21]">
                    {m.category}
                  </span>
                  <span className="text-[#929292]">
                    {m.eventDate || "Tanpa tanggal"}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-[#F5F5F5]">
                  {m.title}
                </h3>
                {m.caption && (
                  <p className="line-clamp-2 text-xs leading-relaxed text-[#929292]">
                    {m.caption}
                  </p>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#292929] pt-3">
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleReorder(m, -1)}
                    className="rounded-lg border border-[#292929] p-1.5 text-[#929292] hover:border-[#F28E21] hover:text-[#F28E21]"
                    title="Geser urutan ke atas"
                  >
                    <ArrowUp size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleReorder(m, 1)}
                    className="rounded-lg border border-[#292929] p-1.5 text-[#929292] hover:border-[#F28E21] hover:text-[#F28E21]"
                    title="Geser urutan ke bawah"
                  >
                    <ArrowDown size={13} />
                  </button>
                </div>

                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => openEdit(m)}
                    className="rounded-lg p-1.5 text-[#929292] hover:bg-white/[0.06] hover:text-[#F28E21]"
                    aria-label={`Edit ${m.title}`}
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(m)}
                    className="rounded-lg p-1.5 text-[#929292] hover:bg-red-500/10 hover:text-red-400"
                    aria-label={`Hapus ${m.title}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal (Fixed Header + Scrollable Body + Sticky Footer) */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2.5 backdrop-blur-[3px] sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? "Edit Foto Arsip" : "Tambah Foto Arsip"}
        >
          <form
            onSubmit={handleSave}
            className="flex max-h-[92vh] w-full max-w-[740px] flex-col overflow-hidden rounded-2xl border border-[#2C2C2C] bg-[#141414] shadow-2xl animate-[fadeScale_220ms_ease-out] motion-reduce:animate-none sm:max-h-[85vh]"
          >
            {/* Sticky Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#2C2C2C] bg-[#141414] px-5 py-4 sm:px-7 sm:py-5">
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold tracking-tight text-[#F5F5F5] sm:text-xl">
                  {editingId ? "Edit Foto Arsip" : "Tambah Foto Arsip"}
                </h2>
                <p className="mt-0.5 text-xs text-[#929292]">
                  {editingId
                    ? "Perbarui informasi, urutan tampil, atau foto dokumentasi."
                    : "Tambahkan foto dokumentasi baru ke Arsip Momen HIMA-TI."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#2C2C2C] bg-[#191919] text-[#929292] transition-colors hover:border-[#F28E21]/50 hover:text-[#F5F5F5]"
                aria-label="Tutup modal"
              >
                <X size={17} />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              {/* Detail Momen */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#929292]">
                    Judul / Nama Momen *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, title: e.target.value }))
                    }
                    placeholder="Contoh: Pelantikan Bersama ORMAWA FST"
                    className="min-h-[44px] w-full rounded-xl border border-[#2C2C2C] bg-[#111111] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#929292]/55 transition-colors duration-200 focus:border-[#F28E21] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5 sm:col-span-2">
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#929292]">
                    Deskripsi Singkat (Opsional)
                  </label>
                  <textarea
                    rows={3}
                    value={form.caption}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, caption: e.target.value }))
                    }
                    placeholder="Keterangan singkat dokumentasi..."
                    className="w-full rounded-xl border border-[#2C2C2C] bg-[#111111] px-3.5 py-3 text-sm leading-relaxed text-[#F5F5F5] placeholder:text-[#929292]/55 transition-colors duration-200 focus:border-[#F28E21] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#929292]">
                    Kategori / Album
                  </label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, category: e.target.value }))
                    }
                    placeholder="Kaderisasi"
                    className="min-h-[44px] w-full rounded-xl border border-[#2C2C2C] bg-[#111111] px-3.5 py-2.5 text-sm text-[#F5F5F5] transition-colors duration-200 focus:border-[#F28E21] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#929292]">
                    Tanggal Dokumentasi
                  </label>
                  <input
                    type="date"
                    value={form.eventDate}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, eventDate: e.target.value }))
                    }
                    className="min-h-[44px] w-full rounded-xl border border-[#2C2C2C] bg-[#111111] px-3.5 py-2.5 text-sm text-[#F5F5F5] transition-colors duration-200 focus:border-[#F28E21] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#929292]">
                    Urutan Tampil
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={form.sortOrder}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        sortOrder: Math.max(1, Number(e.target.value) || 1),
                      }))
                    }
                    className="min-h-[44px] w-full rounded-xl border border-[#2C2C2C] bg-[#111111] px-3.5 py-2.5 text-sm text-[#F5F5F5] transition-colors duration-200 focus:border-[#F28E21] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#929292]">
                    Status Publikasi
                  </label>
                  <AdminSelect
                    value={form.publishStatus}
                    onChange={(val) =>
                      setForm((prev) => ({
                        ...prev,
                        publishStatus: val as PublishStatus,
                      }))
                    }
                    ariaLabel="Status publikasi momen"
                    options={[
                      {
                        value: "published",
                        label: "Published (Tampil di Publik)",
                      },
                      { value: "draft", label: "Draft (Disembunyikan)" },
                    ]}
                  />
                </div>
              </div>

              {/* Foto Momen (Upload Manual Drag & Drop + Google Drive File / Folder Album) */}
              <div className="space-y-3 border-t border-[#2C2C2C] pt-5">
                <MediaPicker
                  label="Foto Momen / Album Folder Google Drive"
                  folder="moments"
                  value={form.photo}
                  onChange={(media) =>
                    setForm((prev) => ({ ...prev, photo: media }))
                  }
                  onSelectAllFolder={(items) =>
                    setForm((prev) => ({
                      ...prev,
                      photo: items[0] || prev.photo,
                      photos: items,
                    }))
                  }
                />
                {form.photos.length > 1 && (
                  <div className="flex items-center justify-between rounded-xl border border-[#F28E21]/30 bg-[#F28E21]/10 px-3.5 py-2.5 text-xs text-[#F5F5F5]">
                    <span>
                      Album aktif:{" "}
                      <strong className="text-[#F28E21]">
                        {form.photos.length} foto
                      </strong>{" "}
                      akan ditampilkan di Lightbox Arsip Momen.
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, photos: [] }))
                      }
                      className="text-xs font-medium text-red-400 hover:underline"
                    >
                      Hapus Album
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Sticky Footer */}
            <div className="flex shrink-0 flex-col-reverse gap-2.5 border-t border-[#2C2C2C] bg-[#111111] px-5 py-4 sm:flex-row sm:items-center sm:justify-end sm:gap-3 sm:px-7">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="min-h-[44px] w-full rounded-xl border border-[#2C2C2C] bg-transparent px-5 py-2.5 text-sm font-medium text-[#B8B5AE] transition-colors hover:border-[#4A4A4A] hover:bg-white/[0.04] hover:text-[#F5F5F5] sm:w-auto"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#F28E21] px-6 py-2.5 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#ff9c33] disabled:opacity-60 sm:w-auto"
              >
                {saving && <Loader2 size={15} className="animate-spin" />}
                <span>
                  {saving
                    ? "Menyimpan..."
                    : editingId
                      ? "Simpan Perubahan"
                      : "Simpan Foto"}
                </span>
              </button>
            </div>
          </form>

          <style jsx>{`
            @keyframes fadeScale {
              from {
                opacity: 0;
                transform: scale(0.97) translateY(6px);
              }
              to {
                opacity: 1;
                transform: scale(1) translateY(0);
              }
            }
          `}</style>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-md rounded-2xl border border-[#292929] bg-[#191919] p-6 shadow-2xl">
            <h3 className="font-display text-lg font-bold text-[#F5F5F5]">
              Hapus Foto Arsip?
            </h3>
            <p className="mt-2 text-sm text-[#929292]">
              Foto{" "}
              <strong className="font-semibold text-[#F5F5F5]">
                {deleteTarget.title}
              </strong>{" "}
              akan dihapus permanen dari Arsip Momen.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-[#292929] px-4 py-2 text-sm font-medium text-[#B8B5AE] hover:bg-white/[0.04] hover:text-[#F5F5F5]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleting && <Loader2 size={14} className="animate-spin" />}
                <span>Ya, Hapus</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
