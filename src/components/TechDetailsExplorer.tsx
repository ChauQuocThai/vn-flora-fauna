"use client";

import { useMemo, useState } from "react";
import {
  TECH_CATEGORIES,
  TECH_DETAILS,
  type TechCategoryId,
  type TechDetail,
} from "@/data/tech-details";
import { generateDetailDxf, renderSectionSvg } from "@/lib/tech-drawings";
import type { Locale } from "@/lib/types";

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

const norm = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

export function TechDetailsExplorer({
  lang,
  initialCat = "",
}: {
  lang: Locale;
  initialCat?: string;
}) {
  const validInitial = (Object.keys(TECH_CATEGORIES).includes(initialCat) ? initialCat : "") as
    | TechCategoryId
    | "";
  const [cat, setCat] = useState<TechCategoryId | "">(validInitial);
  const [q, setQ] = useState("");
  const [darkCad, setDarkCad] = useState(true);
  const [selected, setSelected] = useState<TechDetail | null>(null);

  const catIds = Object.keys(TECH_CATEGORIES) as TechCategoryId[];

  const filtered = useMemo(() => {
    const kw = norm(q.trim());
    return TECH_DETAILS.filter((d) => {
      if (cat && d.category !== cat) return false;
      if (kw) {
        const hay = norm(
          [d.code, d.title, d.titleEn, d.summary, ...d.standards, ...d.applications].join(" "),
        );
        if (!hay.includes(kw)) return false;
      }
      return true;
    });
  }, [cat, q]);

  const activeSvg = useMemo(
    () => (selected ? renderSectionSvg(selected, { dark: darkCad }) : ""),
    [selected, darkCad],
  );

  return (
    <div className="mt-6 space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={
              lang === "vi"
                ? "Tìm theo mã chi tiết (CT-CX-01), tên cấu tạo, tiêu chuẩn TCVN…"
                : "Search by code (CT-CX-01), detail title, TCVN standard…"
            }
            className="min-w-[240px] flex-1 rounded-xl border border-stone-300 px-3.5 py-2 text-sm outline-none focus:border-forest-500 focus:ring-2 focus:ring-forest-100"
          />
          <button
            type="button"
            onClick={() => setDarkCad((v) => !v)}
            className="rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100"
          >
            {darkCad
              ? lang === "vi"
                ? "☀ Chuyển nền in trắng"
                : "☀ Light print mode"
              : lang === "vi"
                ? "☾ Chuyển nền AutoCAD tối"
                : "☾ AutoCAD dark mode"}
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCat("")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              cat === ""
                ? "bg-forest-700 text-white"
                : "bg-stone-100 text-stone-700 hover:bg-forest-50 hover:text-forest-800"
            }`}
          >
            {lang === "vi" ? "Tất cả" : "All"} ({TECH_DETAILS.length})
          </button>
          {catIds.map((id) => {
            const meta = TECH_CATEGORIES[id];
            const count = TECH_DETAILS.filter((x) => x.category === id).length;
            const on = cat === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setCat(on ? "" : id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  on
                    ? "bg-forest-700 text-white"
                    : "bg-stone-100 text-stone-700 hover:bg-forest-50 hover:text-forest-800"
                }`}
              >
                {meta.icon} {lang === "vi" ? meta.label : meta.labelEn} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((detail) => {
            const catMeta = TECH_CATEGORIES[detail.category];
            const svg = renderSectionSvg(detail, { dark: darkCad });
            return (
              <article
                key={detail.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-forest-400 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setSelected(detail)}
                  className="relative aspect-[3/2] w-full overflow-hidden border-b border-stone-200 text-left"
                >
                  <div className="h-full w-full" dangerouslySetInnerHTML={{ __html: svg }} />
                  <span className="absolute top-2.5 left-2.5 rounded-md bg-black/75 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                    {detail.code}
                  </span>
                  <span className="absolute top-2.5 right-2.5 rounded-md bg-black/70 px-2 py-0.5 font-mono text-[10px] text-stone-200">
                    {detail.scale}
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-forest-700">
                    {catMeta.icon} {lang === "vi" ? catMeta.label : catMeta.labelEn}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-forest-950">
                    <button
                      type="button"
                      onClick={() => setSelected(detail)}
                      className="text-left hover:text-forest-700 hover:underline"
                    >
                      {lang === "vi" ? detail.title : detail.titleEn}
                    </button>
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone-600">{detail.summary}</p>

                  <div className="mt-3 flex flex-wrap gap-1">
                    {detail.standards.map((st) => (
                      <span
                        key={st}
                        className="rounded bg-stone-100 px-2 py-0.5 font-mono text-[10px] font-medium text-stone-700"
                      >
                        {st}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center gap-2 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelected(detail)}
                      className="flex-1 rounded-lg bg-forest-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-forest-800"
                    >
                      {lang === "vi" ? "Xem chi tiết & lớp" : "Inspect layers"}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadFile(`${detail.code}.dxf`, generateDetailDxf(detail), "application/dxf")
                      }
                      className="rounded-lg border border-forest-300 bg-forest-50 px-2.5 py-1.5 font-mono text-xs font-bold text-forest-800 hover:bg-forest-100"
                      title="Download AutoCAD DXF"
                    >
                      .DXF
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="rounded-2xl bg-white p-10 text-center text-stone-500 ring-1 ring-stone-200">
          🔍 {lang === "vi" ? "Không tìm thấy chi tiết kỹ thuật phù hợp." : "No matching technical details found."}
        </p>
      )}

      {/* Detail Modal */}
      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-stone-200 bg-forest-950 px-5 py-4 text-white">
              <div>
                <p className="font-mono text-xs font-bold text-emerald-300">
                  {selected.code} · SCALE {selected.scale} · {selected.standards.join(" · ")}
                </p>
                <h2 className="mt-1 text-lg font-bold sm:text-xl">
                  {lang === "vi" ? selected.title : selected.titleEn}
                </h2>
                <p className="text-xs text-stone-300">{lang === "vi" ? selected.titleEn : selected.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg bg-white/15 px-3 py-1.5 text-sm font-bold text-white hover:bg-red-600"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="grid flex-1 gap-6 overflow-y-auto p-5 lg:grid-cols-[1.05fr_1fr]">
              {/* Left: Interactive CAD Section & Actions */}
              <div className="space-y-4">
                <div
                  className="overflow-hidden rounded-xl border border-stone-300 shadow-sm"
                  dangerouslySetInnerHTML={{ __html: activeSvg }}
                />
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setDarkCad((v) => !v)}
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
                    onClick={() =>
                      downloadFile(`${selected.code}.dxf`, generateDetailDxf(selected), "application/dxf")
                    }
                    className="rounded-lg bg-forest-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-forest-800"
                  >
                    ⬇ {lang === "vi" ? "Tải .DXF (AutoCAD)" : "Download .DXF"}
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadFile(`${selected.code}.svg`, activeSvg, "image/svg+xml")}
                    className="rounded-lg border border-forest-300 bg-forest-50 px-3 py-1.5 text-xs font-semibold text-forest-800 hover:bg-forest-100"
                  >
                    ⬇ {lang === "vi" ? "Tải .SVG" : "Download .SVG"}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                  >
                    🖨 {lang === "vi" ? "In PDF" : "Print PDF"}
                  </button>
                </div>

                {/* Key Specs */}
                <div className="rounded-xl bg-stone-50 p-4 ring-1 ring-stone-200">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-forest-800">
                    {lang === "vi" ? "Thông số thiết kế cốt lõi" : "Core Design Specifications"}
                  </h3>
                  <dl className="mt-2.5 grid gap-2 text-xs">
                    {Object.entries(selected.keySpecs).map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[135px_1fr] gap-2 border-b border-stone-200/70 pb-1.5 last:border-0 last:pb-0">
                        <dt className="font-semibold text-stone-600">{k}</dt>
                        <dd className="text-stone-900">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* BOQ */}
                <div className="rounded-xl bg-emerald-50 p-4 ring-1 ring-emerald-200">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                    📦 {lang === "vi" ? "Định mức vật tư tham khảo (BOQ)" : "Reference BOQ"}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-emerald-950">{selected.boq}</p>
                </div>
              </div>

              {/* Right: Layer-by-layer Specs + QA/QC */}
              <div className="space-y-5">
                <p className="text-sm leading-relaxed text-stone-700">{selected.summary}</p>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-forest-800">
                    {lang === "vi" ? "Ghi chú cấu tạo từng lớp (Callout 1 → N)" : "Layer-by-Layer Callout Specs"}
                  </h3>
                  <ol className="mt-2.5 space-y-2">
                    {selected.layers.map((ly) => (
                      <li
                        key={ly.no}
                        className="flex gap-3 rounded-xl border border-stone-200 bg-white p-3 text-xs"
                      >
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-forest-700 font-mono text-[11px] font-bold text-white">
                          {ly.no}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-bold text-forest-950">{ly.name}</p>
                            {ly.thickness ? (
                              <span className="rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-stone-700">
                                {ly.thickness}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1 leading-relaxed text-stone-600">{ly.spec}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-xl bg-amber-50 p-4 ring-1 ring-amber-200">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900">
                    ✅ {lang === "vi" ? "Checklist nghiệm thu hiện trường (QA/QC)" : "Site Inspection Checklist (QA/QC)"}
                  </h3>
                  <ul className="mt-2 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-amber-950">
                    {selected.qaChecklist.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
