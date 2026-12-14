"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Images,
  Users,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { OfficialLogo } from "@/components/ui/OfficialLogo";

const ADMIN_NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/activities", label: "Kelola Kegiatan", icon: CalendarDays },
  { href: "/admin/moments", label: "Arsip Momen", icon: Images },
  { href: "/admin/members", label: "Foto Pengurus", icon: Users },
];

export function AdminShell({
  username,
  children,
}: {
  username: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#111111] text-[#F5F5F5]">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/65 backdrop-blur-[2px] lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col justify-between border-r border-[#292929] bg-[#111111] transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#292929] px-5 py-4">
            <Link href="/admin" className="flex items-center gap-3">
              <OfficialLogo size={30} />
              <div className="leading-none">
                <p className="font-display text-sm font-bold tracking-[0.14em] text-[#F5F5F5]">
                  HIMA-TI
                </p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F28E21]">
                  Admin Panel
                </p>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="rounded-lg p-1.5 text-[#929292] transition-colors hover:bg-[#191919] hover:text-[#F5F5F5] lg:hidden"
              aria-label="Tutup sidebar"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="space-y-1 p-3" aria-label="Navigasi Admin">
            {ADMIN_NAV.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "bg-[#F28E21]/14 text-[#F28E21]"
                      : "text-[#B8B5AE] hover:bg-[#191919] hover:text-[#F5F5F5]"
                  }`}
                >
                  <Icon
                    size={18}
                    className={active ? "text-[#F28E21]" : "text-[#929292]"}
                  />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-1.5 border-t border-[#292929] p-3">
          <Link
            href="/activities"
            target="_blank"
            className="flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-medium text-[#929292] transition-colors hover:bg-[#191919] hover:text-[#F5F5F5]"
          >
            <span>Lihat Website Publik</span>
            <ExternalLink size={14} />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10 hover:text-red-300 disabled:opacity-50"
          >
            <LogOut size={17} />
            <span>{loggingOut ? "Keluar..." : "Logout"}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#292929] bg-[#111111]/92 px-4 py-3.5 backdrop-blur-md lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-[#B8B5AE] transition-colors hover:bg-[#191919] hover:text-[#F5F5F5] lg:hidden"
              aria-label="Buka sidebar"
            >
              <Menu size={20} />
            </button>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#929292]">
              CMS HIMA-TI FST UIN Ar-Raniry
            </p>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-[#929292]">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F28E21]/16 font-display text-xs font-bold uppercase text-[#F28E21]">
              {username.slice(0, 1)}
            </span>
            <span className="hidden font-medium text-[#F5F5F5] sm:inline">
              {username}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
