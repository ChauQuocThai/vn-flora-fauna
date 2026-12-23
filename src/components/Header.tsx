import Link from "next/link";
import { Suspense } from "react";
import type { Dict } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { LangSwitch } from "./LangSwitch";

export function Header({ lang, d }: { lang: Locale; d: Dict }) {
  return (
    <header className="sticky top-0 z-30 border-b border-forest-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-3 sm:gap-4 sm:px-4">
        <Link href={`/${lang}`} className="flex shrink-0 items-center gap-2 font-bold text-forest-800">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-forest-600 text-lg text-white">🌿</span>
          <span className="hidden lg:inline">{lang === "vi" ? "Cảnh Quan VN" : "VN Landscape"}</span>
        </Link>
        <nav className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto text-xs font-medium text-stone-700 sm:text-sm">
          <Link className="shrink-0 whitespace-nowrap rounded-md px-2.5 py-2 hover:bg-forest-50 hover:text-forest-700 sm:px-3" href={`/${lang}`}>
            {d.nav.home}
          </Link>
          <Link className="shrink-0 whitespace-nowrap rounded-md px-2.5 py-2 hover:bg-forest-50 hover:text-forest-700 sm:px-3" href={`/${lang}/species`}>
            {d.nav.species}
          </Link>
          <Link className="shrink-0 whitespace-nowrap rounded-md px-2.5 py-2 hover:bg-forest-50 hover:text-forest-700 sm:px-3" href={`/${lang}/details`}>
            {d.nav.details}
          </Link>
          <Link className="shrink-0 whitespace-nowrap rounded-md px-2.5 py-2 hover:bg-forest-50 hover:text-forest-700 sm:px-3" href={`/${lang}/palette`}>
            {d.nav.palette}
          </Link>
          <Link className="shrink-0 whitespace-nowrap rounded-md px-2.5 py-2 hover:bg-forest-50 hover:text-forest-700 sm:px-3" href={`/${lang}/compare`}>
            {d.nav.compare}
          </Link>
          <Link className="shrink-0 whitespace-nowrap rounded-md px-2.5 py-2 hover:bg-forest-50 hover:text-forest-700 sm:px-3" href={`/${lang}/about`}>
            {d.nav.about}
          </Link>
          <Link className="shrink-0 whitespace-nowrap rounded-md px-2.5 py-2 text-stone-500 hover:bg-forest-50 hover:text-forest-700 sm:px-3" href={`/${lang}/admin`}>
            {d.nav.admin}
          </Link>
        </nav>
        <div className="shrink-0">
          <Suspense fallback={<div className="h-7 w-20" />}>
            <LangSwitch lang={lang} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
