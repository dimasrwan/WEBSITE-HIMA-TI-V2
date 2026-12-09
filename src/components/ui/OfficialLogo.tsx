import Image from "next/image";

interface OfficialLogoProps {
  className?: string;
  size?: number;
  priority?: boolean;
}

export function OfficialLogo({
  className = "",
  size = 36,
  priority = false,
}: OfficialLogoProps) {
  return (
    <Image
      src="/images/hima-ti-logo.svg"
      alt="Logo Resmi HIMA-TI FST UIN Ar-Raniry Banda Aceh"
      width={size}
      height={Math.round((size * 942) / 823)}
      priority={priority}
      className={`select-none object-contain ${className}`}
    />
  );
}
