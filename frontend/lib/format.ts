import type { CastingRoleType, Gender } from "@/lib/api/client";

export const ROLE_TYPE_OPTIONS: { value: CastingRoleType; label: string }[] = [
  { value: "MAIN", label: "MAIN" },
  { value: "SUPPORT", label: "SUPPORT" },
  { value: "BODY_DOUBLE", label: "BODY DOUBLE" },
];

export const GENDER_OPTIONS: { value: Gender; label: string }[] = [
  { value: "female", label: "Nữ" },
  { value: "male", label: "Nam" },
  { value: "other", label: "Khác" },
];

export function formatRoleType(role: CastingRoleType): string {
  switch (role) {
    case "MAIN":
      return "MAIN";
    case "SUPPORT":
      return "SUPPORT";
    case "BODY_DOUBLE":
      return "BODY DOUBLE";
  }
}

export function formatGender(gender: Gender): string {
  switch (gender) {
    case "male":
      return "Nam";
    case "female":
      return "Nữ";
    case "other":
      return "Khác";
  }
}

export function isGender(value: string | null): value is Gender {
  return value === "male" || value === "female" || value === "other";
}

export function isRoleType(value: string | null): value is CastingRoleType {
  return value === "MAIN" || value === "SUPPORT" || value === "BODY_DOUBLE";
}

export interface SafeShowreelInfo {
  href: string;
  provider: string;
  embedUrl: string | null;
}

export function parseShowreelUrl(rawUrl: string): SafeShowreelInfo | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return null;
    const host = parsed.hostname.toLowerCase();

    if (host === "youtu.be" || host.endsWith("youtube.com")) {
      let videoId: string | null = null;
      if (host === "youtu.be") {
        videoId = parsed.pathname.slice(1).split("/")[0] || null;
      } else if (parsed.pathname.startsWith("/shorts/")) {
        videoId = parsed.pathname.split("/")[2] || null;
      } else {
        videoId = parsed.searchParams.get("v");
      }
      const cleanId = videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId) ? videoId : null;
      return {
        href: parsed.toString(),
        provider: "YouTube",
        embedUrl: cleanId ? `https://www.youtube-nocookie.com/embed/${cleanId}` : null,
      };
    }

    if (host.endsWith("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean).pop();
      const cleanId = id && /^\d+$/.test(id) ? id : null;
      return {
        href: parsed.toString(),
        provider: "Vimeo",
        embedUrl: cleanId ? `https://player.vimeo.com/video/${cleanId}` : null,
      };
    }

    if (host.endsWith("tiktok.com")) {
      return { href: parsed.toString(), provider: "TikTok", embedUrl: null };
    }

    if (host.endsWith("facebook.com") || host === "fb.watch") {
      return { href: parsed.toString(), provider: "Facebook Video", embedUrl: null };
    }

    return null;
  } catch {
    return null;
  }
}
