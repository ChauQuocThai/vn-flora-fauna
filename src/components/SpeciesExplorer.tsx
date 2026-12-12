"use client";

import { useEffect, useMemo, useState } from "react";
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
import { SpeciesCard } from "./SpeciesCard";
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
  sort: "name" | "sci" | "new";
};

const COMMON_TAGS: TagId[] = ["native", "endemic", "threatened", "coastal", "wetland", "invasive"];
const FLORA_TAGS: TagId[] = [
  "medicinal",
  "edible",
  "ornamental",
  "fragrant",
  "timber",
  "mangrove",
  "street-tree",
  "wildlife",
  "full-sun",
  "partial-shade",
  "moderate-water",
  "water-loving",
  "drought-tolerant",
];

/** Lowercase + strip Vietnamese diacritics so "sao la" matches "Sao la" and "Sâm" matches "sam". */
const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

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
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => setF((p) => ({ ...p, [k]: v }));
  const setKingdom = (next: Kingdom | "") =>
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
        ...(isFauna ? { topo: "", form: "", sun: "", water: "", rate: "", hab: "", char: "" } : {}),
      };
    });

  // Keep the URL shareable without triggering a server round-trip.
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
    if (f.sort !== "name") p.set("sort", f.sort);
    const qs = p.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [f]);

  const results = useMemo(() => {
    const q = norm(f.q.trim());
    const list = all.filter((s) => {
      if (f.kingdom && s.kingdom !== f.kingdom) return false;
      if (f.region && !s.regions.includes(f.region)) return false;
      if (f.iucn && s.iucn !== f.iucn) return false;
      if (f.family && s.family !== f.family) return false;
      if (f.group && s.group.en !== f.group) return false;
      if (f.topo && !s.traits?.topography?.includes(f.topo)) return false;
      if (f.form && !s.traits?.plantForm?.includes(f.form)) return false;
      if (f.sun && s.traits?.sunlight !== f.sun) return false;
      if (f.water && s.traits?.water !== f.water) return false;
      if (f.rate && s.traits?.growthRate !== f.rate) return false;
      if (f.hab && !s.traits?.growthHabitat?.includes(f.hab)) return false;
      if (f.char && !s.traits?.characteristics?.includes(f.char)) return false;
      if (f.tags.some((tg) => !s.tags.includes(tg))) return false;
      if (q) {
        const hay = norm([s.name.vi, s.name.en, s.scientificName, s.family, ...(s.otherNames ?? [])].join(" "));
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

  const toggleTag = (id: TagId) =>
    set("tags", f.tags.includes(id) ? f.tags.filter((x) => x !== id) : [...f.tags, id]);

  const hasFilters =
    f.q || f.kingdom || f.tags.length || f.region || f.iucn || f.family || f.group ||
    f.topo || f.form || f.sun || f.water || f.rate || f.hab || f.char;
  const hasTraitFilters = Boolean(f.topo || f.form || f.sun || f.water || f.rate || f.hab || f.char);

  const scope = all.filter((s) => !f.kingdom || s.kingdom === f.kingdom);
  const families = [...new Set(scope.map((s) => s.family))].sort();
  const groups = [...new Map(scope.map((s) => [s.group.en, s.group])).values()].sort((a, b) =>
    t(a, lang).localeCompare(t(b, lang), lang),
  );

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[280px_1fr]">
      {/* Sidebar filters */}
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
                onClick={() => setKingdom(active ? "" : k)}
                className={`py-2 transition ${active ? "bg-forest-600 text-white" : "text-forest-800 hover:bg-forest-50"}`}
              >
                {d.kingdom[k]}
              </button>
            );
          })}
        </div>

        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-stone-500">{d.list.tags}</p>
          <div className="flex flex-wrap gap-1.5">
            {COMMON_TAGS.map((id) => {
              const on = f.tags.includes(id);
              return (
                <button
                  key={id}
                  onClick={() => toggleTag(id)}
                  aria-pressed={on}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 transition ${
                    on ? "bg-forest-600 text-white ring-forest-600" : "bg-white text-stone-700 ring-stone-300 hover:ring-forest-400"
                  }`}
                >
                  <TraitIcon id={id} className={`h-4 w-4 shrink-0 ${on ? "!text-white" : ""}`} />
                  {t(TAGS[id], lang)}
                </button>
              );
            })}
          </div>
        </div>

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
                    onClick={() => toggleTag(id)}
                    aria-pressed={on}
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 transition ${
                      on ? "bg-forest-600 text-white ring-forest-600" : "bg-white text-stone-700 ring-stone-300 hover:ring-forest-400"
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

        <label className="block text-sm">
          <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-500">{d.list.region}</span>
          <select
            value={f.region}
            onChange={(e) => set("region", e.target.value as Filters["region"])}
            className="w-full rounded-lg border border-stone-300 px-2 py-2"
          >
            <option value="">{d.list.anyRegion}</option>
            {(Object.keys(REGIONS) as RegionId[]).map((r) => (
              <option key={r} value={r}>
                {t(REGIONS[r], lang)}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm">
          <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-500">{d.list.iucn}</span>
          <select
            value={f.iucn}
            onChange={(e) => set("iucn", e.target.value as Filters["iucn"])}
            className="w-full rounded-lg border border-stone-300 px-2 py-2"
          >
            <option value="">{d.list.anyIucn}</option>
            {(Object.keys(IUCN) as IucnStatus[]).map((s) => (
              <option key={s} value={s}>
                {s} · {t(IUCN[s], lang)}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm">
          <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-500">{d.list.group}</span>
          <select value={f.group} onChange={(e) => set("group", e.target.value)} className="w-full rounded-lg border border-stone-300 px-2 py-2">
            <option value="">{d.list.anyGroup}</option>
            {groups.map((g) => (
              <option key={g.en} value={g.en}>{t(g, lang)}</option>
            ))}
          </select>
        </label>

        <label className="block text-sm">
          <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-stone-500">{d.detail.family}</span>
          <select value={f.family} onChange={(e) => set("family", e.target.value)} className="w-full rounded-lg border border-stone-300 px-2 py-2">
            <option value="">{d.list.anyFamily}</option>
            {families.map((x) => (
              <option key={x} value={x}>{x}</option>
            ))}
          </select>
        </label>

        {f.kingdom !== "fauna" ? (
          <details open={hasTraitFilters} className="rounded-xl border border-stone-200 bg-stone-50/70 p-3">
          <summary className="cursor-pointer text-xs font-bold uppercase tracking-wider text-forest-800">
            {lang === "vi" ? "Phân loại trồng trọt & cảnh quan" : "Plant & landscape traits"}
          </summary>
          <div className="mt-3 flex flex-col gap-2.5 text-xs">
            {(
              [
                ["topo", TRAIT_GROUP_LABELS.topography, TOPOGRAPHY, f.topo ?? ""],
                ["form", TRAIT_GROUP_LABELS.plantForm, PLANT_FORM, f.form ?? ""],
                ["sun", TRAIT_GROUP_LABELS.sunlight, SUNLIGHT, f.sun ?? ""],
                ["water", TRAIT_GROUP_LABELS.water, WATER, f.water ?? ""],
                ["rate", TRAIT_GROUP_LABELS.growthRate, GROWTH_RATE, f.rate ?? ""],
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
            ))}
          </div>
          </details>
        ) : null}

        {hasFilters ? (
          <button
            onClick={() =>
              setF({
                q: "",
                kingdom: "",
                tags: [],
                region: "",
                iucn: "",
                family: "",
                group: "",
                topo: "",
                form: "",
                sun: "",
                water: "",
                rate: "",
                hab: "",
                char: "",
                sort: f.sort,
              })
            }
            className="text-sm font-semibold text-red-700 hover:underline"
          >
            ✕ {d.list.clear}
          </button>
        ) : null}
      </aside>

      {/* Results */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-stone-600">
            <b className="text-forest-800">{results.length}</b> {d.list.results}
          </p>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-stone-600">{d.list.sort}:</span>
            <select
              value={f.sort}
              onChange={(e) => set("sort", e.target.value as Filters["sort"])}
              className="rounded-lg border border-stone-300 px-2 py-1.5"
            >
              <option value="name">{d.list.sortVi}</option>
              <option value="sci">{d.list.sortSci}</option>
              <option value="new">{d.list.sortNew}</option>
            </select>
          </label>
        </div>
        {results.length ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
            {results.map((s) => (
              <SpeciesCard key={s.slug} s={s} lang={lang} />
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-white p-10 text-center text-stone-500 ring-1 ring-stone-200">🔍 {d.list.empty}</p>
        )}
      </section>
    </div>
  );
}
