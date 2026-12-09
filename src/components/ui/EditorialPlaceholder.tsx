interface EditorialPlaceholderProps {
  code?: string;
  label: string;
  sublabel?: string;
  className?: string;
  variant?: "archive" | "portrait";
  initials?: string;
  tone?: "dark" | "light";
}

export function EditorialPlaceholder({
  label,
  sublabel,
  className = "",
  variant = "archive",
  initials,
  tone = "dark",
}: EditorialPlaceholderProps) {
  const isLight = tone === "light";

  return (
    <div
      className={`relative overflow-hidden select-none ${
        isLight ? "bg-[#E2DDD4] text-[#101010]" : "bg-[#181715] text-[#F2F0EB]"
      } ${className}`}
      role="img"
      aria-label={label}
    >
      {/* Subtle organic tonal gradient — no artificial grid lines or boxes */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background: isLight
            ? "radial-gradient(circle at 75% 25%, rgba(242,142,33,0.16) 0%, rgba(226,221,212,0) 65%)"
            : "radial-gradient(circle at 75% 25%, rgba(242,142,33,0.14) 0%, rgba(24,23,21,0) 65%)",
        }}
      />

      {variant === "portrait" ? (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-6">
          <span
            className={`font-display text-5xl font-light tracking-[-0.04em] md:text-6xl ${
              isLight ? "text-[#101010]/20" : "text-[#F2F0EB]/18"
            }`}
          >
            {initials}
          </span>
        </div>
      ) : (
        <div className="relative z-10 flex h-full w-full flex-col justify-end p-7 md:p-9">
          <p
            className={`font-display text-sm font-medium ${
              isLight ? "text-[#101010]/70" : "text-[#F2F0EB]/75"
            }`}
          >
            {label}
          </p>
          {sublabel && (
            <p
              className={`mt-1 text-xs ${
                isLight ? "text-[#5C5852]" : "text-[#8A857C]"
              }`}
            >
              {sublabel}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
