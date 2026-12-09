import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";
import { getPublishedActivityBySlug } from "@/lib/cms-db";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const activity = await getPublishedActivityBySlug(slug);
  if (!activity) return { title: "Kegiatan Tidak Ditemukan" };
  return {
    title: activity.title,
    description: activity.summary,
  };
}

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const activity = await getPublishedActivityBySlug(slug);

  if (!activity) {
    notFound();
  }

  return (
    <article className="bg-[#101010] pt-32 pb-24 md:pt-36 md:pb-28">
      <div className="editorial-container max-w-5xl">
        <Link
          href="/activities"
          className="mb-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#929292] transition-colors hover:text-[#F28E21]"
        >
          <ArrowLeft size={14} />
          <span>Kembali ke Kegiatan</span>
        </Link>

        <div className="space-y-6 pb-12">
          <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.2em]">
            <span className="text-[#F28E21]">{activity.category}</span>
            <span className="text-[#F2F0EB]/25">&bull;</span>
            <span className="text-[#929292]">
              {activity.eventDate || activity.scheduleLabel}
            </span>
            {activity.sourceRef && (
              <>
                <span className="text-[#F2F0EB]/25">&bull;</span>
                <span className="text-[#929292]">{activity.sourceRef}</span>
              </>
            )}
          </div>
          <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#F2F0EB] md:text-6xl">
            {activity.title}
          </h1>
          <p className="text-base leading-relaxed text-[#929292] md:text-lg">
            {activity.summary}
          </p>
        </div>

        {activity.thumbnail?.url ? (
          <div className="mb-12 overflow-hidden rounded-xl border border-[#F2F0EB]/10">
            <img
              src={activity.thumbnail.url}
              alt={activity.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        ) : (
          <EditorialPlaceholder
            code="AGENDA RESMI"
            label={activity.title}
            sublabel="Ruang dokumentasi foto resmi HIMA-TI FST UIN Ar-Raniry"
            className="mb-12 aspect-[16/9] w-full"
          />
        )}

        <div className="space-y-6 border-t border-[#F2F0EB]/12 pt-10 text-base leading-relaxed whitespace-pre-line text-[#F2F0EB]/85">
          <p>{activity.details}</p>
        </div>

        {activity.gallery.length > 0 && (
          <div className="mt-14 space-y-6 border-t border-[#F2F0EB]/12 pt-10">
            <h2 className="font-display text-xl font-semibold text-[#F2F0EB] md:text-2xl">
              Galeri Dokumentasi
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activity.gallery.map((photo, idx) => (
                <div
                  key={`${photo.url}-${idx}`}
                  className="overflow-hidden rounded-lg border border-[#F2F0EB]/10 bg-[#161616]"
                >
                  <img
                    src={photo.url}
                    alt={`${activity.title} — Foto ${idx + 1}`}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
