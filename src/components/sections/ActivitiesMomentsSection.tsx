import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";
import { ParallaxLayer } from "@/components/motion/ParallaxLayer";
import { getPublishedActivities } from "@/lib/cms-db";

export async function ActivitiesMomentsSection() {
  const activities = await getPublishedActivities();
  const featured = activities.find((a) => a.featured) || activities[0];
  const compactItems = activities
    .filter((a) => a.slug !== featured?.slug)
    .slice(0, 2);

  if (!featured) return null;

  return (
    <section className="bg-[#0E0E0E] py-20 text-[#F2F0EB] md:py-32">
      <div className="editorial-container">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 md:mb-16 md:flex-row md:items-end">
          <div className="space-y-2.5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#8A857C]">
              Kegiatan &amp; Dokumentasi
            </p>
            <h2 className="font-display text-[clamp(2.1rem,5vw,4.2rem)] font-medium leading-[1.04] tracking-[-0.03em]">
              Agenda dan Dokumentasi Pilihan
            </h2>
          </div>
          <Link
            href="/activities"
            className="group hidden min-h-[44px] items-center gap-2 text-sm text-[#F2F0EB] transition-colors hover:text-[#F28E21] md:inline-flex lg:min-h-0"
          >
            <span className="border-b border-[#F2F0EB]/30 pb-0.5 group-hover:border-[#F28E21]">
              Lihat Seluruh Kegiatan
            </span>
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* 1. Featured Event (16:9 Large Visual) */}
        <Link
          href={`/activities/${featured.slug}`}
          className="group mb-10 grid grid-cols-1 items-center gap-6 md:mb-14 lg:grid-cols-12 lg:gap-10"
        >
          <div className="overflow-hidden lg:col-span-7">
            <ParallaxLayer offset={20}>
              {featured.thumbnail?.url ? (
                <img
                  src={featured.thumbnail.url}
                  alt={featured.title}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
              ) : (
                <EditorialPlaceholder
                  label={featured.title}
                  sublabel="Dokumentasi resmi periode 2026/2027"
                  className="aspect-[16/9] w-full transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
              )}
            </ParallaxLayer>
          </div>
          <div className="space-y-3 lg:col-span-5 lg:space-y-4 lg:pl-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#F28E21]">
              {featured.category}
            </p>
            <h3 className="font-display text-2xl font-medium leading-tight tracking-[-0.02em] text-[#F2F0EB] transition-colors group-hover:text-[#F28E21] sm:text-3xl md:text-4xl">
              {featured.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#929292] md:text-base">
              {featured.summary}
            </p>
            <p className="pt-1 text-xs text-[#706C65]">{featured.sourceRef}</p>
          </div>
        </Link>

        {/* 2 & 3. Compact Horizontal Editorial Items */}
        <div className="grid grid-cols-1 divide-y divide-[#F2F0EB]/12 border-y border-[#F2F0EB]/12 md:grid-cols-2 md:divide-x md:divide-y-0">
          {compactItems.map((item, idx) => (
            <Link
              key={item.slug}
              href={`/activities/${item.slug}`}
              className={`group flex items-center gap-4 py-5 transition-colors sm:gap-6 md:py-7 ${
                idx === 0 ? "md:pr-8 lg:pr-10" : "md:pl-8 lg:pl-10"
              }`}
            >
              {/* Left Thumbnail */}
              <div className="w-24 shrink-0 overflow-hidden sm:w-32 md:w-36">
                {item.thumbnail?.url ? (
                  <img
                    src={item.thumbnail.url}
                    alt={item.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <EditorialPlaceholder
                    label={item.category}
                    className="aspect-[4/3] w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                )}
              </div>

              {/* Right Category & Title */}
              <div className="min-w-0 flex-1 space-y-1.5">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#F28E21]">
                  {item.category}
                </p>
                <h3 className="font-display text-base font-medium leading-snug text-[#F2F0EB] transition-colors group-hover:text-[#F28E21] sm:text-lg md:text-xl">
                  {item.title}
                </h3>
                <p className="hidden text-xs text-[#787570] lg:block">
                  {item.scheduleLabel}
                </p>
              </div>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-[#787570] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F28E21]"
              />
            </Link>
          ))}
        </div>

        {/* Mobile Bottom Link */}
        <div className="mt-6 md:hidden">
          <Link
            href="/activities"
            className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#F2F0EB] transition-colors hover:text-[#F28E21]"
          >
            <span className="border-b border-[#F2F0EB]/30 pb-0.5 group-hover:border-[#F28E21]">
              Lihat Seluruh Kegiatan
            </span>
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
