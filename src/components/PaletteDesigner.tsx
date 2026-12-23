"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Locale, Species } from "@/lib/types";
import { t } from "@/lib/i18n";
import { getCadMeta } from "@/lib/cad-symbols";
import {
  addPaletteSlugs,
  readPalette,
  subscribePalette,
  writePalette,
  type PaletteItem,
} from "@/lib/palette-store";
import { SpeciesArt } from "./SpeciesCard";

type CuratedCombo = {
  id: string;
  icon: string;
  title: { vi: string; en: string };
  subtitle: { vi: string; en: string };
  keywords: string[];
};

const CURATED_COMBOS: CuratedCombo[] = [
  {
    id: "tropical-resort",
    icon: "🌴",
    title: { vi: "Nhiệt đới Resort & Hồ bơi", en: "Tropical Resort & Poolside" },
    subtitle: { vi: "Chuối rẽ quạt, Cau Hawaii, Chuối pháo, Bạch trinh, Cao cẳng xanh", en: "Layered lush tropical foliage" },
    keywords: ["chuoi-re-quat", "cau-hawaii", "chuoi-phao", "bach-trinh", "cao-cang-xanh", "huyet-du"],
  },
  {
    id: "townhouse-garden",
    icon: "🏡",
    title: { vi: "Sân vườn Nhà phố & Biệt thự", en: "Townhouse & Villa Garden" },
    subtitle: { vi: "Mai vàng, Mật cật, Cẩm tú mai, Chiều tím, Cỏ xuyến chi", en: "Low-maintenance residential garden" },
    keywords: ["mai-vang", "mat-cat", "cam-tu-mai", "chieu-tim", "cay-co-xuyen-chi"],
  },
  {
    id: "roof-garden",
    icon: "🏢",
    title: { vi: "Vườn trên Mái / Tầng hầm (Roof Garden)", en: "Podium & Roof Garden" },
    subtitle: { vi: "Cây rễ chùm nhẹ tải, chịu nắng gió tốt trên sàn BTCT", en: "Lightweight fibrous-root species for slabs" },
    keywords: ["su-thai", "agao-my", "bup-ta", "chieu-hong", "cam-thach"],
  },
  {
    id: "urban-street",
    icon: "🏙️",
    title: { vi: "Công viên & Đường phố Đô thị", en: "Urban Park & Streetscape" },
    subtitle: { vi: "Cây bóng mát tầng cao kết hợp bụi viền chịu nắng & ô nhiễm", en: "Shade canopy trees with resilient border shrubs" },
    keywords: ["alstonia-scholaris", "dipterocarpus-alatus", "lagerstroemia-speciosa", "buom-hong", "ac-o"],
  },
  {
    id: "coastal-salt",
    icon: "🏖️",
    title: { vi: "Cảnh quan Ven biển Chịu mặn", en: "Coastal Salt-Tolerant" },
    subtitle: { vi: "Chọn lọc loài chịu gió biển, đất cát và hơi muối", en: "Wind- and salt-tolerant coastal palette" },
    keywords: ["bach-trinh", "dai-tuong-quan", "agao-my", "cay-co-xuyen-chi", "rhizophora-apiculata"],
  },
  {
    id: "water-edge",
    icon: "🪷",
    title: { vi: "Bờ hồ Sinh thái & Thủy sinh", en: "Eco-Pond & Wetland Edge" },
    subtitle: { vi: "Chuyển tiếp mềm từ mặt nước lên bờ đá tự nhiên", en: "Soft bio-edge transition from water to bank" },
    keywords: ["nelumbo-nucifera", "ray-voi", "chuoi-hoa", "cao-cang-soc", "ke-nhat"],
  },
];

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

