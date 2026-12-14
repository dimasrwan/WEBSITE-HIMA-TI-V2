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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E0E0E]/92 p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeSlot.title}
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative w-full max-w-4xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-xs text-[#929292]">
              <span>
                {activeAlbumPhotos.length > 1
                  ? `Foto ${albumPhotoIdx + 1} / ${activeAlbumPhotos.length} — ${activeSlot.category}`
                  : `0${lightboxIdx + 1} / 0${moments.length} — ${activeSlot.category}`}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="inline-flex items-center gap-1.5 text-[#F2F0EB] transition-colors hover:text-[#F28E21]"
                aria-label="Tutup lightbox"
              >
                <span>Tutup</span>
                <X size={18} />
              </button>
            </div>

            {activeAlbumPhotos[albumPhotoIdx]?.url ? (
              <img
                src={activeAlbumPhotos[albumPhotoIdx].url}
                alt={activeAlbumPhotos[albumPhotoIdx].alt || activeSlot.title}
                className="max-h-[60vh] w-full rounded-lg bg-black/40 object-contain"
              />
            ) : (
              <EditorialPlaceholder
                tone="dark"
                label={activeSlot.title}
                sublabel="Dokumentasi resmi periode 2026/2027 akan ditampilkan di sini"
                className="aspect-[16/10] w-full"
              />
            )}

            {activeAlbumPhotos.length > 1 && (
              <div
                className="flex gap-2 overflow-x-auto pb-1"
                style={{ scrollbarWidth: "none" }}
              >
                {activeAlbumPhotos.map((p, pIdx) => (
                  <button
                    key={`${p.url}-${pIdx}`}
                    type="button"
                    onClick={() => setAlbumPhotoIdx(pIdx)}
                    className={`h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-opacity ${
                      pIdx === albumPhotoIdx
                        ? "border-[#F28E21] opacity-100"
                        : "border-transparent opacity-50 hover:opacity-85"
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

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-1">
                <h3 className="font-display text-2xl font-medium text-[#F2F0EB]">
                  {activeSlot.title}
                </h3>
                {activeSlot.caption && (
                  <p className="text-sm text-[#929292]">{activeSlot.caption}</p>
                )}
              </div>
              <div className="flex items-center gap-3">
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
                  className="border border-[#F2F0EB]/20 p-2.5 text-[#F2F0EB] transition-colors hover:border-[#F28E21] hover:text-[#F28E21]"
                  aria-label="Sebelumnya"
                >
                  <ChevronLeft size={18} />
                </button>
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
                  className="border border-[#F2F0EB]/20 p-2.5 text-[#F2F0EB] transition-colors hover:border-[#F28E21] hover:text-[#F28E21]"
                  aria-label="Berikutnya"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
