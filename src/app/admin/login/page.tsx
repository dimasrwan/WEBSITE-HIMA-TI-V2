"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  User,
  Lock,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  ArrowLeft,
} from "lucide-react";
import { OfficialLogo } from "@/components/ui/OfficialLogo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Login gagal.");
      }
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login gagal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center overflow-x-hidden bg-[#111111] px-6 py-10 text-[#F1F0EB]">
      <div className="w-full max-w-[420px] animate-[fadeUp_400ms_ease-out] motion-reduce:animate-none">
        {/* Logo + Header */}
        <div className="mb-7 flex flex-col items-center text-center">
          <OfficialLogo size={42} priority />
          <h1 className="mt-4 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F1F0EB]">
            Admin Dashboard HIMA-TI
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-[#929292]">
            Masuk untuk mengelola kegiatan dan arsip momen HIMA-TI.
          </p>
        </div>

        {/* Minimalist Dark Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-white/[0.12] bg-[#1A1A1A] p-6 sm:p-7"
        >
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs leading-relaxed text-red-300"
            >
              <AlertCircle size={15} className="mt-0.5 shrink-0 text-red-400" />
              <span>{error}</span>
            </div>
          )}

          {/* Username */}
          <div className="space-y-1.5">
            <label
              htmlFor="admin-username"
              className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#929292]"
            >
              Username
            </label>
            <div className="relative">
              <User
                size={16}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#929292]"
              />
              <input
                id="admin-username"
                type="text"
                required
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                className="min-h-[46px] w-full rounded-xl border border-white/[0.12] bg-[#111111] py-2.5 pr-4 pl-10 text-sm text-[#F1F0EB] placeholder:text-[#929292]/60 transition-colors duration-200 focus:border-[#F28E21] focus:outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label
              htmlFor="admin-password"
              className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[#929292]"
            >
              Password
            </label>
            <div className="relative">
              <Lock
                size={16}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#929292]"
              />
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="min-h-[46px] w-full rounded-xl border border-white/[0.12] bg-[#111111] py-2.5 pr-11 pl-10 text-sm text-[#F1F0EB] placeholder:text-[#929292]/60 transition-colors duration-200 focus:border-[#F28E21] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={
                  showPassword ? "Sembunyikan password" : "Tampilkan password"
                }
                className="absolute top-1/2 right-2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#929292] transition-colors hover:text-[#F1F0EB]"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="mt-1 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#F28E21] px-4 py-3 text-sm font-semibold text-[#111111] transition-colors duration-200 hover:bg-[#ff9c33] active:scale-[0.99] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Memverifikasi...</span>
              </>
            ) : (
              <span>Masuk</span>
            )}
          </button>
        </form>

        {/* Back Link */}
        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[#929292] transition-colors hover:text-[#F28E21]"
          >
            <ArrowLeft size={14} />
            <span>Kembali ke Website Utama</span>
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
