import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";
import { ACTIVITIES } from "@/data/activities";

export function generateStaticParams() {
  return ACTIVITIES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const activity = ACTIVITIES.find((a) => a.slug === slug);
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
  const activity = ACTIVITIES.find((a) => a.slug === slug);

  if (!activity) {
    notFound();
  }

  return (
    <article className="bg-[#101010] pt-36 pb-28">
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
            <span className="text-[#929292]">{activity.scheduleLabel}</span>
            <span className="text-[#F2F0EB]/25">&bull;</span>
            <span className="text-[#929292]">{activity.sourceRef}</span>
          </div>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-[#F2F0EB] md:text-6xl">
            {activity.title}
          </h1>
          <p className="text-lg leading-relaxed text-[#929292]">
            {activity.summary}
          </p>
        </div>

        <EditorialPlaceholder
          code={activity.status.toUpperCase()}
          label={activity.title}
          sublabel="Ruang dokumentasi foto resmi HIMA-TI FST UIN Ar-Raniry"
          className="mb-12 aspect-[16/9] w-full"
        />

        <div className="space-y-6 border-t border-[#F2F0EB]/12 pt-10 text-base leading-relaxed text-[#F2F0EB]/85">
          <p>{activity.details}</p>
        </div>
      </div>
    </article>
  );
}
