import type { Metadata } from "next";
import { Suspense } from "react";
import { TalentDetailView } from "@/components/TalentDetailView";

export const metadata: Metadata = {
  title: "Hồ sơ diễn viên",
  description: "Thông tin hồ sơ công khai của diễn viên tại AmazingCast.",
};

async function TalentDetailLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <TalentDetailView slug={slug} />;
}

function DetailFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="h-9 w-40 animate-pulse rounded-xl bg-white/10" />
      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="aspect-[3/4] animate-pulse rounded-2xl bg-[#132548]/80 lg:col-span-5" />
        <div className="space-y-4 lg:col-span-7">
          <div className="h-10 w-2/3 animate-pulse rounded-lg bg-white/10" />
          <div className="h-24 w-full animate-pulse rounded-2xl bg-[#10203e]" />
        </div>
      </div>
    </div>
  );
}

export default function TalentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<DetailFallback />}>
      <TalentDetailLoader params={params} />
    </Suspense>
  );
}
