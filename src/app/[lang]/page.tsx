import Link from "next/link";
import { notFound } from "next/navigation";
import { getLiveSpecies } from "@/lib/species-store";
import { getDict, hasLocale, REGIONS, t, TAGS } from "@/lib/i18n";
import type { L, RegionId, TagId } from "@/lib/types";
import { SpeciesArt, SpeciesCard } from "@/components/SpeciesCard";
import { TraitIcon } from "@/components/TraitIcon";

const PLANT_OF_MONTH = "alstonia-scholaris";
const ANIMAL_OF_MONTH = "pseudoryx-nghetinhensis";

const DID_YOU_KNOW: { title: L; text: L; slug: string }[] = [
  {
    title: { vi: "Sưa hay Trắc?", en: "Sua or Trac?" },
    text: {
      vi: "Sưa (Dalbergia tonkinensis) và Trắc (Dalbergia cochinchinensis) cùng chi nhưng phân bố khác nhau: Sưa ở miền Bắc, Trắc ở miền Nam và Tây Nguyên.",
      en: "Sua (Dalbergia tonkinensis) and Trac (D. cochinchinensis) share a genus but differ in range: Sua grows in the north, Trac in the south and Central Highlands.",
    },
    slug: "dalbergia-tonkinensis",
  },
  {
    title: { vi: "Rễ đước biết \"thở\"", en: "Mangrove roots that \"breathe\"" },
    text: {
      vi: "Rễ chống của cây đước vừa giữ cây đứng vững trên bùn lỏng, vừa có các lỗ nhỏ giúp trao đổi khí khi triều xuống.",
      en: "Mangrove stilt roots anchor the tree in soft mud and carry tiny pores that exchange air at low tide.",
    },
    slug: "rhizophora-apiculata",
  },
  {
    title: { vi: "Đẹp nhưng xâm hại", en: "Pretty but invasive" },
    text: {
      vi: "Lục bình có hoa tím rất đẹp nhưng có thể phủ kín mặt kênh chỉ trong vài tuần, làm cạn oxy trong nước.",
      en: "Water hyacinth has lovely violet flowers, but it can blanket a canal within weeks and starve the water of oxygen.",
    },
    slug: "pontederia-crassipes",
  },
];

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDict(lang);

  const species = await getLiveSpecies();
  const latest = [...species].sort((a, b) => b.addedAt.localeCompare(a.addedAt)).slice(0, 10);
  const stats = [
    { label: d.stats.flora, value: species.filter((s) => s.kingdom === "flora").length, href: `/${lang}/species?kingdom=flora` },
    { label: d.stats.fauna, value: species.filter((s) => s.kingdom === "fauna").length, href: `/${lang}/species?kingdom=fauna` },
    { label: d.stats.endemic, value: species.filter((s) => s.tags.includes("endemic")).length, href: `/${lang}/species?tag=endemic` },
    { label: d.stats.threatened, value: species.filter((s) => s.tags.includes("threatened")).length, href: `/${lang}/species?tag=threatened` },
  ];
  const plant = species.find((s) => s.slug === PLANT_OF_MONTH) ?? species[0];
  const animal = species.find((s) => s.slug === ANIMAL_OF_MONTH) ?? species[0];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-forest-800 via-forest-700 to-emerald-600 text-white">
        <div className="pointer-events-none absolute -right-10 -top-10 text-[16rem] opacity-10 select-none">🌿</div>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24">
          <h1 className="max-w-2xl text-3xl font-bold leading-tight sm:text-5xl">{d.hero.title}</h1>
          <p className="mt-4 max-w-2xl text-forest-100 sm:text-lg">{d.hero.subtitle}</p>
          <form action={`/${lang}/species`} className="mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-xl sm:flex-row">
            <select
              name="kingdom"
              defaultValue=""
              className="rounded-xl bg-forest-50 px-3 py-3 text-sm font-medium text-forest-800 outline-none"
              aria-label="Kingdom"
            >
              <option value="">{d.kingdom.all}</option>
              <option value="flora">{d.kingdom.flora}</option>
              <option value="fauna">{d.kingdom.fauna}</option>
            </select>
            <input
              name="q"
              placeholder={d.hero.placeholder}
              className="flex-1 rounded-xl px-4 py-3 text-stone-800 outline-none placeholder:text-stone-400"
            />
            <button className="rounded-xl bg-forest-600 px-6 py-3 font-semibold text-white hover:bg-forest-700">
              {d.hero.search}
            </button>
          </form>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto -mt-8 grid max-w-6xl grid-cols-2 gap-3 px-4 sm:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="relative rounded-xl bg-white p-4 shadow-md ring-1 ring-stone-100 hover:ring-forest-200">
            <p className="text-3xl font-bold text-forest-700">{s.value}</p>
            <p className="text-sm text-stone-600">{s.label}</p>
          </Link>
        ))}
      </section>

      {/* What's new */}
      <section className="mx-auto mt-14 max-w-6xl px-4">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold text-forest-900">{d.home.whatsNew}</h2>
          <Link href={`/${lang}/species?sort=new`} className="text-sm font-semibold text-forest-600 hover:underline">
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

      {/* Of the month */}
      <section className="mx-auto mt-14 grid max-w-6xl gap-6 px-4 md:grid-cols-2">
        {[
          { label: d.home.plantOfMonth, s: plant },
          { label: d.home.animalOfMonth, s: animal },
        ].map(({ label, s }) => (
          <article key={s.slug} className="flex overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200">
            <SpeciesArt s={s} className="w-2/5 shrink-0" />
            <div className="flex flex-col gap-2 p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-forest-600">{label}</p>
              <h3 className="text-xl font-bold text-forest-900">{t(s.name, lang)}</h3>
              <p className="sci text-sm text-stone-600">{s.scientificName}</p>
              <p className="line-clamp-4 text-sm text-stone-700">{t(s.summary, lang)}</p>
              <Link href={`/${lang}/species/${s.slug}`} className="mt-auto text-sm font-semibold text-forest-600 hover:underline">
                {d.home.learnMore} →
              </Link>
            </div>
          </article>
        ))}
      </section>

      {/* Tags */}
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

      {/* Did you know */}
      <section className="mx-auto mt-14 max-w-6xl px-4">
        <h2 className="text-2xl font-bold text-forest-900">{d.home.didYouKnow}</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {DID_YOU_KNOW.map((x) => (
            <Link
              key={x.slug}
              href={`/${lang}/species/${x.slug}`}
              className="rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-200 hover:bg-amber-100"
            >
              <p className="text-lg font-semibold text-amber-900">💡 {t(x.title, lang)}</p>
              <p className="mt-2 text-sm text-amber-950/80">{t(x.text, lang)}</p>
            </Link>
          ))}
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
