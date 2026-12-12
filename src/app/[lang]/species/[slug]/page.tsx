import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { species } from "@/data/species";
import { getLiveSpecies, getLiveSpeciesBySlug } from "@/lib/species-store";
import { getDict, hasLocale, IUCN, locales, REGIONS, t, TAGS } from "@/lib/i18n";
import { SpeciesArt, SpeciesCard } from "@/components/SpeciesCard";
import { TraitIcon } from "@/components/TraitIcon";
import {
  CHARACTERISTICS,
  GROWTH_HABITAT,
  GROWTH_RATE,
  PLANT_FORM,
  SUNLIGHT,
  TOPOGRAPHY,
  TRAIT_GROUP_LABELS,
  WATER,
  formatTraitList,
} from "@/lib/traits";
import { getPhoto } from "@/data/photos";

export function generateStaticParams() {
  return locales.flatMap((lang) => species.map((s) => ({ lang, slug: s.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/species/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const s = await getLiveSpeciesBySlug(slug);
  if (!s || !hasLocale(lang)) return {};
  return { title: `${t(s.name, lang)} (${s.scientificName})`, description: t(s.summary, lang) };
}

export default async function SpeciesDetail({ params }: PageProps<"/[lang]/species/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const all = await getLiveSpecies();
  const s = all.find((x) => x.slug === slug);
  if (!s) notFound();
  const d = getDict(lang);
  const photo = s.photo ?? getPhoto(s.slug);
  const sections = [
    { id: "summary", title: d.detail.summary, body: s.summary },
    { id: "identification", title: d.detail.identification, body: s.identification },
    { id: "habitat", title: d.detail.habitat, body: s.habitat },
    s.uses && { id: "uses", title: d.detail.uses, body: s.uses },
    s.conservation && { id: "conservation", title: d.detail.conservation, body: s.conservation },
  ].filter(Boolean) as { id: string; title: string; body: typeof s.summary }[];

  const related = all
    .filter((x) => x.slug !== s.slug && (x.family === s.family || x.group.en === s.group.en))
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Link href={`/${lang}/species`} className="text-sm font-medium text-forest-600 hover:underline">
        {d.detail.back}
      </Link>

      {/* Header */}
      <div className="mt-4 grid gap-6 md:grid-cols-[1.1fr_1fr]">
        <figure>
          <SpeciesArt s={s} className="aspect-[4/3] rounded-2xl shadow-sm" />
          <figcaption className="mt-2 text-xs text-stone-500">
            {photo ? (
              <>
                {d.detail.photoBy}: {photo.author} ·{" "}
                <a href={photo.page} target="_blank" rel="noreferrer" className="underline">
                  {photo.license} / Wikimedia Commons
                </a>
              </>
            ) : (
              d.detail.photoNote
            )}
          </figcaption>
        </figure>
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-forest-600">
              {s.kingdom === "flora" ? d.kingdom.flora : d.kingdom.fauna} · {t(s.group, lang)}
            </p>
            <h1 className="mt-1 text-3xl font-bold text-forest-900 sm:text-4xl">{t(s.name, lang)}</h1>
            <p className="mt-1 text-lg text-stone-700">
              <span className="sci">{s.scientificName}</span> <span className="text-stone-500">{s.authority}</span>
            </p>
          </div>

          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-xl bg-white p-4 text-sm ring-1 ring-stone-200">
            <dt className="text-stone-500">{d.detail.family}</dt>
            <dd className="font-medium">{s.family}</dd>
            {s.otherNames?.length ? (
              <>
                <dt className="text-stone-500">{d.detail.otherNames}</dt>
                <dd>{s.otherNames.join(", ")}</dd>
              </>
            ) : null}
            <dt className="text-stone-500">{d.detail.iucn}</dt>
            <dd>
              {s.iucn ? (
                <span className={`rounded px-2 py-0.5 text-xs font-bold ${IUCN[s.iucn].color}`}>
                  {s.iucn} · {t(IUCN[s.iucn], lang)}
                </span>
              ) : (
                <span className="text-stone-400">{d.detail.notAssessed}</span>
              )}
            </dd>
            <dt className="text-stone-500">{d.detail.regions}</dt>
            <dd className="flex flex-wrap gap-1">
              {s.regions.map((r) => (
                <Link
                  key={r}
                  href={`/${lang}/species?region=${r}`}
                  className="rounded-full bg-forest-50 px-2 py-0.5 text-xs text-forest-800 hover:bg-forest-100"
                >
                  {t(REGIONS[r], lang)}
                </Link>
              ))}
            </dd>
          </dl>

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-500">{d.detail.tags}</p>
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
              {s.tags.map((tg) => (
                <Link
                  key={tg}
                  href={`/${lang}/species?tag=${tg}`}
                  className="group flex flex-col items-center gap-1.5 rounded-xl p-2 text-center transition hover:bg-forest-50"
                >
                  <TraitIcon id={tg} className="h-11 w-11 transition group-hover:scale-105" />
                  <span className="text-[11px] font-medium leading-tight text-stone-700 group-hover:text-forest-800">
                    {t(TAGS[tg], lang)}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="mt-10 grid gap-8 md:grid-cols-[200px_1fr]">
        <nav className="hidden md:block">
          <ul className="sticky top-20 flex flex-col gap-1 border-l-2 border-forest-100 text-sm">
            {sections.map((x) => (
              <li key={x.id}>
                <a href={`#${x.id}`} className="-ml-0.5 block border-l-2 border-transparent py-1 pl-3 text-stone-600 hover:border-forest-500 hover:text-forest-700">
                  {x.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-4">
          {sections.map((x) => (
            <section key={x.id} id={x.id} className="scroll-mt-20 rounded-2xl bg-white p-6 ring-1 ring-stone-200">
              <h2 className="text-lg font-bold text-forest-800">{x.title}</h2>
              <p className="mt-2 leading-relaxed text-stone-700">{t(x.body, lang)}</p>
            </section>
          ))}
          {s.traits ? (
            <section className="scroll-mt-20 rounded-2xl bg-white p-6 ring-1 ring-stone-200">
              <h2 className="text-lg font-bold text-forest-800">
                {lang === "vi" ? "Phân loại sinh trưởng & cảnh quan" : "Plant & landscape traits"}
              </h2>
              <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                {s.traits.topography?.length ? (
                  <div>
                    <dt className="text-xs font-bold uppercase text-stone-500">{t(TRAIT_GROUP_LABELS.topography, lang)}</dt>
                    <dd className="mt-0.5 text-stone-800">{formatTraitList(s.traits.topography, TOPOGRAPHY, lang)}</dd>
                  </div>
                ) : null}
                {s.traits.plantForm?.length ? (
                  <div>
                    <dt className="text-xs font-bold uppercase text-stone-500">{t(TRAIT_GROUP_LABELS.plantForm, lang)}</dt>
                    <dd className="mt-0.5 text-stone-800">{formatTraitList(s.traits.plantForm, PLANT_FORM, lang)}</dd>
                  </div>
                ) : null}
                {s.traits.sunlight ? (
                  <div>
                    <dt className="text-xs font-bold uppercase text-stone-500">{t(TRAIT_GROUP_LABELS.sunlight, lang)}</dt>
                    <dd className="mt-0.5 text-stone-800">{t(SUNLIGHT[s.traits.sunlight], lang)}</dd>
                  </div>
                ) : null}
                {s.traits.water ? (
                  <div>
                    <dt className="text-xs font-bold uppercase text-stone-500">{t(TRAIT_GROUP_LABELS.water, lang)}</dt>
                    <dd className="mt-0.5 text-stone-800">{t(WATER[s.traits.water], lang)}</dd>
                  </div>
                ) : null}
                {s.traits.growthRate ? (
                  <div>
                    <dt className="text-xs font-bold uppercase text-stone-500">{t(TRAIT_GROUP_LABELS.growthRate, lang)}</dt>
                    <dd className="mt-0.5 text-stone-800">{t(GROWTH_RATE[s.traits.growthRate], lang)}</dd>
                  </div>
                ) : null}
                {s.traits.growthHabitat?.length ? (
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-bold uppercase text-stone-500">{t(TRAIT_GROUP_LABELS.growthHabitat, lang)}</dt>
                    <dd className="mt-0.5 text-stone-800">{formatTraitList(s.traits.growthHabitat, GROWTH_HABITAT, lang)}</dd>
                  </div>
                ) : null}
                {s.traits.characteristics?.length ? (
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-bold uppercase text-stone-500">{t(TRAIT_GROUP_LABELS.characteristics, lang)}</dt>
                    <dd className="mt-0.5 text-stone-800">{formatTraitList(s.traits.characteristics, CHARACTERISTICS, lang)}</dd>
                  </div>
                ) : null}
              </dl>
            </section>
          ) : null}
          <p className="rounded-xl bg-amber-50 p-4 text-xs text-amber-900 ring-1 ring-amber-200">⚠️ {d.detail.disclaimer}</p>
          <p className="text-xs text-stone-500">
            {d.detail.updated}: {new Date(s.addedAt).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-GB")}
          </p>
        </div>
      </div>

      {related.length ? (
        <section className="mt-12">
          <h2 className="text-xl font-bold text-forest-900">{d.detail.related}</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {related.map((r) => (
              <SpeciesCard key={r.slug} s={r} lang={lang} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
