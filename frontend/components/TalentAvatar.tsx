"use client";

import { useState } from "react";

interface TalentAvatarProps {
  src?: string | null;
  alt: string;
  stageName: string;
  className?: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AC";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function TalentAvatar({
  src,
  alt,
  stageName,
  className = "",
}: TalentAvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src) && failedSrc !== src;

  if (!showImage) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#162b54] via-[#0e1c36] to-[#081226] text-center ${className}`}
        aria-label={alt}
      >
        <span className="font-mono text-2xl font-bold tracking-widest text-[#e8c56e]/90">
          {getInitials(stageName)}
        </span>
        <span className="mt-1 font-mono text-[10px] tracking-[0.2em] text-[#9bb0d3]/70 uppercase">
          AmazingCast
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src ?? undefined}
      alt={alt}
      loading="lazy"
      onError={() => setFailedSrc(src ?? null)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
