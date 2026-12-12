import Link from "next/link";
import { Suspense } from "react";
import type { Dict } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { LangSwitch } from "./LangSwitch";

export function Header({ lang, d }: { lang: Locale; d: Dict }) {
  return (
    <header className="sticky top-0 z-30 border-b border-forest-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
        <Link href={`/${lang}`} className="flex items-center gap-2 font-bold text-forest-800">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-forest-600 text-lg text-white">🌿</span>
          <span className="hidden sm:inline">{d.siteName}</span>
        </Link>
        <nav className="flex flex-1 items-center gap-1 text-sm font-medium text-stone-700">
          <Link className="rounded-md px-3 py-2 hover:bg-forest-50 hover:text-forest-700" href={`/${lang}`}>
            {d.nav.home}
          </Link>
          <Link className="rounded-md px-3 py-2 hover:bg-forest-50 hover:text-forest-700" href={`/${lang}/species`}>
            {d.nav.species}
          </Link>
          <Link className="rounded-md px-3 py-2 hover:bg-forest-50 hover:text-forest-700" href={`/${lang}/compare`}>
            {d.nav.compare}
          </Link>
          <Link className="rounded-md px-3 py-2 hover:bg-forest-50 hover:text-forest-700" href={`/${lang}/about`}>
            {d.nav.about}
          </Link>
          <Link className="rounded-md px-3 py-2 text-stone-500 hover:bg-forest-50 hover:text-forest-700" href={`/${lang}/admin`}>
            {d.nav.admin}
          </Link>
        </nav>
        <Suspense fallback={<div className="h-7 w-20" />}>
          <LangSwitch lang={lang} />
        </Suspense>
      </div>
    </header>
  );
}
