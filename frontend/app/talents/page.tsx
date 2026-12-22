import type { Metadata } from "next";
import { Suspense } from "react";
import { TalentsDirectory } from "@/components/TalentsDirectory";

export const metadata: Metadata = {
  title: "Danh sách diễn viên",
  description:
    "Tìm kiếm và lọc diễn viên, người mẫu, body double công khai tại AmazingCast.",
};

function TalentsFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="h-10 w-64 animate-pulse rounded-lg bg-white/10" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="navy-card overflow-hidden rounded-2xl">
            <div className="aspect-[3/4] animate-pulse bg-[#132548]/80" />
            <div className="space-y-3 p-5">
              <div className="h-5 w-2/3 animate-pulse rounded bg-white/10" />
              <div className="h-3.5 w-1/2 animate-pulse rounded bg-white/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TalentsPage() {
  return (
    <Suspense fallback={<TalentsFallback />}>
      <TalentsDirectory />
    </Suspense>
  );
}
