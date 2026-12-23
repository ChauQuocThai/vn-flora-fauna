"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { Dict } from "@/lib/i18n";
import { IUCN, REGIONS, t, TAGS } from "@/lib/i18n";
import type { IucnStatus, Kingdom, Locale, RegionId, Species, TagId } from "@/lib/types";
import {
  CHARACTERISTICS,
  GROWTH_HABITAT,
  GROWTH_RATE,
  PLANT_FORM,
  SUNLIGHT,
  TOPOGRAPHY,
  TRAIT_GROUP_LABELS,
  WATER,
  type CharacteristicId,
  type GrowthHabitatId,
  type GrowthRateId,
  type PlantFormId,
  type SunlightId,
  type TopographyId,
  type WaterId,
} from "@/lib/traits";
import { getCadMeta, renderPlanSvg } from "@/lib/cad-symbols";
import { readPalette, subscribePalette, togglePaletteItem } from "@/lib/palette-store";
import { SpeciesArt, SpeciesCard } from "./SpeciesCard";
import { TraitIcon } from "./TraitIcon";

export type Filters = {
  q: string;
  kingdom: Kingdom | "";
  tags: TagId[];
  region: RegionId | "";
  iucn: IucnStatus | "";
  family: string;
  group: string;
  topo?: TopographyId | "";
  form?: PlantFormId | "";
  sun?: SunlightId | "";
  water?: WaterId | "";
  rate?: GrowthRateId | "";
  hab?: GrowthHabitatId | "";
  char?: CharacteristicId | "";
  mainCat?: string;
  flowerColor?: string;
  heightRange?: string;
  country?: string;
  sort: "name" | "sci" | "new";
};

const PAGE_SIZE = 60;

const COMMON_TAGS: TagId[] = ["native", "endemic", "threatened", "coastal", "wetland", "invasive"];
const FLORA_TAGS: TagId[] = [
  "street-tree",
  "ornamental",
  "full-sun",
  "partial-shade",
  "moderate-water",
  "water-loving",
  "drought-tolerant",
  "fragrant",
  "medicinal",
  "edible",
  "mangrove",
  "wildlife",
];

const LANDSCAPE_CATEGORIES = [
  "BÓNG MÁT",
  "CÂY TẦM TRUNG (Tiểu mộc)",
  "BỤI CAO",
  "BỤI THẤP",
  "PHỦ NỀN",
  "DÂY LEO",
  "THỦY SINH",
  "NỘI THẤT",
  "XƯƠNG RỒNG & MỌNG NƯỚC",
] as const;

const FLOWER_COLORS = [
  "Trắng",
  "Vàng",
  "Đỏ",
  "Hồng",
  "Cam",
  "Tím",
  "Xanh dương",
  "Xanh lá",
  "Nhiều màu",
  "Không có hoa",
] as const;

const HEIGHT_RANGES = [
  { value: "0:300", vi: "≤ 300 mm (Thảm / phủ nền)", en: "≤ 300 mm" },
  { value: "300:1000", vi: "300 – 1000 mm (Bụi thấp)", en: "300 – 1000 mm" },
  { value: "1000:2000", vi: "1 – 2 m (Bụi cao)", en: "1 – 2 m" },
  { value: "2000:5000", vi: "2 – 5 m (Tiểu mộc)", en: "2 – 5 m" },
  { value: "5000:999999", vi: "> 5 m (Bóng mát)", en: "> 5 m" },
] as const;

const COUNTRIES = [
  { value: "VN", vi: "Việt Nam (VN)", en: "Vietnam (VN)" },
  { value: "US", vi: "Hoa Kỳ (US)", en: "United States (US)" },
  { value: "AE", vi: "UAE (AE)", en: "UAE (AE)" },
  { value: "SA", vi: "Ả Rập Xê-út (SA)", en: "Saudi Arabia (SA)" },
  { value: "KW", vi: "Kuwait (KW)", en: "Kuwait (KW)" },
] as const;

/** Lowercase + strip Vietnamese diacritics so "bang dai loan" matches "Bàng Đài Loan". */
const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

function matchHeight(s: Species, range: string): boolean {
  if (!range) return true;
  const [minStr, maxStr] = range.split(":");
  const rMin = Number(minStr);
  const rMax = Number(maxStr);
  const h = s.landscape?.heightMaxMm || s.landscape?.heightMinMm || 0;
  if (!h) return false;
  return h >= rMin && h <= rMax;
}

