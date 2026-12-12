import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminDashboard } from "@/components/AdminDashboard";
import { hasLocale } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Admin",
};

export default async function AdminPage({ params }: PageProps<"/[lang]/admin">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="mb-6 text-3xl font-bold text-forest-900">
        {lang === "vi" ? "Quản trị dữ liệu loài" : "Species Admin"}
      </h1>
      <AdminDashboard lang={lang} />
    </div>
  );
}
