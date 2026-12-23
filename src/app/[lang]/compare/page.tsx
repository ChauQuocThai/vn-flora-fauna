import Link from "next/link";
import { Suspense } from "react";
import type { Locale } from "@/lib/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLiveSpecies } from "@/lib/species-store";
import { getDict, hasLocale, IUCN, REGIONS, t, TAGS } from "@/lib/i18n";
import { SpeciesArt } from "@/components/SpeciesCard";

export async function generateMetadata({ params }: PageProps<"/[lang]/compare">): Promise<Metadata> {
  const { lang } = await params;
  return { title: hasLocale(lang) ? getDict(lang).compare.title : undefined };
}

export default async function ComparePage({ params, searchParams }: PageProps<"/[lang]/compare">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl px-4 py-8 text-stone-500">…</div>}>
      <CompareView lang={lang} searchParams={searchParams} />
    </Suspense>
  );
}

async function CompareView({
  lang,
  searchParams,
}: {
  lang: Locale;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const d = getDict(lang);
  const sp = await searchParams;
  const species = await getLiveSpecies();
  const pick = (k: string) => {
    const v = sp[k];
    const slug = Array.isArray(v) ? v[0] : (v ?? "");
    return species.find((x) => x.slug === slug);
  };
  const a = pick("a");
  const b = pick("b");
  const both = a && b ? [a, b] : null;
  const sorted = [...species].sort((x, y) => t(x.name, lang).localeCompare(t(y.name, lang), lang));

  const fmtMm = (minMm?: number, maxMm?: number) => {
    if (!minMm && !maxMm) return "—";
    const f = (mm: number) => (mm >= 1000 ? `${+(mm / 1000).toFixed(1)} m` : `${Math.round(mm)} mm`);
    if (minMm && maxMm && minMm !== maxMm) return `${f(minMm)} – ${f(maxMm)}`;
    return f(maxMm || minMm || 0);
  };

  const rows = both
    ? [
        { label: lang === "vi" ? "Mã cây / Tầng tán" : "Code / Stratum", cell: (s: typeof a) => [s!.landscape?.code, s!.landscape?.mainCategory || t(s!.group, lang)].filter(Boolean).join(" · ") },
        { label: lang === "vi" ? "Chiều cao thiết kế" : "Mature height", cell: (s: typeof a) => fmtMm(s!.landscape?.heightMinMm, s!.landscape?.heightMaxMm) },
        { label: lang === "vi" ? "Đường kính tán" : "Canopy spread", cell: (s: typeof a) => fmtMm(s!.landscape?.spreadMinMm, s!.landscape?.spreadMaxMm) },
        { label: lang === "vi" ? "Ánh sáng / Màu hoa" : "Light / Flower", cell: (s: typeof a) => [s!.landscape?.lightCondition, s!.landscape?.flowerColor].filter(Boolean).join(" · ") || "—" },
        { label: d.detail.family, cell: (s: typeof a) => s!.family },
        { label: d.detail.group, cell: (s: typeof a) => t(s!.group, lang) },
        {
          label: d.detail.iucn,
          cell: (s: typeof a) => (s!.iucn ? `${s!.iucn} · ${t(IUCN[s!.iucn], lang)}` : d.detail.notAssessed),
        },
        { label: d.detail.regions, cell: (s: typeof a) => s!.regions.map((r) => t(REGIONS[r], lang)).join(", ") },
        { label: d.detail.tags, cell: (s: typeof a) => s!.tags.map((x) => t(TAGS[x], lang)).join(", ") },
        { label: d.detail.identification, cell: (s: typeof a) => t(s!.identification, lang) },
        { label: d.detail.habitat, cell: (s: typeof a) => t(s!.habitat, lang) },
      ]
    : [];

  const select = (name: "a" | "b", cur?: string) => (
    <select
      name={name}
      defaultValue={cur ?? ""}
      className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
    >
      <option value="">{d.compare.choose}</option>
      {sorted.map((s) => (
        <option key={s.slug} value={s.slug}>
          {t(s.name, lang)} ({s.scientificName})
        </option>
      ))}
    </select>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold text-forest-900">{d.compare.title}</h1>
      <p className="mt-2 text-stone-600">{d.compare.intro}</p>

      <form className="mt-6 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
        {select("a", a?.slug)}
        {select("b", b?.slug)}
        <button className="rounded-lg bg-forest-600 px-6 py-2 font-semibold text-white hover:bg-forest-700">
          {d.compare.go}
        </button>
      </form>

      {both ? (
        <div className="mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-stone-200">
          <table className="w-full min-w-[640px] table-fixed text-sm">
            <thead>
              <tr className="align-top">
                <th className="w-32 p-3" />
                {both.map((s) => (
                  <th key={s.slug} className="p-3 text-left font-normal">
                    <SpeciesArt s={s} className="aspect-[16/9] rounded-xl" />
                    <Link href={`/${lang}/species/${s.slug}`} className="mt-2 block text-lg font-bold text-forest-800 hover:underline">
                      {t(s.name, lang)}
                    </Link>
                    <span className="sci text-stone-600">{s.scientificName}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-t border-stone-200 align-top">
                  <th scope="row" className="p-3 text-left text-xs font-bold uppercase tracking-wider text-stone-500">
                    {r.label}
                  </th>
                  {both.map((s) => (
                    <td key={s.slug} className="p-3 leading-relaxed text-stone-700">
                      {r.cell(s)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
