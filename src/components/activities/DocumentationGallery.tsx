"use client";

import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";
import type { CmsMoment } from "@/lib/cms-types";

const PROPORTIONS = [
  "w-[320px] sm:w-[500px] aspect-[16/10]",
  "w-[260px] sm:w-[340px] aspect-[3/4]",
  "w-[300px] sm:w-[420px] aspect-square",
  "w-[320px] sm:w-[480px] aspect-[16/10]",
  "w-[270px] sm:w-[360px] aspect-[4/5]",
];

export function DocumentationGallery({ moments }: { moments: CmsMoment[] }) {
  const railRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const movedRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [albumPhotoIdx, setAlbumPhotoIdx] = useState(0);

  const activeSlot: CmsMoment | null =
    lightboxIdx !== null ? moments[lightboxIdx] ?? null : null;

  const activeAlbumPhotos =
    activeSlot?.photos && activeSlot.photos.length > 0
      ? activeSlot.photos
      : activeSlot?.photo
        ? [activeSlot.photo]
        : [];

  useEffect(() => {
    if (lightboxIdx === null || moments.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        if (activeAlbumPhotos.length > 1) {
          setAlbumPhotoIdx((p) => (p + 1) % activeAlbumPhotos.length);
        } else {
          setLightboxIdx((i) => (i === null ? null : (i + 1) % moments.length));
          setAlbumPhotoIdx(0);
        }
      }
      if (e.key === "ArrowLeft") {
        if (activeAlbumPhotos.length > 1) {
          setAlbumPhotoIdx(
            (p) => (p - 1 + activeAlbumPhotos.length) % activeAlbumPhotos.length
          );
        } else {
          setLightboxIdx((i) =>
            i === null ? null : (i - 1 + moments.length) % moments.length
          );
          setAlbumPhotoIdx(0);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, moments.length, activeAlbumPhotos.length]);

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail) return;
    setDragging(true);
    movedRef.current = false;
    startXRef.current = e.pageX - rail.offsetLeft;
    scrollLeftRef.current = rail.scrollLeft;
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragging || !railRef.current) return;
    e.preventDefault();
    const x = e.pageX - railRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.35;
    if (Math.abs(walk) > 6) movedRef.current = true;
    railRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const stopDrag = () => setDragging(false);

  const openLightbox = (idx: number) => {
    if (movedRef.current) return;
    setLightboxIdx(idx);
    setAlbumPhotoIdx(0);
  };

  if (moments.length === 0) return null;

  return (
    <section className="bg-[#F2F0EB] py-10 text-[#101010] md:py-40">
      <div className="editorial-container mb-6 flex flex-col justify-between gap-3 md:mb-14 md:flex-row md:items-end md:gap-4">
        <div className="space-y-2 md:space-y-3">
          <p className="text-sm text-[#706C65]">Dokumentasi Visual</p>
          <h2 className="font-display text-[clamp(2.4rem,5vw,4.2rem)] font-medium leading-[1.02] tracking-[-0.03em]">
            Arsip momen HIMA-TI.
          </h2>
        </div>
        <p className="text-sm text-[#706C65]">
          Geser atau klik untuk memperbesar &rarr;
        </p>
      </div>

      {/* Horizontal Drag Rail */}
      <div
        ref={railRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        className={`flex items-start gap-5 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)] pb-1 md:items-end md:gap-8 md:pb-4 ${
          dragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
        style={{ scrollbarWidth: "none" }}
      >
        {moments.map((slot, idx) => (
          <figure key={slot.id} className="group shrink-0 space-y-4">
            <button
              type="button"
              onClick={() => openLightbox(idx)}
              className="relative block overflow-hidden text-left focus-visible:outline-none"
              aria-label={`Buka pratinjau ${slot.title}`}
            >
              {slot.photo?.url ? (
                <img
                  src={slot.photo.url}
                  alt={slot.title}
                  className={`${PROPORTIONS[idx % PROPORTIONS.length]} object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                />
              ) : (
                <EditorialPlaceholder
                  tone="light"
                  label={slot.title}
                  sublabel="Slot foto dokumentasi resmi HIMA-TI"
                  className={`${PROPORTIONS[idx % PROPORTIONS.length]} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                />
              )}
              {slot.photos && slot.photos.length > 1 && (
                <span className="absolute right-3 bottom-3 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-medium text-[#F2F0EB] backdrop-blur-sm">
                  {slot.photos.length} foto
                </span>
              )}
            </button>
            <figcaption className="max-w-xs space-y-1">
              <p className="text-xs font-medium text-[#D47312]">
                {slot.category}
              </p>
              <p className="font-display text-base font-medium text-[#101010]">
                {slot.title}
              </p>
              {slot.caption && (
                <p className="text-xs leading-relaxed text-[#6B675F]">
                  {slot.caption}
                </p>
              )}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Minimal Editorial Lightbox */}
      {activeSlot && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#090909]/95 p-4 backdrop-blur-xl sm:p-6 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeSlot.title}
          onClick={() => setLightboxIdx(null)}
        >
          {/* Top Bar */}
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-xs">
              <span className="rounded-full border border-[#F28E21]/30 bg-[#F28E21]/12 px-3 py-1 font-medium uppercase tracking-[0.14em] text-[#F28E21]">
                {activeSlot.category}
              </span>
              <span className="font-display tracking-[0.12em] text-[#9A968F]">
                {activeAlbumPhotos.length > 1
                  ? `${String(albumPhotoIdx + 1).padStart(2, "0")} / ${String(activeAlbumPhotos.length).padStart(2, "0")}`
                  : `${String(lightboxIdx + 1).padStart(2, "0")} / ${String(moments.length).padStart(2, "0")}`}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F2F0EB] transition-colors hover:border-[#F28E21] hover:text-[#F28E21]"
              aria-label="Tutup lightbox"
            >
              <X size={18} />
            </button>
          </div>

          {/* Center Photo Stage with Floating Arrows */}
          <div
            className="relative mx-auto my-auto flex w-full max-w-6xl flex-1 items-center justify-center py-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Floating Left Arrow */}
            <button
              type="button"
              onClick={() => {
                if (activeAlbumPhotos.length > 1) {
                  setAlbumPhotoIdx(
                    (albumPhotoIdx - 1 + activeAlbumPhotos.length) %
                      activeAlbumPhotos.length
                  );
                } else {
                  setLightboxIdx(
                    (lightboxIdx - 1 + moments.length) % moments.length
                  );
                  setAlbumPhotoIdx(0);
                }
              }}
              className="absolute left-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/60 text-[#F2F0EB] backdrop-blur-md transition-all hover:border-[#F28E21] hover:bg-black/85 hover:text-[#F28E21] sm:left-2"
              aria-label="Sebelumnya"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Main Photo (cleanly fitted without dark sidebars) */}
            <div className="flex max-h-[62vh] max-w-[calc(100%-3rem)] items-center justify-center sm:max-w-[calc(100%-7rem)]">
              {activeAlbumPhotos[albumPhotoIdx]?.url ? (
                <img
                  key={activeAlbumPhotos[albumPhotoIdx].url}
                  src={activeAlbumPhotos[albumPhotoIdx].url}
                  alt={activeAlbumPhotos[albumPhotoIdx].alt || activeSlot.title}
                  className="max-h-[62vh] w-auto max-w-full rounded-xl border border-white/10 object-contain shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
                />
              ) : (
                <EditorialPlaceholder
                  tone="dark"
                  label={activeSlot.title}
                  sublabel="Dokumentasi resmi periode 2026/2027 akan ditampilkan di sini"
                  className="aspect-[16/10] w-[720px] max-w-full rounded-xl"
                />
              )}
            </div>

            {/* Floating Right Arrow */}
            <button
              type="button"
              onClick={() => {
                if (activeAlbumPhotos.length > 1) {
                  setAlbumPhotoIdx(
                    (albumPhotoIdx + 1) % activeAlbumPhotos.length
                  );
                } else {
                  setLightboxIdx((lightboxIdx + 1) % moments.length);
                  setAlbumPhotoIdx(0);
                }
              }}
              className="absolute right-0 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/60 text-[#F2F0EB] backdrop-blur-md transition-all hover:border-[#F28E21] hover:bg-black/85 hover:text-[#F28E21] sm:right-2"
              aria-label="Berikutnya"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Bottom Strip: Thumbnails + Editorial Caption */}
          <div
            className="mx-auto w-full max-w-6xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            {activeAlbumPhotos.length > 1 && (
              <div
                className="flex items-center justify-start gap-2 overflow-x-auto pb-1 sm:justify-center"
                style={{ scrollbarWidth: "none" }}
              >
                {activeAlbumPhotos.map((p, pIdx) => (
                  <button
                    key={`${p.url}-${pIdx}`}
                    type="button"
                    onClick={() => setAlbumPhotoIdx(pIdx)}
                    className={`h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-200 sm:h-14 sm:w-20 ${
                      pIdx === albumPhotoIdx
                        ? "scale-105 border-[#F28E21] opacity-100"
                        : "border-transparent opacity-45 hover:opacity-85"
                    }`}
                  >
                    <img
                      src={p.url}
                      alt={p.alt || `Foto ${pIdx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-col items-start justify-between gap-1 border-t border-white/10 pt-3.5 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-display text-lg font-semibold tracking-tight text-[#F2F0EB] sm:text-xl">
                  {activeSlot.title}
                </h3>
                {activeSlot.caption && (
                  <p className="mt-0.5 text-xs text-[#929292] sm:text-sm">
                    {activeSlot.caption}
                  </p>
                )}
              </div>
              <p className="hidden text-[11px] uppercase tracking-[0.16em] text-[#706C65] sm:block">
                Gunakan tombol panah &larr; &rarr; atau klik thumbnail
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
