"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

interface AdminSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  ariaLabel?: string;
  className?: string;
}

export function AdminSelect({
  value,
  onChange,
  options,
  ariaLabel,
  className = "",
}: AdminSelectProps) {
  const [open, setOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value) || options[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Escape") {
      setOpen(false);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        const cur = options.findIndex((o) => o.value === value);
        setHighlightedIdx(cur >= 0 ? cur : 0);
      } else {
        setHighlightedIdx((prev) => (prev + 1) % options.length);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        const cur = options.findIndex((o) => o.value === value);
        setHighlightedIdx(cur >= 0 ? cur : options.length - 1);
      } else {
        setHighlightedIdx(
          (prev) => (prev - 1 + options.length) % options.length
        );
      }
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      if (open && highlightedIdx >= 0 && options[highlightedIdx]) {
        e.preventDefault();
        onChange(options[highlightedIdx].value);
        setOpen(false);
      }
    }
  };

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => {
          setOpen((v) => {
            const next = !v;
            if (next) {
              const cur = options.findIndex((o) => o.value === value);
              setHighlightedIdx(cur >= 0 ? cur : 0);
            }
            return next;
          });
        }}
        onKeyDown={handleKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-xl border bg-[#111111] px-3.5 py-2 text-left text-sm text-[#F5F5F5] transition-colors duration-200 focus:outline-none ${
          open
            ? "border-[#F28E21]"
            : "border-[#333333] hover:border-[#4A4A4A] focus:border-[#F28E21]"
        }`}
      >
        <span className="truncate">{selected?.label}</span>
        <ChevronDown
          size={15}
          className={`shrink-0 transition-transform duration-200 ${
            open ? "rotate-180 text-[#F28E21]" : "text-[#929292]"
          }`}
        />
      </button>

      <div
        role="listbox"
        aria-hidden={!open}
        className={`absolute right-0 left-0 z-40 mt-1.5 max-h-60 overflow-y-auto rounded-xl border border-[#333333] bg-[#1A1A1A] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.65)] transition-all duration-200 ease-out ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1.5 opacity-0"
        }`}
      >
        {options.map((opt, idx) => {
          const isSelected = opt.value === value;
          const isHighlighted = idx === highlightedIdx;
          return (
            <button
              key={opt.value}
              type="button"
              role="option"
              aria-selected={isSelected}
              tabIndex={open ? 0 : -1}
              onMouseEnter={() => setHighlightedIdx(idx)}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-150 ${
                isSelected
                  ? "bg-[#2A2117] font-medium text-[#F28E21]"
                  : isHighlighted
                    ? "bg-[#2A2117] text-[#F5F5F5]"
                    : "text-[#D6D3CD] hover:bg-[#2A2117] hover:text-[#F5F5F5]"
              }`}
            >
              <span className="truncate">{opt.label}</span>
              {isSelected && (
                <Check size={14} className="shrink-0 text-[#F28E21]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
