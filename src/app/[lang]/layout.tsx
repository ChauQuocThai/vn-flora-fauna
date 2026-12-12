import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Be_Vietnam_Pro } from "next/font/google";
import "../globals.css";
import { getDict, hasLocale, locales } from "@/lib/i18n";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const font = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDict(lang);
  return {
    title: { default: d.siteName, template: `%s · ${d.siteName}` },
    description: d.siteTagline,
    alternates: { languages: { vi: "/vi", en: "/en" } },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDict(lang);
  return (
    <html lang={lang} className={`${font.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Header lang={lang} d={d} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} d={d} />
      </body>
    </html>
  );
}
