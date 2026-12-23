import Link from "next/link";
import { notFound } from "next/navigation";
import { getLiveSpecies } from "@/lib/species-store";
import { getDict, hasLocale, REGIONS, t, TAGS } from "@/lib/i18n";
import { TECH_DETAILS } from "@/data/tech-details";
import type { L, RegionId, TagId } from "@/lib/types";
import { SpeciesArt, SpeciesCard } from "@/components/SpeciesCard";
import { TraitIcon } from "@/components/TraitIcon";

const FEATURED_PLANT = "alstonia-scholaris";

const CANOPY_CARDS: { key: string; label: L; icon: string }[] = [
  { key: "BÓNG MÁT", label: { vi: "Cây Bóng Mát", en: "Shade Trees" }, icon: "🌳" },
  { key: "CÂY TẦM TRUNG (Tiểu mộc)", label: { vi: "Cây Tầm Trung", en: "Medium Trees" }, icon: "🌲" },
  { key: "BỤI CAO", label: { vi: "Cây Bụi Cao", en: "Tall Shrubs" }, icon: "🌿" },
  { key: "BỤI THẤP", label: { vi: "Cây Bụi Thấp", en: "Low Shrubs" }, icon: "🌺" },
  { key: "PHỦ NỀN", label: { vi: "Cây Phủ Nền", en: "Groundcovers" }, icon: "☘️" },
  { key: "DÂY LEO", label: { vi: "Cây Dây Leo", en: "Climbers & Vines" }, icon: "🪴" },
  { key: "THỦY SINH", label: { vi: "Cây Thủy Sinh", en: "Aquatic Plants" }, icon: "🪷" },
  { key: "NỘI THẤT", label: { vi: "Cây Nội Thất", en: "Indoor Plants" }, icon: "🪴" },
  { key: "XƯƠNG RỒNG & MỌNG NƯỚC", label: { vi: "Xương Rồng & Mọng Nước", en: "Succulents" }, icon: "🌵" },
];

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDict(lang);

  const species = await getLiveSpecies();
  const floraCount = species.filter((s) => s.kingdom === "flora").length;
  const faunaCount = species.filter((s) => s.kingdom === "fauna").length;
  const latest = [...species]
    .filter((s) => s.kingdom === "flora")
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt))
    .slice(0, 10);

  const featuredPlant = species.find((s) => s.slug === FEATURED_PLANT) ?? species[0];

  const stats = [
    {
      label: lang === "vi" ? "Loài cây cảnh quan" : "Landscape Plants",
      value: floraCount,
      href: `/${lang}/species?kingdom=flora`,
    },
    {
      label: lang === "vi" ? "Chi tiết CAD điển hình" : "CAD Details (TCVN)",
      value: TECH_DETAILS.length,
      href: `/${lang}/details`,
    },
    {
      label: lang === "vi" ? "Bộ phối cây & Palette" : "Planting Palette",
      value: "6+",
      href: `/${lang}/palette`,
    },
    {
      label: lang === "vi" ? "Động vật bản địa" : "Native Fauna",
      value: faunaCount,
      href: `/${lang}/species?kingdom=fauna`,
    },
  ];

  // 7-Library Landscape Ecosystem (referencing thuviencanhquan.vn architecture)
  const libraries = [
    {
      icon: "🌿",
      title: { vi: "Thư viện Cây xanh", en: "Plant Library" },
      count: floraCount,
      status: "live" as const,
      href: `/${lang}/species?kingdom=flora`,
      desc: { vi: "Ảnh đa góc độ, thông số KTS, tải .DXF/.SVG", en: "Multi-angle photos, specs & 2D CAD DXF/SVG" },
    },
    {
      icon: "📐",
      title: { vi: "Chi tiết Cấu tạo CAD", en: "CAD Typical Details" },
      count: TECH_DETAILS.length,
      status: "live" as const,
      href: `/${lang}/details`,
      desc: { vi: "32 chi tiết TCVN: Hố cây, mái xanh, lát đá, hồ nước", en: "32 TCVN details: tree pits, green roofs, paving, ponds" },
    },
    {
      icon: "🎨",
      title: { vi: "Phối cây & Palette", en: "Planting Combos & Palette" },
      count: 6,
      status: "live" as const,
      href: `/${lang}/palette`,
      desc: { vi: "Bộ phối cây theo tầng tán & xuất Excel/PDF", en: "Layered planting combos & CSV/PDF export" },
    },
    {
      icon: "🧱",
      title: { vi: "Vật liệu Cảnh quan", en: "Landscape Materials" },
      count: 4138,
      status: "roadmap" as const,
      href: `/${lang}/details?cat=paving`,
      desc: { vi: "Đá tự nhiên, gạch lát, chống trượt (Giai đoạn 2)", en: "Natural stone, pavers & slip ratings (Phase 2)" },
    },
    {
      icon: "🪑",
      title: { vi: "Tiện ích Ngoài trời", en: "Site Furniture" },
      count: 4579,
      status: "roadmap" as const,
      href: `/${lang}/details?cat=furniture`,
      desc: { vi: "Ghế băng, pergola, sân chơi (Giai đoạn 2)", en: "Benches, pergolas & play structures (Phase 2)" },
    },
    {
      icon: "💡",
      title: { vi: "Chiếu sáng & Thoát nước", en: "Lighting & Drainage" },
      count: 3926,
      status: "roadmap" as const,
      href: `/${lang}/details?cat=lighting`,
      desc: { vi: "Đèn IP65–68, rãnh khe, hồ sinh học (Giai đoạn 2)", en: "IP65–68 fixtures, slot drains & bioswales (Phase 2)" },
    },
  ];

  return (
    <>
      {/* Editorial Dark-Forest Hero (merging thuviencanhquan.vn & vn-flora-fauna) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0d1117] via-forest-900 to-forest-800 text-white">
        <div className="pointer-events-none absolute -right-10 -top-10 text-[16rem] opacity-10 select-none">🌿</div>
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            📐 {lang === "vi" ? "Cổng Tài Nguyên Kiến Trúc Cảnh Quan Việt Nam" : "Vietnam Landscape Architecture Resource Portal"}
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">{d.hero.title}</h1>
          <p className="mt-4 max-w-2xl text-forest-100/90 sm:text-lg">{d.hero.subtitle}</p>
          <form action={`/${lang}/species`} className="mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-2xl sm:flex-row">
            <select
              name="kingdom"
              defaultValue="flora"
              className="rounded-xl bg-forest-50 px-3 py-3 text-sm font-medium text-forest-800 outline-none"
              aria-label="Kingdom"
            >
              <option value="flora">{d.kingdom.flora}</option>
              <option value="">{d.kingdom.all}</option>
              <option value="fauna">{d.kingdom.fauna}</option>
            </select>
            <input
              name="q"
              placeholder={d.hero.placeholder}
              className="flex-1 rounded-xl px-4 py-3 text-stone-800 outline-none placeholder:text-stone-400"
            />
            <button className="rounded-xl bg-forest-700 px-6 py-3 font-semibold text-white hover:bg-forest-800">
              {d.hero.search}
            </button>
          </form>
        </div>
      </section>

      {/* Live Stats Counters */}
      <section className="mx-auto -mt-7 grid max-w-6xl grid-cols-2 gap-3 px-4 sm:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="relative rounded-xl bg-white p-4 shadow-md ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:ring-forest-400"
          >
            <p className="text-3xl font-bold text-forest-800">{s.value}</p>
            <p className="text-sm text-stone-600">{s.label}</p>
          </Link>
        ))}
      </section>

      {/* Ecosystem Libraries Overview */}
      <section className="mx-auto mt-14 max-w-6xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold text-forest-900">
              {lang === "vi" ? "Hệ sinh thái Thư viện Cảnh quan" : "Landscape Library Ecosystem"}
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              {lang === "vi"
                ? "Chuẩn hóa theo cấu trúc đa thư viện dành cho Kiến trúc sư Cảnh quan."
                : "Structured multi-library workspace built for Landscape Architects."}
            </p>
          </div>
          <Link href={`/${lang}/details`} className="text-sm font-semibold text-forest-700 hover:underline">
            {lang === "vi" ? "Xem 32 Chi tiết CAD →" : "Browse 32 CAD Details →"}
          </Link>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {libraries.map((lib) => (
            <Link
              key={lib.title.en}
              href={lib.href}
              className="group flex flex-col justify-between rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-0.5 hover:ring-forest-400"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{lib.icon}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      lib.status === "live"
                        ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                        : "bg-amber-50 text-amber-800 ring-1 ring-amber-200"
                    }`}
                  >
                    {lib.status === "live"
                      ? lang === "vi"
                        ? "Sẵn sàng"
                        : "Live"
                      : lang === "vi"
                        ? "Lộ trình GĐ2"
                        : "Phase 2"}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-forest-900 group-hover:text-forest-700">
                  {t(lib.title, lang)}
                </h3>
                <p className="mt-1 text-sm text-stone-600">{t(lib.desc, lang)}</p>
              </div>
              <p className="mt-4 font-mono text-xs font-semibold text-forest-700">
                {lib.count.toLocaleString("vi-VN")} {lang === "vi" ? "mục dữ liệu" : "entries"} →
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Browse by Canopy Stratum (9 groups from thuviencanhquan.vn) */}
      <section className="mx-auto mt-14 max-w-6xl px-4">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold text-forest-900">
            {lang === "vi" ? "Tra cứu theo Tầng tán Cảnh quan" : "Browse by Canopy Stratum"}
          </h2>
          <Link href={`/${lang}/species?kingdom=flora`} className="text-sm font-semibold text-forest-600 hover:underline">
            {d.home.viewAll} →
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {CANOPY_CARDS.map((c) => {
            const count = species.filter((s) => s.landscape?.mainCategory === c.key).length;
            return (
              <Link
                key={c.key}
                href={`/${lang}/species?kingdom=flora&mainCat=${encodeURIComponent(c.key)}`}
                className="flex items-center gap-3 rounded-xl bg-white p-3.5 shadow-sm ring-1 ring-stone-200 transition hover:bg-forest-50 hover:ring-forest-300"
              >
                <span className="text-2xl">{c.icon}</span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-forest-900">{t(c.label, lang)}</p>
                  <p className="text-xs text-stone-500">
                    {count} {lang === "vi" ? "loài" : "species"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* What's new */}
      <section className="mx-auto mt-14 max-w-6xl px-4">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold text-forest-900">{d.home.whatsNew}</h2>
          <Link href={`/${lang}/species?kingdom=flora&sort=new`} className="text-sm font-semibold text-forest-600 hover:underline">
            {d.home.viewAll} →
          </Link>
        </div>
        <div className="no-scrollbar mt-4 flex snap-x items-stretch gap-4 overflow-x-auto pb-2">
          {latest.map((s) => (
            <div key={s.slug} className="w-48 shrink-0 snap-start">
              <SpeciesCard s={s} lang={lang} />
            </div>
          ))}
        </div>
      </section>

      {/* Featured Plant + Quick CAD Detail Highlight */}
      <section className="mx-auto mt-14 grid max-w-6xl gap-6 px-4 md:grid-cols-2">
        <article className="flex overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200">
          <SpeciesArt s={featuredPlant} className="w-2/5 shrink-0" />
          <div className="flex flex-col gap-2 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-forest-600">{d.home.plantOfMonth}</p>
            <h3 className="text-xl font-bold text-forest-900">{t(featuredPlant.name, lang)}</h3>
            <p className="sci text-sm text-stone-600">{featuredPlant.scientificName}</p>
            <p className="line-clamp-4 text-sm text-stone-700">{t(featuredPlant.summary, lang)}</p>
            <Link href={`/${lang}/species/${featuredPlant.slug}`} className="mt-auto text-sm font-semibold text-forest-600 hover:underline">
              {d.home.learnMore} →
            </Link>
          </div>
        </article>

        <article className="flex flex-col justify-between rounded-2xl bg-[#0f1713] p-6 text-white shadow-sm ring-1 ring-emerald-900/60">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              📐 {lang === "vi" ? "Thư viện Kỹ thuật & AutoCAD" : "Technical CAD & AutoCAD Workflow"}
            </p>
            <h3 className="mt-2 text-xl font-bold">
              {lang === "vi"
                ? "32 Chi tiết Cấu tạo Điển hình & Xuất trực tiếp .DXF"
                : "32 Typical Landscape Construction Details & .DXF Export"}
            </h3>
            <p className="mt-2 text-sm text-stone-300">
              {lang === "vi"
                ? "Đầy đủ mặt cắt hố trồng cây, vườn mái tầng hầm (Roof Garden), sân đường lát đá, rãnh thoát nước khe, hồ tràn vô cực, chiếu sáng IP67 kèm tiêu chuẩn TCVN & QA/QC."
                : "Complete cross-sections for tree pits, podium roof gardens, stone paving, slot drains, infinity ponds & IP67 lighting with TCVN standards & QA/QC."}
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href={`/${lang}/details`}
              className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              {lang === "vi" ? "Mở Thư viện CAD →" : "Open CAD Library →"}
            </Link>
            <Link
              href={`/${lang}/palette`}
              className="rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
            >
              🎨 {lang === "vi" ? "Lập Bảng phối cây" : "Planting Palette"}
            </Link>
          </div>
        </article>
      </section>

      {/* Browse by Theme Tags */}
      <section className="mx-auto mt-14 max-w-6xl px-4">
        <h2 className="text-2xl font-bold text-forest-900">{d.home.browseTags}</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {(Object.keys(TAGS) as TagId[]).map((id) => {
            const count = species.filter((s) => s.tags.includes(id)).length;
            return (
              <Link
                key={id}
                href={`/${lang}/species?tag=${id}`}
                className="flex flex-col items-center gap-1 rounded-xl bg-white p-4 text-center shadow-sm ring-1 ring-stone-200 hover:bg-forest-50 hover:ring-forest-200"
              >
                <TraitIcon id={id} className="h-9 w-9" />
                <span className="text-sm font-medium text-forest-900">{t(TAGS[id], lang)}</span>
                <span className="text-xs text-stone-500">{count}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Regions */}
      <section className="mx-auto mt-14 max-w-6xl px-4">
        <h2 className="text-2xl font-bold text-forest-900">{d.home.regions}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {(Object.keys(REGIONS) as RegionId[]).map((r) => (
            <Link
              key={r}
              href={`/${lang}/species?region=${r}`}
              className="rounded-full bg-white px-4 py-2 text-sm font-medium text-forest-800 ring-1 ring-forest-200 hover:bg-forest-600 hover:text-white"
            >
              📍 {t(REGIONS[r], lang)}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
