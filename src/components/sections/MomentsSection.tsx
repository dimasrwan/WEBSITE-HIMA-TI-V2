"use client";

import { useRef, useState } from "react";
import { EditorialPlaceholder } from "@/components/ui/EditorialPlaceholder";
import { MOMENT_SLOTS } from "@/data/activities";

const PROPORTIONS = [
  "w-[320px] sm:w-[480px] aspect-[16/10]",
  "w-[260px] sm:w-[340px] aspect-[3/4]",
  "w-[300px] sm:w-[420px] aspect-square",
  "w-[320px] sm:w-[480px] aspect-[16/10]",
  "w-[270px] sm:w-[360px] aspect-[4/5]",
];

export function MomentsSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const rail = railRef.current;
    if (!rail) return;
    setDragging(true);
    startXRef.current = e.pageX - rail.offsetLeft;
    scrollLeftRef.current = rail.scrollLeft;
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragging || !railRef.current) return;
    e.preventDefault();
    const x = e.pageX - railRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.35;
    railRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const stopDrag = () => setDragging(false);

  return (
    <section className="bg-[#F2F0EB] py-32 text-[#101010] md:py-44">
      <div className="editorial-container mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="space-y-3">
          <p className="text-sm text-[#706C65]">Dokumentasi</p>
          <h2 className="font-display text-[clamp(2.4rem,5vw,4.4rem)] font-medium leading-[1.02] tracking-[-0.03em]">
            Arsip dokumentasi.
          </h2>
        </div>
        <p className="text-sm text-[#706C65]">
          Geser untuk menelusuri &rarr;
        </p>
      </div>

      <div
        ref={railRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        className={`flex items-end gap-8 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)] pb-4 ${
          dragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
        style={{ scrollbarWidth: "none" }}
      >
        {MOMENT_SLOTS.map((slot, idx) => (
          <figure key={slot.id} className="group shrink-0 space-y-4">
            <div className="overflow-hidden">
              <EditorialPlaceholder
                tone="light"
                label={slot.title}
                sublabel="Ruang foto dokumentasi resmi HIMA-TI"
                className={`${PROPORTIONS[idx % PROPORTIONS.length]} transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
              />
            </div>
            <figcaption className="max-w-xs space-y-1">
              <p className="font-display text-base font-medium text-[#101010]">
                {slot.title}
              </p>
              <p className="text-xs leading-relaxed text-[#6B675F]">
                {slot.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