export function SpeciesExplorer({
  lang,
  d,
  all,
  initial,
}: {
  lang: Locale;
  d: Dict;
  all: Species[];
  initial: Filters;
}) {
  const [f, setF] = useState<Filters>(initial);
  const [viewMode, setViewMode] = useState<"grid" | "list" | "cad">("grid");
  const [page, setPage] = useState(1);
  const [paletteSlugs, setPaletteSlugs] = useState<Set<string>>(new Set());

  useEffect(() => {
    const sync = () => setPaletteSlugs(new Set(readPalette().map((x) => x.slug)));
    sync();
    return subscribePalette(sync);
  }, []);

  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => {
    setPage(1);
    setF((p) => ({ ...p, [k]: v }));
  };

  const setKingdom = (next: Kingdom | "") => {
    setPage(1);
    setF((p) => {
      const nextScope = all.filter((s) => !next || s.kingdom === next);
      const validGroup = !p.group || nextScope.some((s) => s.group.en === p.group);
      const validFamily = !p.family || nextScope.some((s) => s.family === p.family);
      const isFauna = next === "fauna";
      return {
        ...p,
        kingdom: next,
        tags: isFauna ? p.tags.filter((tg) => COMMON_TAGS.includes(tg)) : p.tags,
        group: validGroup ? p.group : "",
        family: validFamily ? p.family : "",
        ...(isFauna
          ? { topo: "", form: "", sun: "", water: "", rate: "", hab: "", char: "", mainCat: "", flowerColor: "", heightRange: "", country: "" }
          : {}),
      };
    });
  };

  // Sync shareable URL query string
  useEffect(() => {
    const p = new URLSearchParams();
    if (f.q) p.set("q", f.q);
    if (f.kingdom) p.set("kingdom", f.kingdom);
    if (f.tags.length) p.set("tag", f.tags.join(","));
    if (f.region) p.set("region", f.region);
    if (f.iucn) p.set("iucn", f.iucn);
    if (f.family) p.set("family", f.family);
    if (f.group) p.set("group", f.group);
    if (f.topo) p.set("topo", f.topo);
    if (f.form) p.set("form", f.form);
    if (f.sun) p.set("sun", f.sun);
    if (f.water) p.set("water", f.water);
    if (f.rate) p.set("rate", f.rate);
    if (f.hab) p.set("hab", f.hab);
    if (f.char) p.set("char", f.char);
    if (f.mainCat) p.set("mainCat", f.mainCat);
    if (f.flowerColor) p.set("flowerColor", f.flowerColor);
    if (f.heightRange) p.set("heightRange", f.heightRange);
    if (f.country) p.set("country", f.country);
    if (f.sort !== "name") p.set("sort", f.sort);
    const qs = p.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [f]);

  const catCounts = useMemo(() => {
    const m = new Map<string, number>();
    for (const s of all) {
      const mc = s.landscape?.mainCategory;
      if (mc) m.set(mc, (m.get(mc) ?? 0) + 1);
    }
    return m;
  }, [all]);

  const results = useMemo(() => {
    const q = norm(f.q.trim());
    const list = all.filter((s) => {
      if (f.kingdom && s.kingdom !== f.kingdom) return false;
      if (f.region && !s.regions.includes(f.region)) return false;
      if (f.iucn && s.iucn !== f.iucn) return false;
      if (f.family && s.family !== f.family) return false;
      if (f.group && s.group.en !== f.group) return false;
      if (f.mainCat && s.landscape?.mainCategory !== f.mainCat) return false;
      if (f.flowerColor && !(s.landscape?.flowerColor ?? "").includes(f.flowerColor)) return false;
      if (f.heightRange && !matchHeight(s, f.heightRange)) return false;
      if (f.country && !(s.landscape?.sourceCountries ?? "").includes(f.country)) return false;
      if (f.topo && !s.traits?.topography?.includes(f.topo)) return false;
      if (f.form && !s.traits?.plantForm?.includes(f.form)) return false;
      if (f.sun && s.traits?.sunlight !== f.sun) return false;
      if (f.water && s.traits?.water !== f.water) return false;
      if (f.rate && s.traits?.growthRate !== f.rate) return false;
      if (f.hab && !s.traits?.growthHabitat?.includes(f.hab)) return false;
      if (f.char && !s.traits?.characteristics?.includes(f.char)) return false;
      if (f.tags.some((tg) => !s.tags.includes(tg))) return false;
      if (q) {
        const hay = norm(
          [
            s.name.vi,
            s.name.en,
            s.scientificName,
            s.family,
            s.landscape?.code ?? "",
            s.landscape?.mainCategory ?? "",
            ...(s.otherNames ?? []),
          ].join(" "),
        );
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const collator = new Intl.Collator(lang);
    return list.sort((a, b) =>
      f.sort === "sci"
        ? a.scientificName.localeCompare(b.scientificName)
        : f.sort === "new"
          ? b.addedAt.localeCompare(a.addedAt)
          : collator.compare(t(a.name, lang), t(b.name, lang)),
    );
  }, [all, f, lang]);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = useMemo(
    () => results.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [results, safePage],
  );

  const toggleTag = (id: TagId) =>
    set("tags", f.tags.includes(id) ? f.tags.filter((x) => x !== id) : [...f.tags, id]);

  const hasFilters = Boolean(
    f.q ||
      f.kingdom ||
      f.tags.length ||
      f.region ||
      f.iucn ||
      f.family ||
      f.group ||
      f.mainCat ||
      f.flowerColor ||
      f.heightRange ||
      f.country ||
      f.topo ||
      f.form ||
      f.sun ||
      f.water ||
      f.rate ||
      f.hab ||
      f.char,
  );
  const hasTraitFilters = Boolean(f.topo || f.form || f.sun || f.water || f.rate || f.hab || f.char);

  const scope = useMemo(() => all.filter((s) => !f.kingdom || s.kingdom === f.kingdom), [all, f.kingdom]);
  const families = useMemo(
    () => [...new Set(scope.map((s) => s.family).filter((x) => x && x !== "Đang cập nhật"))].sort(),
    [scope],
  );
  const groups = useMemo(
    () =>
      [...new Map(scope.map((s) => [s.group.en, s.group])).values()].sort((a, b) =>
        t(a, lang).localeCompare(t(b, lang), lang),
      ),
    [scope, lang],
  );

  const onTogglePalette = (slug: string) => {
    togglePaletteItem(slug);
    setPaletteSlugs(new Set(readPalette().map((x) => x.slug)));
  };

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[290px_1fr]">
      {/* Sidebar filters (thuviencanhquan.vn accordion style + vn-flora-fauna traits) */}
      <aside className="space-y-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:self-start lg:overflow-y-auto lg:overscroll-contain">
        <input
          value={f.q}
          onChange={(e) => set("q", e.target.value)}
          placeholder={d.hero.placeholder}
          className="w-full rounded-lg border border-stone-300 px-3 py-2 text-[13px] outline-none focus:border-forest-500 focus:ring-2 focus:ring-forest-100"
        />

        <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-forest-200 text-sm font-medium">
          {(["flora", "fauna"] as const).map((k) => {
            const active = f.kingdom === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => setKingdom(active ? "" : k)}
                className={`py-2 transition ${active ? "bg-forest-600 text-white" : "text-forest-800 hover:bg-forest-50"}`}
              >
                {d.kingdom[k]}
              </button>
            );
          })}
        </div>

        {/* Landscape Canopy Strata (thuviencanhquan.vn primary facet) */}
        {f.kingdom !== "fauna" ? (
          <details open className="rounded-xl border border-forest-100 bg-forest-50/40 p-3">
            <summary className="cursor-pointer text-xs font-bold uppercase tracking-wider text-forest-800">
              {lang === "vi" ? "Phân loại tầng tán (KTS)" : "Canopy stratum"}
            </summary>
            <div className="mt-2.5 flex flex-col gap-1">
              {LANDSCAPE_CATEGORIES.map((cat) => {
                const active = f.mainCat === cat;
                const count = catCounts.get(cat) ?? 0;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => set("mainCat", active ? "" : cat)}
                    className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                      active
                        ? "bg-forest-700 font-semibold text-white"
                        : "text-stone-700 hover:bg-white hover:text-forest-800"
                    }`}
                  >
                    <span className="truncate">{cat}</span>
                    <span className={`ml-2 font-mono text-[11px] ${active ? "text-emerald-200" : "text-stone-400"}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </details>
        ) : null}

        {/* Landscape Quick Facets: Flower Color, Height, Market */}
        {f.kingdom !== "fauna" ? (
          <div className="space-y-3 rounded-xl border border-stone-200 bg-stone-50/70 p-3 text-xs">
            <label className="block">
              <span className="mb-1 block font-bold uppercase tracking-wider text-stone-500">
                {lang === "vi" ? "Màu hoa" : "Flower color"}
              </span>
              <select
                value={f.flowerColor ?? ""}
                onChange={(e) => set("flowerColor", e.target.value)}
                className="w-full rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-xs"
              >
                <option value="">{lang === "vi" ? "Mọi màu hoa" : "Any flower color"}</option>
                {FLOWER_COLORS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block font-bold uppercase tracking-wider text-stone-500">
                {lang === "vi" ? "Chiều cao thiết kế" : "Mature height"}
              </span>
              <select
                value={f.heightRange ?? ""}
                onChange={(e) => set("heightRange", e.target.value)}
                className="w-full rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-xs"
              >
                <option value="">{lang === "vi" ? "Mọi chiều cao" : "Any height"}</option>
                {HEIGHT_RANGES.map((r) => (
                  <option key={r.value} value={r.value}>
                    {lang === "vi" ? r.vi : r.en}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block font-bold uppercase tracking-wider text-stone-500">
                {lang === "vi" ? "Quốc gia / Thị trường" : "Market / Country"}
              </span>
              <select
                value={f.country ?? ""}
                onChange={(e) => set("country", e.target.value)}
                className="w-full rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-xs"
              >
                <option value="">{lang === "vi" ? "Tất cả thị trường" : "All markets"}</option>
                {COUNTRIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {lang === "vi" ? c.vi : c.en}
                  </option>
                ))}
              </select>
            </label>
          </div>
        ) : null}

        {f.kingdom !== "fauna" ? (
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-stone-500">
              {lang === "vi" ? "Đặc tính thực vật" : "Plant traits"}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {FLORA_TAGS.map((id) => {
                const on = f.tags.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleTag(id)}
                    aria-pressed={on}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 transition ${
                      on
                        ? "bg-forest-600 text-white ring-forest-600"
                        : "bg-white text-stone-700 ring-stone-300 hover:ring-forest-400"
                    }`}
                  >
                    <TraitIcon id={id} className={`h-4 w-4 shrink-0 ${on ? "!text-white" : ""}`} />
                    {t(TAGS[id], lang)}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        <details open={hasTraitFilters} className="rounded-xl border border-stone-200 bg-stone-50/70 p-3">
          <summary className="cursor-pointer text-xs font-bold uppercase tracking-wider text-forest-800">
            {lang === "vi" ? "Bộ lọc sinh học & nâng cao" : "Advanced botanical filters"}
          </summary>
          <div className="mt-3 flex flex-col gap-2.5 text-xs">
            <label className="block">
              <span className="mb-1 block font-semibold text-stone-600">{d.list.region}</span>
              <select
                value={f.region}
                onChange={(e) => set("region", e.target.value as Filters["region"])}
                className="w-full rounded-lg border border-stone-300 bg-white px-2 py-1.5"
              >
                <option value="">{d.list.anyRegion}</option>
                {(Object.keys(REGIONS) as RegionId[]).map((r) => (
                  <option key={r} value={r}>
                    {t(REGIONS[r], lang)}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block font-semibold text-stone-600">{d.list.group}</span>
              <select
                value={f.group}
                onChange={(e) => set("group", e.target.value)}
                className="w-full rounded-lg border border-stone-300 bg-white px-2 py-1.5"
              >
                <option value="">{d.list.anyGroup}</option>
                {groups.map((g) => (
                  <option key={g.en} value={g.en}>
                    {t(g, lang)}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block font-semibold text-stone-600">{d.detail.family}</span>
              <select
                value={f.family}
                onChange={(e) => set("family", e.target.value)}
                className="w-full rounded-lg border border-stone-300 bg-white px-2 py-1.5"
              >
                <option value="">{d.list.anyFamily}</option>
                {families.map((x) => (
                  <option key={x} value={x}>
                    {x}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block font-semibold text-stone-600">{d.list.iucn}</span>
              <select
                value={f.iucn}
                onChange={(e) => set("iucn", e.target.value as Filters["iucn"])}
                className="w-full rounded-lg border border-stone-300 bg-white px-2 py-1.5"
              >
                <option value="">{d.list.anyIucn}</option>
                {(Object.keys(IUCN) as IucnStatus[]).map((s) => (
                  <option key={s} value={s}>
                    {s} · {t(IUCN[s], lang)}
                  </option>
                ))}
              </select>
            </label>

            {f.kingdom !== "fauna"
              ? (
                  [
                    ["sun", TRAIT_GROUP_LABELS.sunlight, SUNLIGHT, f.sun ?? ""],
                    ["water", TRAIT_GROUP_LABELS.water, WATER, f.water ?? ""],
                    ["rate", TRAIT_GROUP_LABELS.growthRate, GROWTH_RATE, f.rate ?? ""],
                    ["topo", TRAIT_GROUP_LABELS.topography, TOPOGRAPHY, f.topo ?? ""],
                    ["form", TRAIT_GROUP_LABELS.plantForm, PLANT_FORM, f.form ?? ""],
                    ["hab", TRAIT_GROUP_LABELS.growthHabitat, GROWTH_HABITAT, f.hab ?? ""],
                    ["char", TRAIT_GROUP_LABELS.characteristics, CHARACTERISTICS, f.char ?? ""],
                  ] as const
                ).map(([key, label, dict, val]) => (
                  <label key={key} className="block">
                    <span className="mb-1 block font-semibold text-stone-600">{t(label, lang)}</span>
                    <select
                      value={val}
                      onChange={(e) => set(key, e.target.value as never)}
                      className="w-full rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-xs"
                    >
                      <option value="">{lang === "vi" ? "Tất cả" : "Any"}</option>
                      {Object.entries(dict).map(([id, l]) => (
                        <option key={id} value={id}>
                          {t(l, lang)}
                        </option>
                      ))}
                    </select>
                  </label>
                ))
              : null}
          </div>
        </details>

        {hasFilters ? (
          <button
            type="button"
            onClick={() => {
              setPage(1);
              setF({
                q: "",
                kingdom: "",
                tags: [],
                region: "",
                iucn: "",
                family: "",
                group: "",
                mainCat: "",
                flowerColor: "",
                heightRange: "",
                country: "",
                topo: "",
                form: "",
                sun: "",
                water: "",
                rate: "",
                hab: "",
                char: "",
                sort: f.sort,
              });
            }}
            className="text-sm font-semibold text-red-700 hover:underline"
          >
            ✕ {d.list.clear}
          </button>
        ) : null}
      </aside>

      {/* Results */}
      <section className="min-w-0">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 ring-1 ring-stone-200">
          <div className="flex items-center gap-3 text-sm text-stone-600">
            <span>
              <b className="text-forest-800">{results.length}</b> {d.list.results}
            </span>
            {paletteSlugs.size > 0 ? (
              <Link
                href={`/${lang}/palette`}
                className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200 hover:bg-emerald-100"
              >
                🎨 Palette ({paletteSlugs.size})
              </Link>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* View Mode Toggle: Grid / List / CAD 2D */}
            <div className="inline-flex overflow-hidden rounded-lg border border-stone-300 text-xs font-semibold">
              {(
                [
                  ["grid", lang === "vi" ? "⊞ Lưới" : "⊞ Grid"],
                  ["list", lang === "vi" ? "☰ Danh sách" : "☰ List"],
                  ["cad", "📐 CAD 2D"],
                ] as const
              ).map(([m, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setViewMode(m)}
                  className={`px-2.5 py-1.5 transition ${
                    viewMode === m ? "bg-forest-700 text-white" : "bg-white text-stone-700 hover:bg-stone-50"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-1.5 text-xs sm:text-sm">
              <span className="text-stone-500">{d.list.sort}:</span>
              <select
                value={f.sort}
                onChange={(e) => set("sort", e.target.value as Filters["sort"])}
                className="rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-xs sm:text-sm"
              >
                <option value="name">{d.list.sortVi}</option>
                <option value="sci">{d.list.sortSci}</option>
                <option value="new">{d.list.sortNew}</option>
              </select>
            </label>
          </div>
        </div>

        {pageItems.length ? (
          <>
            {viewMode === "grid" ? (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
                {pageItems.map((s) => {
                  const saved = paletteSlugs.has(s.slug);
                  return (
                    <div key={s.slug} className="relative">
                      <SpeciesCard s={s} lang={lang} />
                      {s.landscape?.code ? (
                        <span className="pointer-events-none absolute top-2 left-2 rounded bg-black/70 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                          {s.landscape.code}
                        </span>
                      ) : null}
                      {s.kingdom === "flora" ? (
                        <button
                          type="button"
                          onClick={() => onTogglePalette(s.slug)}
                          title={lang === "vi" ? "Thêm vào Bảng phối cây" : "Toggle in Palette"}
                          className={`absolute top-2 right-2 rounded-lg px-2 py-1 text-[11px] font-bold shadow transition ${
                            saved
                              ? "bg-emerald-600 text-white"
                              : "bg-white/90 text-forest-800 hover:bg-forest-700 hover:text-white"
                          }`}
                        >
                          {saved ? "✓" : "+"}
                        </button>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            ) : viewMode === "list" ? (
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {pageItems.map((s) => {
                  const saved = paletteSlugs.has(s.slug);
                  const hMax = s.landscape?.heightMaxMm;
                  const hLabel = hMax ? (hMax >= 1000 ? `${+(hMax / 1000).toFixed(1)}m` : `${hMax}mm`) : "";
                  return (
                    <div
                      key={s.slug}
                      className="flex items-center gap-3 rounded-xl border border-stone-200 bg-white p-2.5 shadow-sm transition hover:border-forest-300"
                    >
                      <Link href={`/${lang}/species/${s.slug}`} className="h-16 w-20 shrink-0 overflow-hidden rounded-lg">
                        <SpeciesArt s={s} className="h-full w-full" />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          {s.landscape?.code ? (
                            <span className="rounded bg-forest-50 px-1.5 py-0.5 font-mono text-[10px] font-bold text-forest-800">
                              {s.landscape.code}
                            </span>
                          ) : null}
                          <Link
                            href={`/${lang}/species/${s.slug}`}
                            className="truncate text-sm font-bold text-forest-900 hover:underline"
                          >
                            {t(s.name, lang)}
                          </Link>
                        </div>
                        <p className="sci truncate text-xs text-stone-600">{s.scientificName}</p>
                        <p className="mt-0.5 truncate text-[11px] text-stone-500">
                          {s.landscape?.mainCategory || t(s.group, lang)}
                          {hLabel ? ` · H: ${hLabel}` : ""}
                        </p>
                      </div>
                      {s.kingdom === "flora" ? (
                        <button
                          type="button"
                          onClick={() => onTogglePalette(s.slug)}
                          className={`shrink-0 rounded-lg px-2 py-1.5 text-xs font-bold ${
                            saved
                              ? "bg-emerald-600 text-white"
                              : "border border-stone-300 text-stone-700 hover:border-forest-600 hover:text-forest-700"
                          }`}
                        >
                          {saved ? "✓" : "+"}
                        </button>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
                {pageItems.map((s) => {
                  const meta = getCadMeta(s);
                  return (
                    <Link
                      key={s.slug}
                      href={`/${lang}/species/${s.slug}#cad`}
                      className="group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:border-forest-400"
                    >
                      <div
                        className="aspect-[12/11] w-full overflow-hidden bg-[#0f1713]"
                        dangerouslySetInnerHTML={{ __html: renderPlanSvg(s, { dark: true }) }}
                      />
                      <div className="p-3">
                        <p className="truncate text-sm font-bold text-forest-900 group-hover:text-forest-700">
                          {t(s.name, lang)}
                        </p>
                        <p className="sci truncate text-xs text-stone-600">{s.scientificName}</p>
                        <p className="mt-1 font-mono text-[11px] text-emerald-700">
                          {meta.cadCode} · Ø {meta.canopyM}m
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}

            {/* Pagination (60/page matching thuviencanhquan.vn) */}
            {totalPages > 1 ? (
              <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium text-stone-700 disabled:opacity-40 hover:bg-stone-50"
                >
                  ← {lang === "vi" ? "Trước" : "Prev"}
                </button>
                <span className="px-3 text-sm text-stone-600">
                  {lang === "vi" ? "Trang" : "Page"} <b>{safePage}</b> / {totalPages}
                </span>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium text-stone-700 disabled:opacity-40 hover:bg-stone-50"
                >
                  {lang === "vi" ? "Sau" : "Next"} →
                </button>
              </div>
            ) : null}
          </>
        ) : (
          <p className="rounded-xl bg-white p-10 text-center text-stone-500 ring-1 ring-stone-200">🔍 {d.list.empty}</p>
        )}
      </section>
    </div>
  );
}
