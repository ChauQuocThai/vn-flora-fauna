"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { Locale } from "@/lib/types";

export function LangSwitch({ lang }: { lang: Locale }) {
  const pathname = usePathname() ?? `/${lang}`;
  const search = useSearchParams();
  const qs = search?.toString();
  const hrefFor = (l: Locale) => pathname.replace(/^\/(vi|en)(?=\/|$)/, `/${l}`) + (qs ? `?${qs}` : "");
  return (
    <div className="flex overflow-hidden rounded-full border border-forest-200 text-xs font-semibold">
      {(["vi", "en"] as Locale[]).map((l) => (
        <Link
          key={l}
          href={hrefFor(l)}
          aria-current={l === lang ? "true" : undefined}
          className={`px-3 py-1.5 uppercase ${l === lang ? "bg-forest-600 text-white" : "text-forest-700 hover:bg-forest-50"}`}
        >
          {l}
        </Link>
      ))}
    </div>
  );
}
