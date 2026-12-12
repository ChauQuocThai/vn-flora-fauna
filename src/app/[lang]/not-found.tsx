import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-6xl">🍂</p>
      <h1 className="mt-4 text-2xl font-bold text-forest-900">404</h1>
      <p className="mt-2 text-stone-600">Không tìm thấy trang · Page not found</p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-forest-600 px-5 py-2 font-semibold text-white">
        ← Trang chủ / Home
      </Link>
    </div>
  );
}
