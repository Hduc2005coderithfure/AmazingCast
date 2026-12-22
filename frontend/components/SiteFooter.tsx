import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#040914]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div
          data-testid="footer-official-channels"
          className="grid gap-8 rounded-2xl border border-[#e8c56e]/25 bg-gradient-to-br from-[#0e1c36]/95 to-[#081226]/95 p-6 sm:p-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e8c56e]/35 bg-[#e8c56e]/10 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-[#e8c56e] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e8c56e]" />
              Kênh chính thức AmazingCast
            </div>

            <h2 className="mt-4 text-lg font-semibold text-white sm:text-xl">
              CÔNG TY TNHH DỊCH VỤ GIẢI TRÍ AMAZING CAST
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#9bb0d3]">
              Casting Agency cung ứng diễn viên, người mẫu và body double cho TVC, Viral, KV, Social Ads, MV, Short film và Phim điện ảnh.
            </p>

            <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#060f21]/80 p-3.5">
                <dt className="font-mono text-[11px] tracking-wider text-[#6f87b0] uppercase">
                  Hotline chính thức
                </dt>
                <dd className="mt-1">
                  <a
                    href="tel:0817807707"
                    data-testid="footer-official-phone"
                    className="font-mono text-base font-semibold text-[#e8c56e] hover:underline"
                  >
                    081 780 7707
                  </a>
                </dd>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#060f21]/80 p-3.5">
                <dt className="font-mono text-[11px] tracking-wider text-[#6f87b0] uppercase">
                  Fanpage chính thức
                </dt>
                <dd className="mt-1">
                  <a
                    href="https://www.facebook.com/AmazingCast/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="footer-official-fanpage-link"
                    className="text-sm font-medium text-[#4ea8ff] hover:underline"
                  >
                    facebook.com/AmazingCast ↗
                  </a>
                </dd>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#060f21]/80 p-3.5 sm:col-span-2">
                <dt className="font-mono text-[11px] tracking-wider text-[#6f87b0] uppercase">
                  Địa chỉ &amp; Email liên hệ
                </dt>
                <dd className="mt-1 text-sm text-[#d6e2f5]">
                  184/36 Đặng Văn Ngữ, Phường 13, Quận Phú Nhuận, TP. Hồ Chí Minh
                  <span className="mx-2 text-white/25">·</span>
                  <a
                    href="mailto:hoangvanhien1990@gmail.com"
                    className="text-[#9bb0d3] hover:text-white hover:underline"
                  >
                    hoangvanhien1990@gmail.com
                  </a>
                  <span className="mx-2 text-white/25">·</span>
                  <span className="font-mono text-xs text-[#9bb0d3]">amazingcast.vn</span>
                </dd>
              </div>
            </dl>
          </div>

          <div
            data-testid="footer-anti-scam-notice"
            className="flex flex-col justify-between rounded-xl border border-amber-400/30 bg-[#141f38]/90 p-5 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.16em] text-amber-300 uppercase">
                Cảnh báo chống giả mạo
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#d6e2f5]">
                AmazingCast chỉ thông báo tuyển vai và liên hệ làm việc qua hotline{" "}
                <span className="font-mono text-white">081 780 7707</span>, website{" "}
                <span className="font-mono text-white">amazingcast.vn</span> và Fanpage chính thức{" "}
                <span className="font-mono text-white">facebook.com/AmazingCast</span>.
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-[#9bb0d3]">
                Vui lòng kiểm tra kỹ nguồn tin trước khi gửi hồ sơ. Website hiện không thu thập số CCCD của diễn viên và không thu phí casting qua tài khoản cá nhân không xác thực.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4 text-xs text-[#9bb0d3]">
              <Link href="/" className="hover:text-white">
                Trang chủ
              </Link>
              <span className="text-white/20">·</span>
              <Link href="/talents" className="hover:text-white">
                Danh sách diễn viên
              </Link>
              <span className="ml-auto font-mono text-[11px] text-[#6f87b0]">
                © AmazingCast · Demo GĐ1
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
