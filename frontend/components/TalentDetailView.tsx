"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { TalentAvatar } from "@/components/TalentAvatar";
import { ApiError, getTalentBySlug, type TalentDetail } from "@/lib/api/client";
import { formatGender, formatRoleType, parseShowreelUrl } from "@/lib/format";
import { useShortlist } from "@/lib/shortlist";

interface TalentDetailViewProps {
  slug: string;
}

export function TalentDetailView({ slug }: TalentDetailViewProps) {
  const { has, toggle } = useShortlist();
  const [reloadTick, setReloadTick] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<{
    slug: string;
    url: string;
  } | null>(null);

  const requestKey = `${slug}|${reloadTick}`;
  const [fetchState, setFetchState] = useState<{
    key: string;
    talent: TalentDetail | null;
    notFound: boolean;
    errorMessage: string | null;
  }>({
    key: "",
    talent: null,
    notFound: false,
    errorMessage: null,
  });

  const loading = fetchState.key !== requestKey;
  const talent = loading ? null : fetchState.talent;
  const notFound = loading ? false : fetchState.notFound;
  const errorMessage = loading ? null : fetchState.errorMessage;
  const activePhotoUrl =
    selectedPhoto && selectedPhoto.slug === slug ? selectedPhoto.url : null;

  useEffect(() => {
    const controller = new AbortController();

    getTalentBySlug(slug, controller.signal)
      .then((res) => {
        if (controller.signal.aborted) return;
        setFetchState({
          key: requestKey,
          talent: res,
          notFound: false,
          errorMessage: null,
        });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        if (err instanceof ApiError && err.status === 404) {
          setFetchState({
            key: requestKey,
            talent: null,
            notFound: true,
            errorMessage: null,
          });
          return;
        }
        const message =
          err instanceof ApiError
            ? err.message
            : "Không thể tải hồ sơ diễn viên. Vui lòng thử lại.";
        setFetchState({
          key: requestKey,
          talent: null,
          notFound: false,
          errorMessage: message,
        });
      });

    return () => controller.abort();
  }, [requestKey, slug]);

  const gallery = useMemo(() => {
    if (!talent) return [];
    const seen = new Set<string>();
    const list: { id: string; url: string }[] = [];
    if (talent.avatar?.url) {
      seen.add(talent.avatar.id);
      list.push({ id: talent.avatar.id, url: talent.avatar.url });
    }
    for (const photo of talent.photos) {
      if (!seen.has(photo.id)) {
        seen.add(photo.id);
        list.push({ id: photo.id, url: photo.url });
      }
    }
    return list;
  }, [talent]);

  const showreels = useMemo(() => {
    if (!talent) return [];
    return talent.showreels
      .map((raw) => parseShowreelUrl(raw))
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [talent]);

  const displayedPhoto = activePhotoUrl ?? gallery[0]?.url ?? null;

  return (
    <div
      data-testid="talent-detail-modal"
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <Link
          href="/talents"
          data-testid="talent-detail-close-btn"
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-[#0e1c36] px-4 py-2 text-xs font-semibold text-[#d6e2f5] transition hover:border-[#e8c56e]/60 hover:text-white"
        >
          ← Quay lại danh sách
        </Link>

        <span className="hidden font-mono text-[11px] tracking-[0.2em] text-[#6f87b0] uppercase sm:inline">
          Public Profile · Không hiển thị liên hệ cá nhân
        </span>
      </div>

      {/* Loading State */}
      {loading && (
        <div
          aria-busy="true"
          aria-label="Đang tải hồ sơ diễn viên"
          className="grid gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] animate-pulse rounded-2xl bg-[#132548]/80" />
            <div className="mt-3 grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="aspect-square animate-pulse rounded-xl bg-white/10"
                />
              ))}
            </div>
          </div>
          <div className="space-y-5 lg:col-span-7">
            <div className="h-9 w-2/3 animate-pulse rounded-lg bg-white/10" />
            <div className="h-4 w-full animate-pulse rounded bg-white/10" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-20 animate-pulse rounded-xl bg-[#10203e]"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Not Found / Empty State */}
      {!loading && notFound && (
        <div className="rounded-2xl border border-dashed border-white/15 bg-[#0b172e]/80 px-6 py-16 text-center">
          <p className="font-mono text-xs tracking-[0.2em] text-[#e8c56e] uppercase">
            404 · Không tìm thấy
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-white">
            Hồ sơ không tồn tại hoặc đã ẩn
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#9bb0d3]">
            Hồ sơ diễn viên bạn đang tìm không còn công khai hoặc đường dẫn không chính xác.
          </p>
          <Link
            href="/talents"
            className="mt-6 inline-flex items-center rounded-xl bg-[#e8c56e] px-5 py-2.5 text-sm font-semibold text-[#050b18] transition hover:bg-[#f2d488]"
          >
            Xem danh sách diễn viên
          </Link>
        </div>
      )}

      {/* Error State */}
      {!loading && !notFound && errorMessage && (
        <div
          role="alert"
          className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-rose-400/35 bg-rose-950/35 p-6 sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-mono text-xs tracking-wider text-rose-300 uppercase">
              Lỗi tải hồ sơ
            </p>
            <p className="mt-1 text-sm text-rose-100">{errorMessage}</p>
          </div>
          <button
            type="button"
            onClick={() => setReloadTick((t) => t + 1)}
            className="rounded-xl bg-rose-400/20 px-4 py-2 text-sm font-semibold text-rose-100 ring-1 ring-rose-300/40 transition hover:bg-rose-400/30"
          >
            Thử lại
          </button>
        </div>
      )}

      {/* Loaded Talent Detail */}
      {!loading && !notFound && !errorMessage && talent && (
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Gallery Column */}
          <div className="lg:col-span-5">
            <div className="navy-card overflow-hidden rounded-2xl">
              <div className="aspect-[3/4] overflow-hidden bg-[#0a1428]">
                <TalentAvatar
                  src={displayedPhoto}
                  alt={`Ảnh chính của ${talent.stage_name}`}
                  stageName={talent.stage_name}
                />
              </div>
            </div>

            {gallery.length > 1 && (
              <div className="mt-3 grid grid-cols-3 gap-3">
                {gallery.map((photo, index) => {
                  const isActive = photo.url === displayedPhoto;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setSelectedPhoto({ slug, url: photo.url })}
                      className={`aspect-square overflow-hidden rounded-xl border transition ${
                        isActive
                          ? "border-[#e8c56e] ring-2 ring-[#e8c56e]/40"
                          : "border-white/10 opacity-75 hover:opacity-100"
                      }`}
                      aria-label={`Xem ảnh ${index + 1} của ${talent.stage_name}`}
                    >
                      <TalentAvatar
                        src={photo.url}
                        alt={`Ảnh portfolio ${index + 1} của ${talent.stage_name}`}
                        stageName={talent.stage_name}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Info Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="navy-card rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                {talent.role_types.map((role) => (
                  <span
                    key={role}
                    className="rounded-md border border-[#e8c56e]/40 bg-[#e8c56e]/10 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#e8c56e]"
                  >
                    {formatRoleType(role)}
                  </span>
                ))}
                {talent.region && (
                  <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[#9bb0d3]">
                    {talent.region}
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {talent.stage_name}
              </h1>

              {talent.bio && (
                <p className="mt-3 text-sm leading-relaxed text-[#c8d7f0] sm:text-base">
                  {talent.bio}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  data-testid="talent-detail-shortlist-btn"
                  onClick={() =>
                    toggle({
                      slug: talent.slug,
                      stage_name: talent.stage_name,
                      avatar_url: talent.avatar?.url ?? null,
                      region: talent.region ?? null,
                    })
                  }
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition ${
                    has(talent.slug)
                      ? "border border-[#e8c56e] bg-[#e8c56e]/15 text-[#e8c56e] hover:bg-[#e8c56e]/25"
                      : "bg-[#e8c56e] text-[#050b18] hover:bg-[#f2d488]"
                  }`}
                >
                  {has(talent.slug)
                    ? "✓ Đã lưu trong Shortlist"
                    : "+ Thêm vào Shortlist"}
                </button>

                <a
                  href="tel:0817807707"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0e1c36] px-5 py-3 text-sm font-medium text-white transition hover:border-[#4ea8ff]/60"
                >
                  Liên hệ booking: 081 780 7707
                </a>
              </div>
            </div>

            {/* Physical Specs */}
            <section className="navy-card rounded-2xl p-6">
              <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-[#9bb0d3] uppercase">
                Thông số hình thể
              </h2>
              <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-[#060f21]/80 p-3.5">
                  <dt className="font-mono text-[11px] text-[#6f87b0] uppercase">
                    Giới tính
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-white">
                    {formatGender(talent.gender)}
                  </dd>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#060f21]/80 p-3.5">
                  <dt className="font-mono text-[11px] text-[#6f87b0] uppercase">
                    Độ tuổi
                  </dt>
                  <dd className="mt-1 font-mono text-base font-semibold text-white">
                    {talent.age != null ? `${talent.age} tuổi` : "—"}
                  </dd>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#060f21]/80 p-3.5">
                  <dt className="font-mono text-[11px] text-[#6f87b0] uppercase">
                    Chiều cao
                  </dt>
                  <dd className="mt-1 font-mono text-base font-semibold text-white">
                    {talent.height_cm != null ? `${talent.height_cm} cm` : "—"}
                  </dd>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#060f21]/80 p-3.5">
                  <dt className="font-mono text-[11px] text-[#6f87b0] uppercase">
                    Cân nặng
                  </dt>
                  <dd className="mt-1 font-mono text-base font-semibold text-white">
                    {talent.weight_kg != null ? `${talent.weight_kg} kg` : "—"}
                  </dd>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#060f21]/80 p-3.5">
                  <dt className="font-mono text-[11px] text-[#6f87b0] uppercase">
                    Số đo
                  </dt>
                  <dd className="mt-1 font-mono text-base font-semibold text-white">
                    {talent.measurements || "—"}
                  </dd>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#060f21]/80 p-3.5">
                  <dt className="font-mono text-[11px] text-[#6f87b0] uppercase">
                    Khu vực
                  </dt>
                  <dd className="mt-1 text-base font-semibold text-white">
                    {talent.region || "—"}
                  </dd>
                </div>
              </dl>
            </section>

            {/* Skills / Tags */}
            {talent.tags.length > 0 && (
              <section className="navy-card rounded-2xl p-6">
                <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-[#9bb0d3] uppercase">
                  Kỹ năng &amp; thế mạnh
                </h2>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {talent.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#4ea8ff]/30 bg-[#4ea8ff]/10 px-3.5 py-1 text-xs font-medium text-[#d6e9ff]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Showreels */}
            {showreels.length > 0 && (
              <section className="navy-card rounded-2xl p-6">
                <h2 className="font-mono text-xs font-semibold tracking-[0.2em] text-[#9bb0d3] uppercase">
                  Video Showreel (nhúng link)
                </h2>
                <div className="mt-4 space-y-3">
                  {showreels.map((reel) => (
                    <div
                      key={reel.href}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#060f21]/80 px-4 py-3"
                    >
                      <div className="min-w-0">
                        <span className="font-mono text-[11px] text-[#e8c56e] uppercase">
                          {reel.provider}
                        </span>
                        <p className="truncate text-xs text-[#9bb0d3]">
                          {reel.href}
                        </p>
                      </div>
                      <a
                        href={reel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 rounded-lg border border-white/15 bg-[#10203e] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:border-[#e8c56e] hover:text-[#e8c56e]"
                      >
                        Mở video ↗
                      </a>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
