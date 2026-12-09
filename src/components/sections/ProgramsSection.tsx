import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";
import { ACTIVITIES } from "@/data/activities";

export function ProgramsSection() {
  const [featured, second, ...others] = ACTIVITIES;

  return (
    <section className="bg-[#0E0E0E] py-32 text-[#F2F0EB] md:py-44">
      <div className="editorial-container">
        <div className="mb-20 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="text-sm text-[#8A857C]">Program &amp; Agenda</p>
            <h2 className="font-display text-[clamp(2.4rem,5vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.03em]">
              Ruang gerak &amp; kaderisasi.
            </h2>
          </div>
          <Link
            href="/activities"
            className="group inline-flex items-center gap-2 text-sm text-[#F2F0EB] transition-colors hover:text-[#F28E21]"
          >
            <span className="border-b border-[#F2F0EB]/30 pb-0.5 group-hover:border-[#F28E21]">
              Semua agenda
            </span>
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Featured Story — Full-Width Editorial Spread */}
        <Link
          href={`/activities/${featured.slug}`}
          className="group mb-24 grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
        >
          <div className="overflow-hidden lg:col-span-7">
            <EditorialPlaceholder
              label={featured.title}
              sublabel="Dokumentasi resmi periode 2026/2027"
              className="aspect-[16/10] w-full transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            />
          </div>
          <div className="space-y-5 lg:col-span-5 lg:pl-6">
            <p className="text-sm text-[#F28E21]">{featured.category}</p>
            <h3 className="font-display text-3xl font-medium leading-tight tracking-[-0.02em] text-[#F2F0EB] transition-colors group-hover:text-[#F28E21] md:text-4xl">
              {featured.title}
            </h3>
            <p className="text-base leading-relaxed text-[#929292]">
              {featured.summary}
            </p>
            <p className="pt-2 text-xs text-[#706C65]">{featured.sourceRef}</p>
          </div>
        </Link>

        {/* Asymmetric Secondary Spread */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Tall Editorial Feature */}
          <Link
            href={`/activities/${second.slug}`}
            className="group space-y-6 lg:col-span-6"
          >
            <div className="overflow-hidden">
              <EditorialPlaceholder
                label={second.title}
                sublabel={second.sourceRef}
                className="aspect-[4/5] w-full transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
            </div>
            <div className="space-y-3">
              <p className="text-sm text-[#F28E21]">{second.category}</p>
              <h3 className="font-display text-2xl font-medium leading-snug text-[#F2F0EB] transition-colors group-hover:text-[#F28E21] md:text-3xl">
                {second.title}
              </h3>
              <p className="max-w-lg text-sm leading-relaxed text-[#929292]">
                {second.summary}
              </p>
            </div>
          </Link>

          {/* Right Column: Stacked Editorial Entries */}
          <div className="flex flex-col justify-between space-y-14 lg:col-span-5 lg:col-start-8 lg:pt-12">
            {others.map((item) => (
              <Link
                key={item.slug}
                href={`/activities/${item.slug}`}
                className="group block space-y-5"
              >
                <div className="overflow-hidden">
                  <EditorialPlaceholder
                    label={item.title}
                    sublabel={item.sourceRef}
                    className="aspect-[16/10] w-full transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-[#F28E21]">{item.category}</p>
                  <h3 className="font-display text-2xl font-medium text-[#F2F0EB] transition-colors group-hover:text-[#F28E21]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#929292]">
                    {item.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
