import Link from "next/link";
import { OfficialLogo } from "@/components/ui/OfficialLogo";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { ORGANIZATION } from "@/data/organization";

const FOOTER_NAV = [
  { href: "/about", label: "Tentang" },
  { href: "/divisions", label: "Divisi" },
  { href: "/activities", label: "Kegiatan" },
  { href: "/organization", label: "Kepengurusan" },
  { href: "/contact", label: "Kontak" },
];

export function Footer() {
  return (
    <footer className="bg-[#0E0E0E] pt-16 pb-10 text-[#F2F0EB] lg:pt-24 lg:pb-12">
      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-8 pb-12 lg:flex lg:items-start lg:justify-between lg:gap-16 lg:pb-20">
          <div className="space-y-4 lg:max-w-md lg:space-y-6">
            <div className="flex items-center gap-3.5 lg:gap-4">
              <OfficialLogo size={36} className="shrink-0" />
              <div className="min-w-0">
                <p className="font-display text-lg font-semibold tracking-tight">
                  {ORGANIZATION.shortName}
                </p>
                <p className="text-xs leading-snug text-[#8A857C]">
                  {ORGANIZATION.faculty}, {ORGANIZATION.university}
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#8A857C]">
              {ORGANIZATION.contact.secretariat}
            </p>
          </div>

          {/* MOBILE ONLY: Navigasi (Kiri) & Media Sosial + Kontak Resmi (Kanan, lebar pas konten) */}
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-8 border-t border-[#F2F0EB]/10 pt-7 sm:gap-12 lg:hidden">
            <div className="space-y-2.5">
              <p className="text-xs text-[#706C65]">Navigasi</p>
              <ul className="space-y-0.5 text-sm">
                {FOOTER_NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[40px] min-w-[44px] items-center text-[#B5B2AC] transition-colors hover:text-[#F28E21]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 space-y-6">
              <div className="space-y-3">
                <p className="text-xs text-[#706C65]">Media Sosial</p>
                <div className="flex flex-nowrap items-center gap-2 sm:gap-3">
                  {ORGANIZATION.contact.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} HIMA-TI (${social.handle})`}
                      title={`${social.label}: ${social.handle}`}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#F2F0EB]/12 text-[#B5B2AC] transition-colors duration-300 hover:border-[#F28E21] hover:text-[#F28E21] sm:h-11 sm:w-11"
                    >
                      <SocialIcon id={social.id} size={18} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs text-[#706C65]">Kontak Resmi</p>
                <div className="space-y-0.5 text-xs sm:text-sm">
                  <p>
                    <a
                      href={`mailto:${ORGANIZATION.contact.email}`}
                      className="inline-flex min-h-[38px] items-center break-all text-[#F2F0EB] transition-colors hover:text-[#F28E21] sm:break-normal"
                    >
                      {ORGANIZATION.contact.email}
                    </a>
                  </p>
                  <p>
                    <a
                      href={ORGANIZATION.contact.phoneHref}
                      className="inline-flex min-h-[38px] items-center text-[#B5B2AC] transition-colors hover:text-[#F28E21]"
                    >
                      {ORGANIZATION.contact.phone}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* DESKTOP ONLY: Navigasi */}
          <div className="hidden space-y-4 lg:block lg:shrink-0">
            <p className="text-xs text-[#706C65]">Navigasi</p>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#B5B2AC] transition-colors hover:text-[#F28E21]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* DESKTOP ONLY: Kontak Resmi & Media Sosial */}
          <div className="hidden space-y-6 lg:block lg:shrink-0">
            <div className="space-y-3">
              <p className="text-xs text-[#706C65]">Kontak Resmi</p>
              <div className="space-y-2 text-sm">
                <p>
                  <a
                    href={`mailto:${ORGANIZATION.contact.email}`}
                    className="text-[#F2F0EB] transition-colors hover:text-[#F28E21]"
                  >
                    {ORGANIZATION.contact.email}
                  </a>
                </p>
                <p>
                  <a
                    href={ORGANIZATION.contact.phoneHref}
                    className="text-[#B5B2AC] transition-colors hover:text-[#F28E21]"
                  >
                    {ORGANIZATION.contact.phone}
                  </a>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-[#706C65]">Media Sosial</p>
              <div className="flex items-center gap-3">
                {ORGANIZATION.contact.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} HIMA-TI (${social.handle})`}
                    title={`${social.label}: ${social.handle}`}
                    className="inline-flex h-11 w-11 items-center justify-center border border-[#F2F0EB]/12 text-[#B5B2AC] transition-colors duration-300 hover:border-[#F28E21] hover:text-[#F28E21]"
                  >
                    <SocialIcon id={social.id} size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2.5 border-t border-[#F2F0EB]/10 pt-6 text-center text-xs text-[#706C65] md:flex-row md:items-center md:gap-4 md:text-left lg:pt-8">
          <p>
            &copy; {new Date().getFullYear()} {ORGANIZATION.shortName} FST UIN
            Ar-Raniry Banda Aceh.
          </p>
          <p className="font-display tracking-wide text-[#929292]">
            TEKNOLOGI INFORMASI, SEMAKIN DI ATAS
          </p>
        </div>
      </div>
    </footer>
  );
}
