import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLiveSpecies } from "@/lib/species-store";
import { hasLocale } from "@/lib/i18n";
import { PaletteDesigner } from "@/components/PaletteDesigner";

export async function generateMetadata({ params }: PageProps<"/[lang]/palette">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: lang === "vi" ? "Phối cây & Thiết kế Bảng cây Dự án" : "Planting Combos & Palette Designer",
  };
}

export default async function PalettePage({ params }: PageProps<"/[lang]/palette">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const species = await getLiveSpecies();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <p className="text-xs font-bold uppercase tracking-wider text-forest-700">
        🎨 PLANTING PALETTE DESIGNER
      </p>
      <h1 className="mt-1 text-3xl font-bold text-forest-900">
        {lang === "vi" ? "Kho Phối Cây & Bảng Cây Dự Án" : "Planting Combos & Project Palette"}
      </h1>
      <p className="mt-2 max-w-3xl text-sm text-stone-600">
        {lang === "vi"
          ? "Tham khảo các tổ hợp phối cây nhiều tầng tán, lập bảng danh mục cây công trình với mã CAD/Layer tự động và xuất file Excel (.CSV) hoặc in hồ sơ PDF."
          : "Explore layered planting combinations, assemble your project plant schedule with CAD codes/layers, and export directly to Excel (.CSV) or PDF."}
      </p>
      <PaletteDesigner lang={lang} all={species} />
    </div>
  );
}
