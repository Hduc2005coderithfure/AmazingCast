import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ShortlistProvider } from "@/lib/shortlist";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AmazingCast — Casting Agency | Diễn viên, Người mẫu & Body Double",
    template: "%s | AmazingCast",
  },
  description:
    "Cung ứng diễn viên, người mẫu và body double chuyên nghiệp cho TVC, Viral, KV, Social Ads, MV, Short film và Phim điện ảnh.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <ShortlistProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </ShortlistProvider>
      </body>
    </html>
  );
}
