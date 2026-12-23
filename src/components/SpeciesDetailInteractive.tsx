"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { GalleryImage, Locale, Species } from "@/lib/types";
import { generatePlantDxf, getCadMeta, renderPlanSvg } from "@/lib/cad-symbols";
import { readPalette, subscribePalette, togglePaletteItem } from "@/lib/palette-store";

const ANGLE_LABELS: Record<string, { vi: string; en: string }> = {
  all: { vi: "Tất cả", en: "All" },
  whole_plant: { vi: "Tổng thể cây", en: "Whole plant" },
  flower: { vi: "Hoa", en: "Flower" },
  leaf: { vi: "Lá", en: "Leaf" },
  landscape: { vi: "Ứng dụng cảnh quan", en: "Landscape" },
  supply_size: { vi: "Quy cách bầu", en: "Supply size" },
  fruit_seed: { vi: "Quả / Hạt", en: "Fruit & seed" },
  root: { vi: "Rễ", en: "Root" },
};

function downloadFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export function SpeciesGalleryClient({
  s,
  lang,
  fallbackUrl,
}: {
  s: Species;
  lang: Locale;
  fallbackUrl?: string;
}) {
  const images: GalleryImage[] = useMemo(() => {
    if (s.gallery?.length) return s.gallery;
    if (fallbackUrl) return [{ url: fallbackUrl, type: "MAIN" }];
    return [];
  }, [s.gallery, fallbackUrl]);

  const availableTags = useMemo(() => {
    const set = new Set<string>();
    for (const img of images) {
      for (const tg of img.tags ?? []) {
        if (ANGLE_LABELS[tg]) set.add(tg);
      }
    }
    return ["all", ...Array.from(set)];
  }, [images]);

  const [activeTag, setActiveTag] = useState("all");
  const filtered = useMemo(
    () => (activeTag === "all" ? images : images.filter((img) => img.tags?.includes(activeTag))),
    [images, activeTag],
  );

  const [idx, setIdx] = useState(0);
  const [fitMode, setFitMode] = useState<"contain" | "cover">("cover");
  const [lightbox, setLightbox] = useState(false);
  const [zoom, setZoom] = useState(100);

  const safeIdx = Math.min(idx, Math.max(0, filtered.length - 1));
  const activeImg = filtered[safeIdx];

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") setIdx((p) => (p + 1) % Math.max(1, filtered.length));
      if (e.key === "ArrowLeft") setIdx((p) => (p - 1 + filtered.length) % Math.max(1, filtered.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, filtered.length]);

  if (!images.length) {
    return (
      <div
        className="grid aspect-[4/3] place-items-center rounded-2xl shadow-sm"
        style={{
          background: `radial-gradient(circle at 30% 20%, hsl(${s.hue} 70% 88%), hsl(${s.hue} 45% 62%) 70%, hsl(${s.hue} 40% 42%))`,
        }}
      >
        <span className="text-7xl select-none">{s.emoji}</span>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Angle tag filter pills (thuviencanhquan.vn style) */}
      {availableTags.length > 1 ? (
        <div className="flex flex-wrap items-center gap-1.5">
          {availableTags.map((tg) => {
            const on = activeTag === tg;
            const count = tg === "all" ? images.length : images.filter((i) => i.tags?.includes(tg)).length;
            return (
              <button
                key={tg}
                type="button"
                onClick={() => {
                  setActiveTag(tg);
                  setIdx(0);
                }}
                className={`rounded-full px-2.5 py-1 text-xs font-medium transition ${
                  on
                    ? "bg-forest-700 text-white"
                    : "bg-stone-100 text-stone-700 hover:bg-forest-50 hover:text-forest-800"
                }`}
              >
                {ANGLE_LABELS[tg]?.[lang] ?? tg} ({count})
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Main stage */}
      <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone-900 shadow-sm ring-1 ring-stone-200">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={activeImg?.url}
          alt={activeImg?.caption || s.scientificName}
          referrerPolicy="no-referrer"
          onClick={() => {
            setZoom(100);
            setLightbox(true);
          }}
          className={`h-full w-full cursor-zoom-in transition ${
            fitMode === "contain" ? "object-contain" : "object-cover"
          }`}
        />

        {/* Top-right controls */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFitMode((m) => (m === "cover" ? "contain" : "cover"))}
            className="rounded-lg bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur hover:bg-black/85"
          >
            {fitMode === "cover" ? "SMART" : "FILL"}
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(100);
              setLightbox(true);
            }}
            className="rounded-lg bg-black/65 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur hover:bg-black/85"
          >
            🔍 {lang === "vi" ? "Phóng to" : "Zoom"}
          </button>
        </div>

        {/* Prev / Next arrows */}
        {filtered.length > 1 ? (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => setIdx((safeIdx - 1 + filtered.length) % filtered.length)}
              className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-black/55 px-2.5 py-1.5 text-white hover:bg-black/80"
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => setIdx((safeIdx + 1) % filtered.length)}
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-black/55 px-2.5 py-1.5 text-white hover:bg-black/80"
            >
              ›
            </button>
          </>
        ) : null}

        {/* Caption bar */}
        <div className="absolute right-0 bottom-0 left-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/40 to-transparent px-3 py-2 text-xs text-white">
          <span className="truncate">{activeImg?.caption || s.name[lang]}</span>
          <span className="shrink-0 font-mono text-[11px] opacity-85">
            {safeIdx + 1}/{filtered.length}
          </span>
        </div>
      </div>

      {/* Thumbnails */}
      {filtered.length > 1 ? (
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {filtered.map((img, i) => (
            <button
              key={`${img.url}-${i}`}
              type="button"
              onClick={() => setIdx(i)}
              className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                i === safeIdx ? "border-forest-600 ring-2 ring-forest-200" : "border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.url} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}

      {/* Fullscreen Lightbox */}
      {lightbox && activeImg ? (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-black/92 p-4 text-white backdrop-blur-sm"
          onClick={() => setLightbox(false)}
        >
          <div className="flex items-center justify-between gap-3 pb-3" onClick={(e) => e.stopPropagation()}>
            <div className="min-w-0">
              <p className="truncate font-semibold">{s.name[lang]}</p>
              <p className="truncate text-xs text-stone-400">
                {activeImg.caption || s.scientificName} · {safeIdx + 1}/{filtered.length}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(60, z - 30))}
                className="rounded-lg bg-white/15 px-2.5 py-1 text-sm hover:bg-white/25"
              >
                −
              </button>
              <span className="w-12 text-center font-mono text-xs">{zoom}%</span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(300, z + 30))}
                className="rounded-lg bg-white/15 px-2.5 py-1 text-sm hover:bg-white/25"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => setLightbox(false)}
                className="ml-2 rounded-lg bg-white/15 px-3 py-1 text-sm font-semibold hover:bg-red-600"
              >
                ✕
              </button>
            </div>
          </div>

          <div
            className="flex flex-1 items-center justify-center overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activeImg.url}
              alt={activeImg.caption || s.scientificName}
              referrerPolicy="no-referrer"
              style={{ transform: `scale(${zoom / 100})`, transition: "transform 150ms ease" }}
              className="max-h-[82vh] max-w-[92vw] rounded-lg object-contain"
            />
          </div>

          {filtered.length > 1 ? (
            <div className="mt-3 flex justify-center gap-3" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setIdx((safeIdx - 1 + filtered.length) % filtered.length)}
                className="rounded-lg bg-white/15 px-4 py-1.5 text-sm hover:bg-white/25"
              >
                ← {lang === "vi" ? "Ảnh trước" : "Prev"}
              </button>
              <button
                type="button"
                onClick={() => setIdx((safeIdx + 1) % filtered.length)}
                className="rounded-lg bg-white/15 px-4 py-1.5 text-sm hover:bg-white/25"
              >
                {lang === "vi" ? "Ảnh tiếp" : "Next"} →
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export function SpeciesActionsBar({ s, lang }: { s: Species; lang: Locale }) {
  const [inPalette, setInPalette] = useState(false);

  useEffect(() => {
    const sync = () => setInPalette(readPalette().some((x) => x.slug === s.slug));
    sync();
    return subscribePalette(sync);
  }, [s.slug]);

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => setInPalette(togglePaletteItem(s.slug))}
        className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition ${
          inPalette
            ? "bg-emerald-700 text-white shadow-sm hover:bg-emerald-800"
            : "bg-forest-600 text-white shadow-sm hover:bg-forest-700"
        }`}
      >
        {inPalette
          ? lang === "vi"
            ? "✓ Đã lưu vào Phối cây"
            : "✓ Saved in Palette"
          : lang === "vi"
            ? "+ Thêm vào Bảng phối cây"
            : "+ Add to Palette"}
      </button>
      <Link
        href={`/${lang}/compare?a=${s.slug}`}
        className="inline-flex items-center gap-1.5 rounded-xl border border-forest-200 bg-white px-4 py-2 text-sm font-semibold text-forest-800 hover:bg-forest-50"
      >
        ⚖️ {lang === "vi" ? "So sánh loài" : "Compare"}
      </Link>
      <Link
        href={`/${lang}/palette`}
        className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
      >
        🎨 {lang === "vi" ? "Mở Palette" : "Open Palette"}
      </Link>
    </div>
  );
}

export function SpeciesCadSection({ s, lang }: { s: Species; lang: Locale }) {
  const [darkCad, setDarkCad] = useState(true);
  const meta = useMemo(() => getCadMeta(s), [s]);
  const svgMarkup = useMemo(() => renderPlanSvg(s, { dark: darkCad }), [s, darkCad]);

  return (
    <section id="cad" className="scroll-mt-20 rounded-2xl bg-white p-6 ring-1 ring-stone-200">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-forest-800">
            📐 {lang === "vi" ? "Ký hiệu Bản vẽ CAD / Revit 2D" : "2D CAD / Revit Drawing Symbol"}
          </h2>
          <p className="mt-0.5 text-xs text-stone-500">
            {lang === "vi"
              ? "Tỷ lệ thực theo mét (1 unit = 1m) — Sẵn sàng chèn trực tiếp vào AutoCAD / Revit"
              : "True-scale metric block (1 unit = 1m) — Ready for AutoCAD / Revit"}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setDarkCad((d) => !d)}
            className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
          >
            {darkCad
              ? lang === "vi"
                ? "☀ Nền in trắng"
                : "☀ Light print"
              : lang === "vi"
                ? "☾ Nền AutoCAD tối"
                : "☾ AutoCAD dark"}
          </button>
          <button
            type="button"
            onClick={() => downloadFile(`${meta.cadCode}-${s.slug}.dxf`, generatePlantDxf(s), "application/dxf")}
            className="rounded-lg bg-forest-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-forest-800"
          >
            ⬇ .DXF (AutoCAD)
          </button>
          <button
            type="button"
            onClick={() => downloadFile(`${meta.cadCode}-${s.slug}.svg`, svgMarkup, "image/svg+xml")}
            className="rounded-lg border border-forest-300 bg-forest-50 px-3 py-1.5 text-xs font-semibold text-forest-800 hover:bg-forest-100"
          >
            ⬇ .SVG
          </button>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-[240px_1fr]">
        <div
          className="overflow-hidden rounded-xl border border-stone-200"
          dangerouslySetInnerHTML={{ __html: svgMarkup }}
        />
        <dl className="grid grid-cols-[auto_1fr] content-start gap-x-4 gap-y-2 rounded-xl bg-stone-50 p-4 text-sm">
          <dt className="text-stone-500">{lang === "vi" ? "Mã ký hiệu CAD" : "CAD Code"}</dt>
          <dd className="font-mono font-bold text-forest-800">{meta.cadCode}</dd>
          <dt className="text-stone-500">{lang === "vi" ? "Layer chuẩn" : "CAD Layer"}</dt>
          <dd className="font-mono text-stone-800">{meta.cadLayer}</dd>
          <dt className="text-stone-500">{lang === "vi" ? "Đường kính tán Block" : "Block Canopy Ø"}</dt>
          <dd className="font-semibold text-stone-800">{meta.blockDiameter}</dd>
          <dt className="text-stone-500">{lang === "vi" ? "Chiều cao tham chiếu" : "Height Range"}</dt>
          <dd className="text-stone-800">{meta.heightRef}</dd>
          <dt className="text-stone-500">Revit Family</dt>
          <dd className="break-all font-mono text-xs text-stone-700">{meta.revitFamily}</dd>
          {s.landscape?.d5Name ? (
            <>
              <dt className="text-stone-500">D5 Render 3D</dt>
              <dd className="font-mono text-xs text-emerald-800">{s.landscape.d5Name}</dd>
            </>
          ) : null}
        </dl>
      </div>
    </section>
  );
}
