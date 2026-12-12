import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDict, hasLocale } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDict(lang).about.title } : {};
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDict(lang);
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-forest-900">{d.about.title}</h1>
      <div className="mt-6 flex flex-col gap-4 leading-relaxed text-stone-700">
        {d.about.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <p className="mt-8 rounded-xl bg-red-50 p-4 font-medium text-red-900 ring-1 ring-red-200">📞 {d.about.hotline}</p>
    </div>
  );
}
