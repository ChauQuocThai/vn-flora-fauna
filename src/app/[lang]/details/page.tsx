import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { TechDetailsExplorer } from "@/components/TechDetailsExplorer";

export async function generateMetadata({ params }: PageProps<"/[lang]/details">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: lang === "vi" ? "Chi tiết Kỹ thuật Cảnh quan CAD" : "Landscape CAD Typical Details",
  };
}

export default async function DetailsPage({
  params,
  searchParams,
}: PageProps<"/[lang]/details">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-forest-700">
            📐 TCVN · QCVN · AutoCAD R12 (.DXF)
          </p>
          <h1 className="mt-1 text-3xl font-bold text-forest-900">
            {lang === "vi"
              ? "Thư viện 32 Chi tiết Cấu tạo Cảnh quan Điển hình"
              : "32 Typical Landscape Construction Details"}
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-stone-600">
            {lang === "vi"
              ? "Mặt cắt kỹ thuật chuẩn KTS Cảnh quan Việt Nam: hố trồng cây, vườn mái tầng hầm, lát đá sân đường, thoát nước khe, hồ tràn vô cực, chiếu sáng IP67 và tiện ích ngoài trời — kèm tải trực tiếp .DXF/.SVG."
              : "Vietnamese landscape construction cross-sections: tree pits, podium roof gardens, paving, slot drainage, water features, IP67 lighting and site furniture with direct .DXF/.SVG download."}
          </p>
        </div>
      </div>

      <Suspense fallback={<p className="mt-6 text-stone-500">…</p>}>
        <DetailsLoader lang={lang} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function DetailsLoader({
  lang,
  searchParams,
}: {
  lang: Locale;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const raw = sp.cat;
  const cat = Array.isArray(raw) ? raw[0] : (raw ?? "");
  return <TechDetailsExplorer lang={lang} initialCat={cat} />;
}
