"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { useShortlist } from "@/lib/shortlist";

const NAV_LINKS = [
  { href: "/", label: "Trang chủ" },
  { href: "/talents", label: "Diễn viên" },
];

function NavLinksWithActive() {
  const pathname = usePathname();
  return (
    <>
      {NAV_LINKS.map((item) => {
        const active =
          item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`whitespace-nowrap rounded-md px-2 py-1.5 text-xs font-medium transition sm:px-2.5 sm:text-sm ${
              active
                ? "bg-white/10 text-white"
                : "text-[#9bb0d3] hover:bg-white/5 hover:text-white"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}

function NavLinksFallback() {
  return (
    <>
      {NAV_LINKS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="whitespace-nowrap rounded-md px-2 py-1.5 text-xs font-medium text-[#9bb0d3] transition hover:bg-white/5 hover:text-white sm:px-2.5 sm:text-sm"
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}

export function SiteHeader() {
  const { items, count, drawerOpen, setDrawerOpen, remove, clear } = useShortlist();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 navy-glass">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-3.5 sm:gap-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8c56e] sm:gap-3"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-[#e8c56e]/40 bg-[#132548] text-xs font-bold tracking-tight text-[#e8c56e] shadow-[0_0_24px_rgba(78,168,255,0.22)] transition group-hover:border-[#e8c56e] sm:h-9 sm:w-9 sm:text-sm">
              AC
            </span>
            <div className="leading-tight">
              <span className="block text-xs font-semibold tracking-[0.14em] text-white uppercase sm:text-base sm:tracking-[0.16em]">
                AmazingCast
              </span>
              <span className="hidden font-mono text-[10px] tracking-[0.22em] text-[#9bb0d3] uppercase sm:block">
                Casting Agency
              </span>
            </div>
          </Link>

          <nav aria-label="Điều hướng chính" className="flex items-center gap-1.5 sm:gap-5">
            <Suspense fallback={<NavLinksFallback />}>
              <NavLinksWithActive />
            </Suspense>

            <button
              type="button"
              data-testid="header-shortlist-link"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#e8c56e]/40 bg-[#132548]/90 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-white transition hover:border-[#e8c56e] hover:bg-[#1b325f] sm:text-sm"
              aria-label={`Mở danh sách Shortlist (${count} diễn viên)`}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 text-[#e8c56e]"
                fill={count > 0 ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"
                />
              </svg>
              <span className="hidden sm:inline">Shortlist</span>
              <span
                data-testid="header-shortlist-counter"
                className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#e8c56e] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#050b18]"
              >
                {count}
              </span>
            </button>
          </nav>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Danh sách Shortlist tạm"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#0a1428] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#e8c56e] uppercase">
                  Shortlist tạm (Demo)
                </p>
                <h2 className="mt-1 text-lg font-semibold text-white">
                  Diễn viên đã chọn ({count})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-[#9bb0d3] transition hover:border-white/30 hover:text-white"
              >
                Đóng
              </button>
            </div>

            <div className="mt-4 flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="rounded-xl border border-dashed border-white/15 bg-[#0e1c36]/60 p-6 text-center">
                  <p className="text-sm text-[#9bb0d3]">
                    Shortlist đang trống. Mở hồ sơ diễn viên và bấm thêm vào Shortlist để lưu tạm trên trình duyệt.
                  </p>
                  <Link
                    href="/talents"
                    onClick={() => setDrawerOpen(false)}
                    className="mt-4 inline-flex items-center rounded-lg bg-[#e8c56e] px-4 py-2 text-xs font-semibold text-[#050b18] transition hover:bg-[#f2d488]"
                  >
                    Khám phá diễn viên
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li
                      key={item.slug}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#10203e]/80 p-3"
                    >
                      <Link
                        href={`/talents/${item.slug}`}
                        onClick={() => setDrawerOpen(false)}
                        className="min-w-0 flex-1"
                      >
                        <p className="truncate text-sm font-medium text-white hover:text-[#e8c56e]">
                          {item.stage_name}
                        </p>
                        {item.region && (
                          <p className="text-xs text-[#9bb0d3]">{item.region}</p>
                        )}
                      </Link>
                      <button
                        type="button"
                        onClick={() => remove(item.slug)}
                        className="rounded-md border border-white/10 px-2.5 py-1 text-xs text-[#9bb0d3] transition hover:border-rose-400/50 hover:text-rose-300"
                      >
                        Bỏ
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={clear}
                  className="text-xs text-[#9bb0d3] underline-offset-4 hover:text-white hover:underline"
                >
                  Xóa tất cả
                </button>
                <a
                  href="tel:0817807707"
                  className="inline-flex items-center rounded-lg bg-[#e8c56e] px-4 py-2 text-xs font-semibold text-[#050b18] transition hover:bg-[#f2d488]"
                >
                  Liên hệ booking: 081 780 7707
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
