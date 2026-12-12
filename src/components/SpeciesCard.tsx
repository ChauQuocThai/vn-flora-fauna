import Link from "next/link";
import { IUCN, t } from "@/lib/i18n";
import type { Locale, Species } from "@/lib/types";
import { getPhoto } from "@/data/photos";

export function SpeciesArt({ s, className = "", alt }: { s: Species; className?: string; alt?: string }) {
  const photo = s.photo ?? getPhoto(s.slug);
  if (photo) {
    return (
      <div className={`relative overflow-hidden bg-stone-200 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.url}
          alt={alt ?? s.scientificName}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    );
  }
  return (
    <div
      className={`relative grid place-items-center overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(circle at 30% 20%, hsl(${s.hue} 70% 88%), hsl(${s.hue} 45% 62%) 70%, hsl(${s.hue} 40% 42%))`,
      }}
      aria-hidden
    >
      <span className="text-5xl leading-none drop-shadow-lg select-none sm:text-6xl">{s.emoji}</span>
    </div>
  );
}

export function IucnBadge({ status, lang }: { status: Species["iucn"]; lang: Locale }) {
  if (!status) return null;
  const s = IUCN[status];
  return (
    <span className={`inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-bold ${s.color}`} title={t(s, lang)}>
      {status}
    </span>
  );
}

export function SpeciesCard({ s, lang }: { s: Species; lang: Locale }) {
  return (
    <Link
      href={`/${lang}/species/${s.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <SpeciesArt s={s} className="aspect-[4/3] transition group-hover:brightness-105" />
      <div className="flex flex-1 flex-col gap-1 p-3">
        <div className="flex items-start justify-between gap-2">
          <p className="font-semibold text-forest-900">{t(s.name, lang)}</p>
          <IucnBadge status={s.iucn} lang={lang} />
        </div>
        <p className="sci line-clamp-2 text-sm text-stone-600">{s.scientificName}</p>
        <p className="mt-auto line-clamp-2 pt-1 text-xs text-stone-500">
          {s.family} · {t(s.group, lang)}
        </p>
      </div>
    </Link>
  );
}
