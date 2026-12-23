import Link from "next/link";
import type { Dict } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

export function Footer({ lang, d }: { lang: Locale; d: Dict }) {
  return (
    <footer className="mt-16 bg-forest-900 text-forest-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="font-bold text-white">🌿 {d.siteName}</p>
          <p className="mt-2 text-sm text-forest-200">{d.siteTagline}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <Link href={`/${lang}/species`} className="hover:text-white">{d.nav.species}</Link>
          <Link href={`/${lang}/details`} className="hover:text-white">{d.nav.details}</Link>
          <Link href={`/${lang}/palette`} className="hover:text-white">{d.nav.palette}</Link>
          <Link href={`/${lang}/compare`} className="hover:text-white">{d.nav.compare}</Link>
          <Link href={`/${lang}/about`} className="hover:text-white">{d.nav.about}</Link>
        </div>
        <p className="text-sm text-forest-200">{d.about.hotline}</p>
      </div>
      <div className="border-t border-forest-800 py-4 text-center text-xs text-forest-200">
        © 2026 {d.siteName} · {d.footer.note}
      </div>
    </footer>
  );
}
