interface SectionLabelProps {
  number: string;
  label: string;
  className?: string;
}

export function SectionLabel({
  number,
  label,
  className = "",
}: SectionLabelProps) {
  return (
    <div
      className={`inline-flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-[#929292] ${className}`}
    >
      <span className="h-1.5 w-1.5 bg-[#F28E21]" aria-hidden="true" />
      <span className="font-display text-[#F28E21]">{number}</span>
      <span className="text-[#F2F0EB]/30">/</span>
      <span className="text-[#F2F0EB]/80">{label}</span>
    </div>
  );
}
