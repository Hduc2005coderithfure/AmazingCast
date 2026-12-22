"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TalentAvatar } from "@/components/TalentAvatar";
import {
  ApiError,
  listTalents,
  type CastingRoleType,
  type Gender,
  type TalentPage,
} from "@/lib/api/client";
import {
  formatGender,
  formatRoleType,
  GENDER_OPTIONS,
  isGender,
  isRoleType,
  ROLE_TYPE_OPTIONS,
} from "@/lib/format";
import { useShortlist } from "@/lib/shortlist";

const DEFAULT_PAGE_SIZE = 6;

function parsePositiveInt(raw: string | null, fallback: number): number {
  if (!raw) return fallback;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) && n >= 1 ? n : fallback;
}

export function TalentsDirectory() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { has, toggle } = useShortlist();

  const urlQ = searchParams.get("q") ?? "";
  const urlGenderParam = searchParams.get("gender");
  const urlGender: Gender | "" = isGender(urlGenderParam) ? urlGenderParam : "";
  const urlRoleParam = searchParams.get("role_type");
  const urlRoleType: CastingRoleType | "" = isRoleType(urlRoleParam)
    ? urlRoleParam
    : "";
  const urlPage = parsePositiveInt(searchParams.get("page"), 1);
  const urlPageSize = Math.min(
    100,
    parsePositiveInt(searchParams.get("page_size"), DEFAULT_PAGE_SIZE),
  );

  const [draftSearch, setDraftSearch] = useState<{
    baseUrlQ: string;
    value: string;
  } | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);

  const requestKey = `${urlQ}|${urlGender}|${urlRoleType}|${urlPage}|${urlPageSize}|${reloadTick}`;
  const [fetchState, setFetchState] = useState<{
    key: string;
    data: TalentPage | null;
    errorMessage: string | null;
  }>({
    key: "",
    data: null,
    errorMessage: null,
  });

  const searchInput =
    draftSearch && draftSearch.baseUrlQ === urlQ ? draftSearch.value : urlQ;
  const loading = fetchState.key !== requestKey;
  const data = loading ? null : fetchState.data;
  const errorMessage = loading ? null : fetchState.errorMessage;

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pushQuery = useCallback(
    (next: {
      q?: string;
      gender?: Gender | "";
      role_type?: CastingRoleType | "";
      page?: number;
    }) => {
      const params = new URLSearchParams();
      const qVal = (next.q ?? urlQ).trim();
      const gVal = next.gender !== undefined ? next.gender : urlGender;
      const rVal = next.role_type !== undefined ? next.role_type : urlRoleType;
      const pVal = next.page ?? 1;

      if (qVal) params.set("q", qVal);
      if (gVal) params.set("gender", gVal);
      if (rVal) params.set("role_type", rVal);
      if (pVal > 1) params.set("page", String(pVal));
      if (urlPageSize !== DEFAULT_PAGE_SIZE) {
        params.set("page_size", String(urlPageSize));
      }

      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, urlGender, urlPageSize, urlQ, urlRoleType],
  );

  const handleSearchChange = (value: string) => {
    setDraftSearch({ baseUrlQ: urlQ, value });
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      pushQuery({ q: value, page: 1 });
    }, 260);
  };

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (debounceRef.current) clearTimeout(debounceRef.current);
    pushQuery({ q: searchInput, page: 1 });
  };

  const handleReset = () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setDraftSearch(null);
    router.replace(pathname, { scroll: false });
  };

  useEffect(() => {
    const controller = new AbortController();

    listTalents(
      {
        q: urlQ || undefined,
        gender: urlGender || undefined,
        role_type: urlRoleType || undefined,
        page: urlPage,
        page_size: urlPageSize,
      },
      controller.signal,
    )
      .then((res) => {
        if (controller.signal.aborted) return;
        setFetchState({ key: requestKey, data: res, errorMessage: null });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        const message =
          err instanceof ApiError
            ? err.message
            : "Không thể tải danh sách diễn viên. Vui lòng thử lại.";
        setFetchState({ key: requestKey, data: null, errorMessage: message });
      });

    return () => controller.abort();
  }, [requestKey, urlQ, urlGender, urlRoleType, urlPage, urlPageSize]);

  const hasActiveFilters = Boolean(urlQ || urlGender || urlRoleType);

  const totalPages = useMemo(() => {
    if (!data) return 1;
    return Math.max(1, Math.ceil(data.total / data.page_size));
  }, [data]);

  const canGoPrev = urlPage > 1;
  const canGoNext = Boolean(data && urlPage < totalPages);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div className="flex flex-col gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#e8c56e] uppercase">
            Talent Roster · Danh mục công khai
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Danh sách Diễn viên &amp; Người mẫu
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#9bb0d3]">
            Tìm kiếm tiếng Việt không dấu theo nghệ danh hoặc kỹ năng, lọc theo giới tính và loại vai diễn.
          </p>
        </div>

        <div className="font-mono text-xs text-[#9bb0d3]">
          {loading ? (
            <span>Đang đồng bộ danh sách...</span>
          ) : data ? (
            <span>
              <strong className="text-white">{data.total}</strong> hồ sơ phù hợp
            </span>
          ) : (
            <span>—</span>
          )}
        </div>
      </div>

      {/* Search & Filter Panel */}
      <section
        aria-label="Tìm kiếm và lọc diễn viên"
        className="mt-6 rounded-2xl border border-white/10 bg-[#0b172e]/90 p-4 sm:p-5"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <form onSubmit={handleSearchSubmit} className="relative flex-1">
            <label htmlFor="talent-search" className="sr-only">
              Tìm kiếm diễn viên
            </label>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6f87b0]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z"
              />
            </svg>
            <input
              id="talent-search"
              type="search"
              value={searchInput}
              onChange={(e) => handleSearchChange(e.target.value)}
              data-testid="talent-search-input"
              placeholder='Tìm nghệ danh hoặc kỹ năng (vd: "nguyen", "vo thuat", "MC")...'
              className="w-full rounded-xl border border-white/15 bg-[#060f21] py-2.5 pr-4 pl-10 text-sm text-white placeholder-[#6f87b0] transition focus:border-[#e8c56e] focus:outline-none"
            />
          </form>

          <button
            type="button"
            data-testid="talent-filter-toggle"
            onClick={() => setFiltersOpen((prev) => !prev)}
            aria-expanded={filtersOpen}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#10203e] px-4 py-2.5 text-sm font-medium text-white transition hover:border-[#4ea8ff]/60 md:hidden"
          >
            Bộ lọc
            {(urlGender || urlRoleType) && (
              <span className="h-2 w-2 rounded-full bg-[#e8c56e]" />
            )}
          </button>
        </div>

        <div
          className={`mt-4 grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-3 md:grid ${
            filtersOpen ? "grid" : "hidden md:grid"
          }`}
        >
          <div>
            <label
              htmlFor="talent-filter-gender"
              className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#9bb0d3] uppercase"
            >
              Giới tính
            </label>
            <select
              id="talent-filter-gender"
              data-testid="talent-filter-gender"
              value={urlGender}
              onChange={(e) => {
                const val = e.target.value;
                pushQuery({ gender: isGender(val) ? val : "", page: 1 });
              }}
              className="w-full rounded-xl border border-white/15 bg-[#060f21] px-3.5 py-2.5 text-sm text-white transition focus:border-[#e8c56e] focus:outline-none"
            >
              <option value="">Tất cả giới tính</option>
              {GENDER_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="talent-filter-role-type"
              className="mb-1.5 block font-mono text-[11px] tracking-wider text-[#9bb0d3] uppercase"
            >
              Loại vai
            </label>
            <select
              id="talent-filter-role-type"
              data-testid="talent-filter-role-type"
              value={urlRoleType}
              onChange={(e) => {
                const val = e.target.value;
                pushQuery({ role_type: isRoleType(val) ? val : "", page: 1 });
              }}
              className="w-full rounded-xl border border-white/15 bg-[#060f21] px-3.5 py-2.5 text-sm text-white transition focus:border-[#e8c56e] focus:outline-none"
            >
              <option value="">Tất cả loại vai</option>
              {ROLE_TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              data-testid="talent-filter-reset-btn"
              onClick={handleReset}
              disabled={!hasActiveFilters && urlPage === 1}
              className="w-full rounded-xl border border-white/15 bg-[#10203e]/80 px-4 py-2.5 text-sm font-medium text-[#d6e2f5] transition hover:border-[#e8c56e]/60 hover:text-white disabled:cursor-not-allowed disabled:opacity-45"
            >
              Xóa bộ lọc
            </button>
          </div>
        </div>
      </section>

      {/* Error State */}
      {errorMessage && !loading && (
        <div
          role="alert"
          className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-rose-400/35 bg-rose-950/35 p-6 sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-mono text-xs tracking-wider text-rose-300 uppercase">
              Lỗi tải dữ liệu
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

      {/* Loading State */}
      {loading && (
        <div
          aria-busy="true"
          aria-label="Đang tải danh sách diễn viên"
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {Array.from({ length: DEFAULT_PAGE_SIZE }).map((_, idx) => (
            <div
              key={idx}
              className="navy-card overflow-hidden rounded-2xl"
            >
              <div className="aspect-[3/4] animate-pulse bg-[#132548]/80" />
              <div className="space-y-3 p-5">
                <div className="h-5 w-2/3 animate-pulse rounded bg-white/10" />
                <div className="h-3.5 w-1/2 animate-pulse rounded bg-white/10" />
                <div className="flex gap-2 pt-1">
                  <div className="h-6 w-16 animate-pulse rounded-full bg-white/10" />
                  <div className="h-6 w-20 animate-pulse rounded-full bg-white/10" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && !errorMessage && data && data.items.length === 0 && (
        <div
          data-testid="talent-list-empty"
          className="mt-8 rounded-2xl border border-dashed border-white/15 bg-[#0b172e]/70 px-6 py-16 text-center"
        >
          <p className="font-mono text-xs tracking-[0.2em] text-[#e8c56e] uppercase">
            0 kết quả
          </p>
          <h2 className="mt-2 text-xl font-semibold text-white">
            Không có diễn viên phù hợp
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#9bb0d3]">
            Thử từ khóa khác (có thể gõ không dấu) hoặc xóa bộ lọc giới tính / loại vai để xem toàn bộ hồ sơ.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-6 inline-flex items-center rounded-xl bg-[#e8c56e] px-5 py-2.5 text-sm font-semibold text-[#050b18] transition hover:bg-[#f2d488]"
          >
            Xóa bộ lọc
          </button>
        </div>
      )}

      {/* Talent Grid */}
      {!loading && !errorMessage && data && data.items.length > 0 && (
        <>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((talent) => {
              const saved = has(talent.slug);
              return (
                <article
                  key={talent.slug}
                  data-testid="talent-card"
                  className="navy-card navy-card-hover group relative flex flex-col overflow-hidden rounded-2xl"
                >
                  <Link
                    href={`/talents/${talent.slug}`}
                    className="relative block aspect-[3/4] overflow-hidden bg-[#0a1428]"
                  >
                    <TalentAvatar
                      src={talent.avatar?.thumbnail_url ?? talent.avatar?.url}
                      alt={`Ảnh hồ sơ ${talent.stage_name}`}
                      stageName={talent.stage_name}
                      className="transition duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050b18] via-[#050b18]/60 to-transparent" />

                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {talent.role_types.map((role) => (
                        <span
                          key={role}
                          className="rounded-md border border-[#e8c56e]/40 bg-[#050b18]/80 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#e8c56e] backdrop-blur-xs"
                        >
                          {formatRoleType(role)}
                        </span>
                      ))}
                    </div>
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      toggle({
                        slug: talent.slug,
                        stage_name: talent.stage_name,
                        avatar_url: talent.avatar?.url ?? null,
                        region: talent.region ?? null,
                      })
                    }
                    aria-label={
                      saved
                        ? `Bỏ ${talent.stage_name} khỏi Shortlist`
                        : `Thêm ${talent.stage_name} vào Shortlist`
                    }
                    className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-xs transition ${
                      saved
                        ? "border-[#e8c56e] bg-[#e8c56e] text-[#050b18]"
                        : "border-white/20 bg-[#050b18]/75 text-white hover:border-[#e8c56e] hover:text-[#e8c56e]"
                    }`}
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill={saved ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="1.9"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
                      />
                    </svg>
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/talents/${talent.slug}`}
                        className="text-lg font-semibold text-white transition group-hover:text-[#e8c56e]"
                      >
                        {talent.stage_name}
                      </Link>
                      {talent.region && (
                        <span className="shrink-0 font-mono text-[11px] text-[#9bb0d3]">
                          {talent.region}
                        </span>
                      )}
                    </div>

                    <p className="mt-1.5 font-mono text-xs text-[#9bb0d3]">
                      {[
                        formatGender(talent.gender),
                        talent.age != null ? `${talent.age} tuổi` : null,
                        talent.height_cm != null ? `${talent.height_cm} cm` : null,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>

                    {talent.tags.length > 0 && (
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {talent.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-[#c8d7f0]"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-auto pt-4">
                      <Link
                        href={`/talents/${talent.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#4ea8ff] transition hover:text-[#82c4ff]"
                      >
                        Xem hồ sơ chi tiết
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Server Pagination */}
          <nav
            aria-label="Phân trang danh sách diễn viên"
            className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0b172e]/80 px-5 py-4 sm:flex-row"
          >
            <p className="font-mono text-xs text-[#9bb0d3]">
              Trang <strong className="text-white">{data.page}</strong> /{" "}
              <strong className="text-white">{totalPages}</strong> · Tổng{" "}
              <strong className="text-white">{data.total}</strong> hồ sơ
            </p>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={!canGoPrev}
                onClick={() => pushQuery({ page: urlPage - 1 })}
                className="rounded-xl border border-white/15 bg-[#10203e] px-4 py-2 text-xs font-semibold text-white transition hover:border-[#e8c56e]/60 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ← Trang trước
              </button>
              <button
                type="button"
                data-testid="talent-pagination-next"
                disabled={!canGoNext}
                onClick={() => pushQuery({ page: urlPage + 1 })}
                className="rounded-xl border border-[#e8c56e]/40 bg-[#e8c56e]/15 px-4 py-2 text-xs font-semibold text-[#e8c56e] transition hover:bg-[#e8c56e]/25 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Trang sau →
              </button>
            </div>
          </nav>
        </>
      )}
    </div>
  );
}
