"use client";

import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  Star,
  CheckCircle2,
  AlertCircle,
  Image as ImageIcon,
} from "lucide-react";
import type { CmsActivity, MediaItem, PublishStatus } from "@/lib/cms-types";
import { MediaPicker } from "@/components/admin/MediaPicker";
import { AdminSelect } from "@/components/admin/AdminSelect";

function toSlug(val: string) {
  return val
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

interface ActivityFormState {
  title: string;
  slug: string;
  category: string;
  eventDate: string;
  scheduleLabel: string;
  sourceRef: string;
  summary: string;
  details: string;
  thumbnail: MediaItem | null;
  gallery: MediaItem[];
  publishStatus: PublishStatus;
  featured: boolean;
}

const EMPTY_FORM: ActivityFormState = {
  title: "",
  slug: "",
  category: "Kaderisasi & Akademik",
  eventDate: "",
  scheduleLabel: "Agenda Wajib Periode",
  sourceRef: "HIMA-TI 2026/2027",
  summary: "",
  details: "",
  thumbnail: null,
  gallery: [],
  publishStatus: "published",
  featured: false,
};

export function ActivitiesManager({
  initialActivities,
}: {
  initialActivities: CmsActivity[];
}) {
  const [activities, setActivities] = useState<CmsActivity[]>(initialActivities);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ActivityFormState>(EMPTY_FORM);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<CmsActivity | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setSlugTouched(false);
    setModalOpen(true);
  };

  const openEdit = (act: CmsActivity) => {
    setEditingId(act.id);
    setForm({
      title: act.title,
      slug: act.slug,
      category: act.category,
      eventDate: act.eventDate || "",
      scheduleLabel: act.scheduleLabel,
      sourceRef: act.sourceRef,
      summary: act.summary,
      details: act.details,
      thumbnail: act.thumbnail,
      gallery: act.gallery || [],
      publishStatus: act.publishStatus,
      featured: Boolean(act.featured),
    });
    setSlugTouched(true);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const endpoint = editingId
        ? `/api/admin/activities/${editingId}`
        : "/api/admin/activities";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal menyimpan kegiatan.");
      }

      const listRes = await fetch("/api/admin/activities");
      const listData = await listRes.json();
      if (listRes.ok && Array.isArray(listData.activities)) {
        setActivities(listData.activities);
      }

      setModalOpen(false);
      showToast(
        "success",
        editingId
          ? "Kegiatan berhasil diperbarui."
          : "Kegiatan baru berhasil ditambahkan."
      );
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Gagal menyimpan kegiatan."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/activities/${deleteTarget.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal menghapus kegiatan.");
      }
      setActivities((prev) => prev.filter((a) => a.id !== deleteTarget.id));
      setDeleteTarget(null);
      showToast("success", "Kegiatan dan file foto tak terpakai berhasil dihapus.");
    } catch (err) {
      showToast(
        "error",
        err instanceof Error ? err.message : "Gagal menghapus kegiatan."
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
            Kelola Kegiatan
          </h1>
          <p className="mt-1 text-sm text-[#929292]">
            Kelola dan publikasikan agenda kegiatan resmi HIMA-TI.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#F28E21] px-4 py-2.5 text-sm font-semibold text-[#111111] transition-all duration-200 hover:bg-[#ff9c33] active:scale-[0.99] sm:min-h-[44px] sm:w-auto"
        >
          <Plus size={17} />
          <span>Tambah Kegiatan</span>
        </button>
      </div>

      {/* Mobile & Tablet Card List */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:hidden">
        {activities.map((act) => (
          <article
            key={act.id}
            className="flex flex-col justify-between rounded-[14px] border border-[#2B2B2B] bg-[#191919] p-4 transition-colors active:bg-[#1E1E1E]"
          >
            <div className="flex items-start gap-3.5">
              {/* Left Thumbnail */}
              <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl border border-[#2B2B2B] bg-[#111111]">
                {act.thumbnail?.url ? (
                  <img
                    src={act.thumbnail.url}
                    alt={act.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[#929292]/50">
                    <ImageIcon size={20} />
                  </div>
                )}
              </div>

              {/* Right Content */}
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex items-start gap-1.5">
                  <h2 className="line-clamp-2 font-display text-[15px] font-semibold leading-snug text-[#F5F5F5]">
                    {act.title}
                  </h2>
                  {act.featured && (
                    <Star
                      size={13}
                      className="mt-1 shrink-0 fill-[#F28E21] text-[#F28E21]"
                    />
                  )}
                </div>

                <p className="truncate text-xs text-[#929292]">
                  {act.category}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                      act.publishStatus === "published"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-amber-500/15 text-amber-400"
                    }`}
                  >
                    {act.publishStatus === "published" ? "Published" : "Draft"}
                  </span>
                  <span className="truncate text-[11px] text-[#787570]">
                    {act.eventDate || act.scheduleLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Action Row */}
            <div className="mt-3.5 flex items-center gap-2.5 border-t border-[#2B2B2B] pt-3">
              <button
                type="button"
                onClick={() => openEdit(act)}
                className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#2B2B2B] bg-[#141414] px-3 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#F28E21] hover:text-[#F28E21]"
              >
                <Pencil size={13} />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(act)}
                className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-red-500/25 bg-red-500/10 px-3 text-xs font-medium text-red-400 transition-colors hover:bg-red-500/20"
              >
                <Trash2 size={13} />
                <span>Hapus</span>
              </button>
            </div>
          </article>
        ))}

        {activities.length === 0 && (
          <div className="rounded-[14px] border border-[#2B2B2B] bg-[#191919] px-5 py-10 text-center text-sm text-[#929292] md:col-span-2">
            Belum ada kegiatan. Klik &ldquo;Tambah Kegiatan&rdquo; untuk
            memulai.
          </div>
        )}
      </div>

      {/* Desktop Table (Unchanged) */}
      <div className="hidden overflow-hidden rounded-2xl border border-[#292929] bg-[#191919] lg:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-[#292929] bg-[#141414] text-xs uppercase tracking-[0.1em] text-[#929292]">
              <tr>
                <th className="px-5 py-3.5">Kegiatan</th>
                <th className="px-4 py-3.5">Kategori</th>
                <th className="px-4 py-3.5">Tanggal / Jadwal</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Diperbarui</th>
                <th className="px-5 py-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#292929]">
              {activities.map((act) => (
                <tr key={act.id} className="transition-colors hover:bg-white/[0.02]">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3.5">
                      <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-[#292929] bg-[#111111]">
                        {act.thumbnail?.url ? (
                          <img
                            src={act.thumbnail.url}
                            alt={act.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-[#929292]/50">
                            <ImageIcon size={16} />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate font-semibold text-[#F5F5F5]">
                            {act.title}
                          </p>
                          {act.featured && (
                            <Star
                              size={13}
                              className="shrink-0 fill-[#F28E21] text-[#F28E21]"
                            />
                          )}
                        </div>
                        <p className="truncate text-xs text-[#929292]">
                          /activities/{act.slug}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-xs font-medium text-[#B8B5AE]">
                    {act.category}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#929292]">
                    {act.eventDate || act.scheduleLabel}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        act.publishStatus === "published"
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-amber-500/15 text-amber-400"
                      }`}
                    >
                      {act.publishStatus === "published" ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#929292]">
                    {new Date(act.updatedAt).toLocaleDateString("id-ID", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openEdit(act)}
                        className="rounded-lg p-2 text-[#929292] transition-colors hover:bg-white/[0.06] hover:text-[#F28E21]"
                        aria-label={`Edit ${act.title}`}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(act)}
                        className="rounded-lg p-2 text-[#929292] transition-colors hover:bg-red-500/10 hover:text-red-400"
                        aria-label={`Hapus ${act.title}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {activities.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-sm text-[#929292]"
                  >
                    Belum ada kegiatan. Klik &ldquo;Tambah Kegiatan&rdquo; untuk
                    memulai.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal (Fixed Header + Scrollable Grouped Body + Sticky Footer) */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2.5 backdrop-blur-[3px] sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? "Edit Kegiatan" : "Tambah Kegiatan"}
        >
          <form
            onSubmit={handleSave}
            className="flex max-h-[92vh] w-full max-w-[820px] flex-col overflow-hidden rounded-2xl border border-[#303030] bg-[#191919] shadow-2xl sm:max-h-[85vh]"
          >
            {/* 1. Sticky Modal Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#303030] bg-[#191919] px-5 py-4 sm:px-7 sm:py-5">
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold tracking-tight text-[#F5F5F5] sm:text-xl">
                  {editingId ? "Edit Kegiatan" : "Tambah Kegiatan"}
                </h2>
                <p className="mt-0.5 text-xs text-[#929292]">
                  {editingId
                    ? "Perbarui informasi dan dokumentasi kegiatan."
                    : "Tambahkan informasi dan dokumentasi kegiatan resmi HIMA-TI."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#303030] bg-[#141414] text-[#929292] transition-colors hover:border-[#F28E21]/50 hover:text-[#F5F5F5]"
                aria-label="Tutup modal"
              >
                <X size={17} />
              </button>
            </div>

            {/* 2. Scrollable Grouped Form Body */}
            <div className="flex-1 space-y-7 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              {/* SECTION A: Informasi Kegiatan */}
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="h-[1px] w-4 bg-[#F28E21]" aria-hidden="true" />
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F28E21]">
                    Informasi Kegiatan
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#929292]">
                      Judul Kegiatan *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.title}
                      onChange={(e) => {
                        const title = e.target.value;
                        setForm((prev) => ({
                          ...prev,
                          title,
                          slug: slugTouched ? prev.slug : toSlug(title),
                        }));
                      }}
                      placeholder="Contoh: Organization and Academic Training (OAT)"
                      className="min-h-[44px] w-full rounded-xl border border-[#303030] bg-[#111111] px-3.5 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#929292]/55 transition-colors duration-200 focus:border-[#F28E21] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#929292]">
                      Slug URL
                    </label>
                    <input
                      type="text"
                      value={form.slug}
                      onChange={(e) => {
                        setSlugTouched(true);
                        setForm((prev) => ({
                          ...prev,
                          slug: toSlug(e.target.value),
                        }));
                      }}
                      placeholder="otomatis-dari-judul"
                      className="min-h-[44px] w-full rounded-xl border border-[#303030] bg-[#141414] px-3.5 py-2.5 font-mono text-xs text-[#B8B5AE] transition-colors duration-200 focus:border-[#F28E21] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#929292]">
                      Kategori *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.category}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          category: e.target.value,
                        }))
                      }
                      placeholder="Kaderisasi & Akademik"
                      className="min-h-[44px] w-full rounded-xl border border-[#303030] bg-[#111111] px-3.5 py-2.5 text-sm text-[#F5F5F5] transition-colors duration-200 focus:border-[#F28E21] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#929292]">
                      Tanggal Kegiatan
                    </label>
                    <input
                      type="date"
                      value={form.eventDate}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          eventDate: e.target.value,
                        }))
                      }
                      className="min-h-[44px] w-full rounded-xl border border-[#303030] bg-[#111111] px-3.5 py-2.5 text-sm text-[#F5F5F5] transition-colors duration-200 focus:border-[#F28E21] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#929292]">
                      Label Jadwal
                    </label>
                    <input
                      type="text"
                      value={form.scheduleLabel}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          scheduleLabel: e.target.value,
                        }))
                      }
                      placeholder="Agenda Wajib Periode / Tahunan"
                      className="min-h-[44px] w-full rounded-xl border border-[#303030] bg-[#111111] px-3.5 py-2.5 text-sm text-[#F5F5F5] transition-colors duration-200 focus:border-[#F28E21] focus:outline-none"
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
                      ariaLabel="Status publikasi kegiatan"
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
              </div>

              {/* SECTION B: Konten Kegiatan */}
              <div className="space-y-4 border-t border-[#303030] pt-6">
                <div className="flex items-center gap-2.5">
                  <span className="h-[1px] w-4 bg-[#F28E21]" aria-hidden="true" />
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F28E21]">
                    Konten Kegiatan
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#929292]">
                      Ringkasan Singkat
                    </label>
                    <textarea
                      rows={3}
                      value={form.summary}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          summary: e.target.value,
                        }))
                      }
                      placeholder="Ringkasan singkat kegiatan untuk tampilan daftar agenda..."
                      className="w-full rounded-xl border border-[#303030] bg-[#111111] px-3.5 py-3 text-sm leading-relaxed text-[#F5F5F5] placeholder:text-[#929292]/55 transition-colors duration-200 focus:border-[#F28E21] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#929292]">
                      Deskripsi Lengkap
                    </label>
                    <textarea
                      rows={5}
                      value={form.details}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          details: e.target.value,
                        }))
                      }
                      placeholder="Isi lengkap kegiatan untuk halaman detail..."
                      className="w-full rounded-xl border border-[#303030] bg-[#111111] px-3.5 py-3 text-sm leading-relaxed text-[#F5F5F5] placeholder:text-[#929292]/55 transition-colors duration-200 focus:border-[#F28E21] focus:outline-none"
                    />
                  </div>

                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#303030] bg-[#141414] px-4 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#F28E21]/40">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          featured: e.target.checked,
                        }))
                      }
                      className="h-4 w-4 accent-[#F28E21]"
                    />
                    <span>Jadikan Agenda Unggulan di halaman Kegiatan</span>
                  </label>
                </div>
              </div>

              {/* SECTION C: Dokumentasi Kegiatan */}
              <div className="space-y-4 border-t border-[#303030] pt-6">
                <div className="flex items-center gap-2.5">
                  <span className="h-[1px] w-4 bg-[#F28E21]" aria-hidden="true" />
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F28E21]">
                    Dokumentasi Kegiatan
                  </h3>
                </div>

                {/* Thumbnail */}
                <MediaPicker
                  label="Foto Utama / Thumbnail"
                  folder="activities"
                  value={form.thumbnail}
                  onChange={(media) =>
                    setForm((prev) => ({ ...prev, thumbnail: media }))
                  }
                />

                {/* Gallery */}
                <div className="space-y-3">
                  <MediaPicker
                    label="Tambah Foto ke Galeri Kegiatan"
                    folder="activities"
                    value={null}
                    onChange={(media) => {
                      if (!media) return;
                      setForm((prev) => ({
                        ...prev,
                        gallery: [...prev.gallery, media],
                      }));
                    }}
                    helperText={`Galeri saat ini: ${form.gallery.length} foto.`}
                  />
                  {form.gallery.length > 0 && (
                    <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                      {form.gallery.map((g, i) => (
                        <div
                          key={`${g.url}-${i}`}
                          className="group relative overflow-hidden rounded-lg border border-[#303030]"
                        >
                          <img
                            src={g.url}
                            alt={`Galeri ${i + 1}`}
                            className="aspect-[4/3] w-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                gallery: prev.gallery.filter(
                                  (_, idx) => idx !== i
                                ),
                              }))
                            }
                            className="absolute top-1 right-1 rounded-full bg-black/75 p-1 text-white transition-colors hover:bg-red-600"
                            aria-label="Hapus foto galeri"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 3. Sticky Modal Footer */}
            <div className="flex shrink-0 flex-col-reverse gap-2.5 border-t border-[#303030] bg-[#161616] px-5 py-4 sm:flex-row sm:items-center sm:justify-end sm:gap-3 sm:px-7">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="min-h-[44px] w-full rounded-xl border border-[#303030] bg-transparent px-5 py-2.5 text-sm font-medium text-[#B8B5AE] transition-colors hover:border-[#4A4A4A] hover:bg-white/[0.04] hover:text-[#F5F5F5] sm:w-auto"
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
                      : "Simpan Kegiatan"}
                </span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-[2px]">
          <div className="w-full max-w-md rounded-2xl border border-[#292929] bg-[#191919] p-6 shadow-2xl">
            <h3 className="font-display text-lg font-bold text-[#F5F5F5]">
              Hapus Kegiatan?
            </h3>
            <p className="mt-2 text-sm text-[#929292]">
              Kegiatan{" "}
              <strong className="font-semibold text-[#F5F5F5]">
                {deleteTarget.title}
              </strong>{" "}
              beserta foto yang tidak digunakan lagi akan dihapus permanen.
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