export function PaletteDesigner({ lang, all }: { lang: Locale; all: Species[] }) {
  const [items, setItems] = useState<PaletteItem[]>([]);
  const [projectName, setProjectName] = useState(
    lang === "vi" ? "Dự án Cảnh quan — Bảng Cây Xanh" : "Landscape Project — Plant Schedule",
  );
  const [search, setSearch] = useState("");

  useEffect(() => {
    const sync = () => setItems(readPalette());
    sync();
    return subscribePalette(sync);
  }, []);

  const bySlug = useMemo(() => new Map(all.map((s) => [s.slug, s])), [all]);

  const resolved = useMemo(
    () =>
      items
        .map((it) => ({ ...it, species: bySlug.get(it.slug) }))
        .filter((x): x is PaletteItem & { species: Species } => Boolean(x.species)),
    [items, bySlug],
  );

  const suggestions = useMemo(() => {
    const q = norm(search.trim());
    if (!q) return [];
    const chosen = new Set(items.map((x) => x.slug));
    return all
      .filter((s) => s.kingdom === "flora" && !chosen.has(s.slug))
      .filter((s) => norm(`${s.name.vi} ${s.name.en} ${s.scientificName} ${s.landscape?.code ?? ""}`).includes(q))
      .slice(0, 8);
  }, [all, items, search]);

  const updateItem = (slug: string, patch: Partial<PaletteItem>) => {
    const next = items.map((x) => (x.slug === slug ? { ...x, ...patch } : x));
    setItems(next);
    writePalette(next);
  };

  const removeItem = (slug: string) => {
    const next = items.filter((x) => x.slug !== slug);
    setItems(next);
    writePalette(next);
  };

  const applyCombo = (combo: CuratedCombo) => {
    const valid = combo.keywords.filter((sl) => bySlug.has(sl));
    if (valid.length) addPaletteSlugs(valid);
  };

  const strataSummary = useMemo(() => {
    const m = new Map<string, number>();
    for (const row of resolved) {
      const cat = row.species.landscape?.mainCategory || t(row.species.group, lang);
      m.set(cat, (m.get(cat) ?? 0) + (row.qty || 1));
    }
    return Array.from(m.entries());
  }, [resolved, lang]);

  const exportCsv = () => {
    const header = ["STT", "Ma CAD", "Layer", "Ten Viet Nam", "Ten Khoa Hoc", "Phan Tang", "Chieu Cao Quy Cach", "Duong Kinh Tan (m)", "So Luong", "Ghi Chu"];
    const rows = resolved.map((r, i) => {
      const meta = getCadMeta(r.species);
      return [
        i + 1,
        meta.cadCode,
        meta.cadLayer,
        r.species.name.vi,
        r.species.scientificName,
        r.species.landscape?.mainCategory || r.species.group.vi,
        r.specHeight || meta.heightRef,
        meta.canopyM,
        r.qty,
        r.note || "",
      ]
        .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
        .join(",");
    });
    const csv = "\uFEFF" + [header.join(","), ...rows].join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bang-danh-muc-cay-xanh.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mt-6 space-y-10">
      {/* Section 1: Curated Planting Combos (/phoi-cay) */}
      <section>
        <h2 className="text-xl font-bold text-forest-900">
          🌿 {lang === "vi" ? "Kho Bộ Phối Cây Mẫu theo Chủ Đề" : "Curated Planting Combos"}
        </h2>
        <p className="mt-1 text-sm text-stone-600">
          {lang === "vi"
            ? "Chọn nhanh tổ hợp phối cây nhiều tầng tán để nạp trực tiếp vào Bảng cây dự án bên dưới."
            : "Pick a curated multi-layered planting combo to load directly into your project palette below."}
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CURATED_COMBOS.map((combo) => {
            const matched = combo.keywords.map((sl) => bySlug.get(sl)).filter(Boolean) as Species[];
            return (
              <div
                key={combo.id}
                className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl">{combo.icon}</span>
                    <span className="rounded-full bg-forest-50 px-2.5 py-0.5 text-xs font-semibold text-forest-800">
                      {matched.length} {lang === "vi" ? "loài" : "species"}
                    </span>
                  </div>
                  <h3 className="mt-2 font-bold text-forest-950">{t(combo.title, lang)}</h3>
                  <p className="mt-1 text-xs text-stone-600">{t(combo.subtitle, lang)}</p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {matched.map((s) => (
                      <Link
                        key={s.slug}
                        href={`/${lang}/species/${s.slug}`}
                        className="rounded-md bg-stone-100 px-2 py-0.5 text-[11px] text-stone-700 hover:bg-forest-100 hover:text-forest-900"
                      >
                        {t(s.name, lang)}
                      </Link>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => applyCombo(combo)}
                  className="mt-4 w-full rounded-xl bg-forest-700 py-2 text-xs font-semibold text-white hover:bg-forest-800"
                >
                  + {lang === "vi" ? "Nạp bộ cây vào Palette" : "Load combo into Palette"}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 2: Project Plant Palette Designer (/palette-designer) */}
      <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4">
          <div className="min-w-[240px] flex-1">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500">
              {lang === "vi" ? "Tên dự án / Hồ sơ bảng cây" : "Project / Plant Schedule Name"}
            </label>
            <input
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-1.5 text-base font-bold text-forest-950 outline-none focus:border-forest-500"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!resolved.length}
              onClick={exportCsv}
              className="rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-40"
            >
              ⬇ {lang === "vi" ? "Xuất Excel (.CSV)" : "Export CSV (Excel)"}
            </button>
            <button
              type="button"
              disabled={!resolved.length}
              onClick={() => window.print()}
              className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-40"
            >
              🖨 {lang === "vi" ? "In Bảng Cây PDF" : "Print PDF"}
            </button>
            {resolved.length ? (
              <button
                type="button"
                onClick={() => {
                  setItems([]);
                  writePalette([]);
                }}
                className="rounded-xl border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50"
              >
                {lang === "vi" ? "Xóa tất cả" : "Clear all"}
              </button>
            ) : null}
          </div>
        </div>

        {/* Quick Search & Add Plant */}
        <div className="relative mt-4">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              lang === "vi"
                ? "+ Tìm và thêm nhanh loài cây vào bảng dự án (tên Việt, khoa học, mã cây)…"
                : "+ Search and quick-add a plant to this project schedule…"
            }
            className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm outline-none focus:border-forest-500 focus:ring-2 focus:ring-forest-100"
          />
          {suggestions.length ? (
            <div className="absolute z-20 mt-1 w-full overflow-hidden rounded-xl border border-stone-200 bg-white shadow-xl">
              {suggestions.map((s) => (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => {
                    addPaletteSlugs([s.slug]);
                    setSearch("");
                  }}
                  className="flex w-full items-center justify-between gap-3 border-b border-stone-100 px-3.5 py-2 text-left text-sm hover:bg-forest-50 last:border-0"
                >
                  <div>
                    <span className="font-semibold text-forest-900">{t(s.name, lang)}</span>{" "}
                    <span className="sci text-xs text-stone-500">({s.scientificName})</span>
                  </div>
                  <span className="rounded bg-forest-100 px-2 py-0.5 text-xs font-bold text-forest-800">+ Thêm</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Canopy Stratum Distribution Bar */}
        {strataSummary.length ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {strataSummary.map(([cat, qty]) => (
              <span
                key={cat}
                className="rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-800 ring-1 ring-forest-200"
              >
                {cat}: <b>{qty}</b>
              </span>
            ))}
          </div>
        ) : null}

        {/* Schedule Table */}
        {resolved.length ? (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-50 text-xs font-bold uppercase tracking-wider text-stone-600">
                  <th className="p-2.5">#</th>
                  <th className="p-2.5">{lang === "vi" ? "Loài cây" : "Plant"}</th>
                  <th className="p-2.5">{lang === "vi" ? "Mã CAD / Layer" : "CAD Code / Layer"}</th>
                  <th className="p-2.5">{lang === "vi" ? "Tầng tán" : "Stratum"}</th>
                  <th className="p-2.5">{lang === "vi" ? "Quy cách H" : "Height Spec"}</th>
                  <th className="w-24 p-2.5">{lang === "vi" ? "Số lượng" : "Qty"}</th>
                  <th className="p-2.5">{lang === "vi" ? "Ghi chú" : "Notes"}</th>
                  <th className="w-10 p-2.5" />
                </tr>
              </thead>
              <tbody>
                {resolved.map((row, idx) => {
                  const meta = getCadMeta(row.species);
                  return (
                    <tr key={row.slug} className="border-b border-stone-100 align-middle">
                      <td className="p-2.5 font-mono text-xs text-stone-500">{idx + 1}</td>
                      <td className="p-2.5">
                        <div className="flex items-center gap-2.5">
                          <div className="h-10 w-12 shrink-0 overflow-hidden rounded-lg">
                            <SpeciesArt s={row.species} className="h-full w-full" />
                          </div>
                          <div className="min-w-0">
                            <Link
                              href={`/${lang}/species/${row.slug}`}
                              className="block truncate font-bold text-forest-900 hover:underline"
                            >
                              {t(row.species.name, lang)}
                            </Link>
                            <span className="sci block truncate text-xs text-stone-500">
                              {row.species.scientificName}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="p-2.5 font-mono text-xs">
                        <p className="font-bold text-forest-800">{meta.cadCode}</p>
                        <p className="text-[11px] text-stone-500">{meta.cadLayer}</p>
                      </td>
                      <td className="p-2.5 text-xs text-stone-700">
                        {row.species.landscape?.mainCategory || t(row.species.group, lang)}
                      </td>
                      <td className="p-2.5">
                        <input
                          value={row.specHeight ?? meta.heightRef}
                          onChange={(e) => updateItem(row.slug, { specHeight: e.target.value })}
                          className="w-28 rounded border border-stone-300 px-2 py-1 text-xs"
                        />
                      </td>
                      <td className="p-2.5">
                        <input
                          type="number"
                          min={1}
                          value={row.qty}
                          onChange={(e) =>
                            updateItem(row.slug, { qty: Math.max(1, Number(e.target.value) || 1) })
                          }
                          className="w-20 rounded border border-stone-300 px-2 py-1 text-xs font-semibold"
                        />
                      </td>
                      <td className="p-2.5">
                        <input
                          value={row.note ?? ""}
                          placeholder={lang === "vi" ? "Vị trí / quy cách bầu…" : "Zone / rootball…"}
                          onChange={(e) => updateItem(row.slug, { note: e.target.value })}
                          className="w-full min-w-[140px] rounded border border-stone-300 px-2 py-1 text-xs"
                        />
                      </td>
                      <td className="p-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => removeItem(row.slug)}
                          className="rounded p-1 text-stone-400 hover:bg-red-50 hover:text-red-600"
                          title="Remove"
                        >
                          ✕
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-dashed border-stone-300 p-8 text-center text-sm text-stone-500">
            {lang === "vi"
              ? "Bảng cây dự án đang trống. Hãy chọn 1 bộ phối cây mẫu ở trên, tìm thêm nhanh ở ô tìm kiếm, hoặc bấm nút (+) trên bất kỳ loài cây nào trong Thư viện Cây xanh."
              : "Your project plant palette is empty. Load a curated combo above, search to add plants, or click (+) on any plant in the library."}
          </div>
        )}
      </section>
    </div>
  );
}
