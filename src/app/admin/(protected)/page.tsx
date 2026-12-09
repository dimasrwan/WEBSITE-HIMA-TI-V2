import Link from "next/link";
import {
  CalendarDays,
  Images,
  CheckCircle2,
  FileEdit,
  ArrowRight,
} from "lucide-react";
import { readCmsDb } from "@/lib/cms-db";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const db = await readCmsDb();
  const totalActivities = db.activities.length;
  const publishedActivities = db.activities.filter(
    (a) => a.publishStatus === "published"
  ).length;
  const draftActivities = totalActivities - publishedActivities;

  const totalMoments = db.moments.length;
  const publishedMoments = db.moments.filter(
    (m) => m.publishStatus === "published"
  ).length;

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[#F5F5F5] sm:text-3xl">
          Ringkasan Dashboard
        </h1>
        <p className="mt-1 text-sm text-[#929292]">
          Kelola seluruh konten Kegiatan dan Arsip Momen resmi HIMA-TI FST UIN
          Ar-Raniry.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#292929] bg-[#191919] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#929292]">
              Total Kegiatan
            </span>
            <CalendarDays size={18} className="text-[#F28E21]" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-[#F5F5F5]">
            {totalActivities}
          </p>
          <p className="mt-1 text-xs text-[#929292]">
            {publishedActivities} dipublikasikan · {draftActivities} draft
          </p>
        </div>

        <div className="rounded-2xl border border-[#292929] bg-[#191919] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#929292]">
              Total Foto Arsip
            </span>
            <Images size={18} className="text-[#F28E21]" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-[#F5F5F5]">
            {totalMoments}
          </p>
          <p className="mt-1 text-xs text-[#929292]">
            {publishedMoments} tampil di website publik
          </p>
        </div>

        <div className="rounded-2xl border border-[#292929] bg-[#191919] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#929292]">
              Kegiatan Published
            </span>
            <CheckCircle2 size={18} className="text-[#F28E21]" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-[#F5F5F5]">
            {publishedActivities}
          </p>
          <p className="mt-1 text-xs text-[#929292]">
            Aktif pada halaman /activities
          </p>
        </div>

        <div className="rounded-2xl border border-[#292929] bg-[#191919] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#929292]">
              Kegiatan Draft
            </span>
            <FileEdit size={18} className="text-[#F28E21]" />
          </div>
          <p className="mt-3 font-display text-3xl font-bold text-[#F5F5F5]">
            {draftActivities}
          </p>
          <p className="mt-1 text-xs text-[#929292]">
            Disembunyikan dari pengunjung
          </p>
        </div>
      </div>

      {/* Management Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link
          href="/admin/activities"
          className="group flex items-center justify-between rounded-2xl border border-[#292929] bg-[#191919] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F28E21]"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F28E21]">
              Manajemen Konten
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-[#F5F5F5]">
              Kelola Kegiatan HIMA-TI
            </h2>
            <p className="mt-1 text-sm text-[#929292]">
              Tambah, edit, publikasikan, atau hapus agenda serta galeri foto
              kegiatan.
            </p>
          </div>
          <ArrowRight
            size={20}
            className="shrink-0 text-[#929292] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#F28E21]"
          />
        </Link>

        <Link
          href="/admin/moments"
          className="group flex items-center justify-between rounded-2xl border border-[#292929] bg-[#191919] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F28E21]"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F28E21]">
              Dokumentasi Visual
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-[#F5F5F5]">
              Kelola Arsip Momen
            </h2>
            <p className="mt-1 text-sm text-[#929292]">
              Unggah foto dokumentasi via file lokal atau link Google Drive dan
              atur urutannya.
            </p>
          </div>
          <ArrowRight
            size={20}
            className="shrink-0 text-[#929292] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#F28E21]"
          />
        </Link>
      </div>
    </div>
  );
}
