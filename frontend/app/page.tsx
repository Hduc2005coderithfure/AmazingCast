import Link from "next/link";

const FEATURED_BRANDS = [
  "CHINSU",
  "PEPSI",
  "OMACHI",
  "MILO",
  "NESCAFÉ",
  "7UP",
  "LAY'S",
  "SAMSUNG",
  "NAM NGƯ",
  "WAKE UP 247",
];

const HIGHLIGHTS = [
  {
    code: "01",
    title: "Hồ sơ đa vai trò",
    desc: "Từ vai MAIN, SUPPORT đến BODY DOUBLE, diễn viên gia đình, người mẫu KV cho TVC, Viral, MV và Phim điện ảnh.",
  },
  {
    code: "02",
    title: "Tìm kiếm không dấu nhanh",
    desc: "Tra cứu trực tiếp theo tên, giới tính và loại vai — đồng bộ bộ lọc ngay trên đường dẫn để chia sẻ cho ekip.",
  },
  {
    code: "03",
    title: "Minh bạch & bảo vệ dữ liệu",
    desc: "Hồ sơ công khai không lộ thông tin liên hệ cá nhân, không thu thập CCCD, xác thực rõ kênh chính thức AmazingCast.",
  },
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <section className="relative editorial-grid-bg border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#4ea8ff]/35 bg-[#0e1c36]/90 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.2em] text-[#9bb0d3] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#e8c56e]" />
              Casting By AmazingCast · TP. Hồ Chí Minh
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Khung hình sắc nét cho mọi chiến dịch{" "}
              <span className="bg-gradient-to-r from-[#e8c56e] via-[#f5dfa1] to-[#4ea8ff] bg-clip-text text-transparent">
                TVC, Viral &amp; Điện ảnh.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#9bb0d3] sm:text-lg">
              Khám phá danh mục diễn viên, người mẫu và body double được tuyển chọn bởi AmazingCast. Lọc nhanh theo loại vai, xem thông số hình thể và lưu Shortlist trực tiếp cho buổi casting.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/talents"
                data-testid="home-hero-cta"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#e8c56e] px-6 py-3.5 text-sm font-semibold text-[#050b18] shadow-[0_12px_32px_-8px_rgba(232,197,110,0.55)] transition hover:bg-[#f2d488]"
              >
                Khám phá danh sách diễn viên
                <span aria-hidden="true">→</span>
              </Link>

              <Link
                href="/talents?role_type=BODY_DOUBLE"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0e1c36]/80 px-5 py-3.5 text-sm font-medium text-white transition hover:border-[#4ea8ff]/60 hover:bg-[#132548]"
              >
                Xem nhóm BODY DOUBLE
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-4 sm:grid-cols-3">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.code}
                className="navy-card rounded-2xl p-5"
              >
                <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[#e8c56e]">
                  {item.code}
                </span>
                <h2 className="mt-3 text-base font-semibold text-white">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#9bb0d3]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        data-testid="home-brands-strip"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <p className="font-mono text-[11px] tracking-[0.22em] text-[#6f87b0] uppercase">
          Nhãn hàng &amp; dự án tiêu biểu — Credit &ldquo;Casting By AmazingCast&rdquo;
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          {FEATURED_BRANDS.map((brand) => (
            <span
              key={brand}
              className="rounded-lg border border-white/10 bg-[#0b172e]/90 px-3.5 py-2 font-mono text-xs tracking-[0.14em] text-[#b9cbe8]"
            >
              {brand}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
