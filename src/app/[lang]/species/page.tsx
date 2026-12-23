import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Locale } from "@/lib/types";
import type { Metadata } from "next";
import { getLiveSpecies } from "@/lib/species-store";
import { getDict, hasLocale } from "@/lib/i18n";
import { SpeciesExplorer, type Filters } from "@/components/SpeciesExplorer";

export async function generateMetadata({ params }: PageProps<"/[lang]/species">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDict(lang).list.title } : {};
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function SpeciesPage({ params, searchParams }: PageProps<"/[lang]/species">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDict(lang);
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-3xl font-bold text-forest-900">{d.list.title}</h1>
      <Suspense fallback={<p className="mt-6 text-stone-500">…</p>}>
        <Results lang={lang} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Results({
  lang,
  searchParams,
}: {
  lang: Locale;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const tagParam = sp.tag;
  const initial: Filters = {
    q: one(sp.q),
    kingdom: (["flora", "fauna"].includes(one(sp.kingdom)) ? one(sp.kingdom) : "") as Filters["kingdom"],
    tags: (Array.isArray(tagParam) ? tagParam : tagParam ? tagParam.split(",") : []) as Filters["tags"],
    region: one(sp.region) as Filters["region"],
    iucn: one(sp.iucn) as Filters["iucn"],
    family: one(sp.family),
    group: one(sp.group),
    topo: one(sp.topo) as Filters["topo"],
    form: one(sp.form) as Filters["form"],
    sun: one(sp.sun) as Filters["sun"],
    water: one(sp.water) as Filters["water"],
    rate: one(sp.rate) as Filters["rate"],
    hab: one(sp.hab) as Filters["hab"],
    char: one(sp.char) as Filters["char"],
    mainCat: one(sp.mainCat),
    flowerColor: one(sp.flowerColor),
    heightRange: one(sp.heightRange),
    country: one(sp.country),
    sort: (["name", "sci", "new"].includes(one(sp.sort)) ? one(sp.sort) : "name") as Filters["sort"],
  };
  const species = await getLiveSpecies();
  return <SpeciesExplorer lang={lang} d={getDict(lang)} all={species} initial={initial} />;
}
