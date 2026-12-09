import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";
import { DPH_MEMBERS, TOTAL_MEMBERS } from "@/data/leadership";
import { ORGANIZATION } from "@/data/organization";

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function PeopleSection() {
  return (
    <section className="bg-[#0E0E0E] py-32 text-[#F2F0EB] md:py-44">
      <div className="editorial-container">
        <div className="mb-20 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-7">
            <p className="text-sm text-[#8A857C]">
              Kepengurusan {ORGANIZATION.period}
            </p>
            <h2 className="font-display text-[clamp(2.4rem,5vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.03em]">
              Orang-orang di balik HIMA-TI.
            </h2>
          </div>
          <div className="space-y-4 lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-[#929292]">
              Ditetapkan melalui SK Dekan Fakultas Sains dan Teknologi UIN
              Ar-Raniry Banda Aceh untuk periode {ORGANIZATION.period}.
            </p>
            <Link
              href="/organization"
              className="group inline-flex items-center gap-2 text-sm text-[#F2F0EB] transition-colors hover:text-[#F28E21]"
            >
              <span className="border-b border-[#F2F0EB]/30 pb-0.5 group-hover:border-[#F28E21]">
                Lihat seluruh {TOTAL_MEMBERS} pengurus
              </span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* Staggered Editorial Portraits (Not identical SaaS cards) */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {DPH_MEMBERS.map((member, idx) => (
            <article
              key={member.name}
              className={`group space-y-4 ${idx % 2 === 1 ? "lg:mt-14" : ""}`}
            >
              <div className="overflow-hidden">
                <EditorialPlaceholder
                  variant="portrait"
                  label={member.name}
                  initials={getInitials(member.name)}
                  className="aspect-[3/4] w-full transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
              </div>
              <div>
                <h3 className="font-display text-xl font-medium text-[#F2F0EB]">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-[#8A857C]">{member.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
