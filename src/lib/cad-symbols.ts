// 2D CAD Plan Symbol & AutoCAD R12 (.DXF) / Vector (.SVG) generator for Landscape Architects
import type { Species } from "./types";

type CatPrefixInfo = {
  code: string;
  layer: string;
  revitCat: string;
  defaultCanopyM: number;
  defaultHeightM: [number, number];
  kind: "tree" | "palm" | "shrub" | "groundcover" | "vine" | "aquatic";
};

const CAT_PREFIX: Record<string, CatPrefixInfo> = {
  "BÓNG MÁT": { code: "BM", layer: "L-PLNT-TREE", revitCat: "Planting — Shade Tree", defaultCanopyM: 6, defaultHeightM: [6, 15], kind: "tree" },
  "CÂY TẦM TRUNG (Tiểu mộc)": { code: "TT", layer: "L-PLNT-TREE-MD", revitCat: "Planting — Medium Tree", defaultCanopyM: 3.5, defaultHeightM: [3, 6], kind: "tree" },
  "BỤI CAO": { code: "BC", layer: "L-PLNT-SHRB-HI", revitCat: "Planting — Tall Shrub", defaultCanopyM: 1.8, defaultHeightM: [1.5, 3], kind: "shrub" },
  "BỤI THẤP": { code: "BT", layer: "L-PLNT-SHRB", revitCat: "Planting — Low Shrub", defaultCanopyM: 0.9, defaultHeightM: [0.4, 1.2], kind: "shrub" },
  "PHỦ NỀN": { code: "PN", layer: "L-PLNT-GRND", revitCat: "Planting — Groundcover", defaultCanopyM: 0.5, defaultHeightM: [0.1, 0.3], kind: "groundcover" },
  "DÂY LEO": { code: "DL", layer: "L-PLNT-VINE", revitCat: "Planting — Vine / Trellis", defaultCanopyM: 1.5, defaultHeightM: [2, 6], kind: "vine" },
  "THỦY SINH": { code: "TS", layer: "L-PLNT-AQUA", revitCat: "Planting — Aquatic", defaultCanopyM: 0.8, defaultHeightM: [0.3, 1.2], kind: "aquatic" },
  "NỘI THẤT": { code: "NT", layer: "L-PLNT-INTR", revitCat: "Entourage / Planting — Interior", defaultCanopyM: 0.8, defaultHeightM: [0.5, 2], kind: "shrub" },
  "XƯƠNG RỒNG & MỌNG NƯỚC": { code: "XR", layer: "L-PLNT-SUCC", revitCat: "Planting — Succulent", defaultCanopyM: 0.6, defaultHeightM: [0.2, 1.5], kind: "shrub" },
};

export type CadMeta = {
  cadCode: string;
  cadLayer: string;
  revitCategory: string;
  revitFamily: string;
  canopyM: number;
  blockDiameter: string;
  heightRef: string;
  kind: CatPrefixInfo["kind"];
};

function inferCategoryInfo(s: Species): CatPrefixInfo {
  const mc = s.landscape?.mainCategory ?? "";
  if (CAT_PREFIX[mc]) return CAT_PREFIX[mc];

  const text = `${s.group.vi} ${s.group.en} ${s.scientificName} ${s.family}`.toLowerCase();
  if (/palm|arecaceae|cau|dừa|cọ|chà là|kè/.test(text)) {
    return { code: "CD", layer: "L-PLNT-PALM", revitCat: "Planting — Palm & Cycad", defaultCanopyM: 4, defaultHeightM: [4, 12], kind: "palm" };
  }
  if (/thủy sinh|aquatic|mangrove|sen|súng|lục bình/.test(text) || s.traits?.plantForm?.includes("aquatic")) {
    return CAT_PREFIX["THỦY SINH"];
  }
  if (/leo|climber|vine/.test(text) || s.traits?.plantForm?.includes("climber")) {
    return CAT_PREFIX["DÂY LEO"];
  }
  if (/thảm|phủ nền|ground/.test(text) || s.traits?.plantForm?.includes("ground-cover")) {
    return CAT_PREFIX["PHỦ NỀN"];
  }
  if (/bụi|shrub/.test(text) || s.traits?.plantForm?.includes("shrub")) {
    return CAT_PREFIX["BỤI THẤP"];
  }
  return CAT_PREFIX["BÓNG MÁT"];
}

export function getCadMeta(s: Species): CadMeta {
  const info = inferCategoryInfo(s);
  const spreadMm = s.landscape?.spreadMaxMm || s.landscape?.spreadMinMm || 0;
  const canopyM = spreadMm > 0 ? Math.max(0.3, +(spreadMm / 1000).toFixed(1)) : info.defaultCanopyM;

  const hMinM = s.landscape?.heightMinMm ? +(s.landscape.heightMinMm / 1000).toFixed(1) : info.defaultHeightM[0];
  const hMaxM = s.landscape?.heightMaxMm ? +(s.landscape.heightMaxMm / 1000).toFixed(1) : Math.max(hMinM, info.defaultHeightM[1]);

  const code = s.landscape?.code
    ? `CX-${info.code}-${s.landscape.code}`
    : `CX-${info.code}-${s.slug.slice(0, 4).toUpperCase().replace(/[^A-Z0-9]/g, "X")}`;

  const safeSci = (s.scientificName || s.name.en || s.slug)
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_|_$/g, "");

  return {
    cadCode: code,
    cadLayer: info.layer,
    revitCategory: info.revitCat,
    revitFamily: `LSA_${info.code}_${safeSci}.rfa`,
    canopyM,
    blockDiameter: `${canopyM} m`,
    heightRef: hMinM === hMaxM ? `${hMaxM} m` : `${hMinM}–${hMaxM} m`,
    kind: /arecaceae|cau|dừa|cọ|palm|licuala|dypsis|rhapis|chamaedorea/i.test(`${s.family} ${s.scientificName} ${s.name.vi}`)
      ? "palm"
      : info.kind,
  };
}

function hashCode(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function buildScallopPath(cx: number, cy: number, R: number, lobes: number, wobble: number, rand: () => number): string {
  const pts: [number, number, number][] = [];
  for (let i = 0; i < lobes; i++) {
    const a = (i / lobes) * Math.PI * 2;
    const r = R * (1 - wobble * 0.5 + (rand() - 0.5) * wobble);
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r, a]);
  }
  let d = "";
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[i];
    const p1 = pts[(i + 1) % pts.length];
    const midA = p0[2] + (Math.PI * 2) / (lobes * 2);
    const bulge = R * (1 + wobble * 0.45);
    const cpx = cx + Math.cos(midA) * bulge;
    const cpy = cy + Math.sin(midA) * bulge;
    if (i === 0) d += `M ${p0[0].toFixed(2)} ${p0[1].toFixed(2)} `;
    d += `Q ${cpx.toFixed(2)} ${cpy.toFixed(2)} ${p1[0].toFixed(2)} ${p1[1].toFixed(2)} `;
  }
  return d + "Z";
}

export function renderPlanSvg(s: Species, options: { dark?: boolean } = {}): string {
  const dark = options.dark !== false;
  const bg = dark ? "#0f1713" : "#FFFFFF";
  const grid = dark ? "rgba(255,255,255,0.06)" : "rgba(27,67,50,0.07)";
  const strokeMain = dark ? "#34D399" : "#1B4332";
  const strokeSub = dark ? "#10B981" : "#52796F";
  const strokeDim = dark ? "#94A3B8" : "#64748B";
  const accent = dark ? "#FACC15" : "#B45309";

  const meta = getCadMeta(s);
  const rand = seededRandom(hashCode(s.slug || s.scientificName));
  const cx = 120;
  const cy = 110;
  const R = 62;

  const crosshair = `
    <line x1="${cx - 10}" y1="${cy}" x2="${cx + 10}" y2="${cy}" stroke="${accent}" stroke-width="1.1" />
    <line x1="${cx}" y1="${cy - 10}" x2="${cx}" y2="${cy + 10}" stroke="${accent}" stroke-width="1.1" />
    <circle cx="${cx}" cy="${cy}" r="4.5" fill="none" stroke="${accent}" stroke-width="1.1" />
  `;
  const refCircle = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${strokeDim}" stroke-width="0.7" stroke-dasharray="4 3" opacity="0.55" />`;

  let symbol = "";
  if (meta.kind === "palm") {
    symbol += refCircle;
    const frondCount = 8;
    for (let i = 0; i < frondCount; i++) {
      const a = (i / frondCount) * Math.PI * 2;
      const x2 = cx + Math.cos(a) * R;
      const y2 = cy + Math.sin(a) * R;
      const perp = a + Math.PI / 2;
      const w = 12;
      const mx = cx + Math.cos(a) * (R * 0.62);
      const my = cy + Math.sin(a) * (R * 0.62);
      const p1x = mx + Math.cos(perp) * w;
      const p1y = my + Math.sin(perp) * w;
      const p2x = mx - Math.cos(perp) * w;
      const p2y = my - Math.sin(perp) * w;
      symbol += `<path d="M ${cx} ${cy} Q ${p1x.toFixed(1)} ${p1y.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} Q ${p2x.toFixed(1)} ${p2y.toFixed(1)} ${cx} ${cy}" fill="none" stroke="${strokeMain}" stroke-width="1.25" />`;
      symbol += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${strokeSub}" stroke-width="0.8" />`;
    }
  } else if (meta.kind === "groundcover") {
    const outline = buildScallopPath(cx, cy, R * 0.92, 10, 0.14, rand);
    symbol += `<path d="${outline}" fill="none" stroke="${strokeMain}" stroke-width="1.4" stroke-dasharray="6 3" />`;
    for (let i = 0; i < 16; i++) {
      const a = rand() * Math.PI * 2;
      const dist = 12 + rand() * (R * 0.65);
      const gx = cx + Math.cos(a) * dist;
      const gy = cy + Math.sin(a) * dist;
      symbol += `<path d="M ${(gx - 4).toFixed(1)} ${(gy + 2).toFixed(1)} L ${gx.toFixed(1)} ${(gy - 4).toFixed(1)} L ${(gx + 4).toFixed(1)} ${(gy + 2).toFixed(1)}" fill="none" stroke="${strokeSub}" stroke-width="1" />`;
    }
  } else if (meta.kind === "vine") {
    symbol += `<rect x="${cx - R}" y="${cy - 32}" width="${R * 2}" height="64" fill="none" stroke="${strokeDim}" stroke-width="1" stroke-dasharray="4 3" />`;
    for (let x = cx - R + 16; x < cx + R; x += 22) {
      symbol += `<line x1="${x}" y1="${cy - 32}" x2="${x}" y2="${cy + 32}" stroke="${strokeDim}" stroke-width="0.7" />`;
    }
    symbol += `<path d="M ${cx - R} ${cy} Q ${cx - 32} ${cy - 26} ${cx} ${cy} T ${cx + R} ${cy}" fill="none" stroke="${strokeMain}" stroke-width="1.6" />`;
    symbol += `<path d="M ${cx - R + 10} ${cy + 14} Q ${cx - 20} ${cy - 14} ${cx + 12} ${cy + 12} T ${cx + R - 6} ${cy - 10}" fill="none" stroke="${strokeSub}" stroke-width="1.2" />`;
  } else if (meta.kind === "aquatic") {
    symbol += refCircle;
    const pads: [number, number, number, number][] = [
      [cx - 22, cy - 16, 21, 0.4],
      [cx + 24, cy - 10, 19, 2.2],
      [cx - 6, cy + 22, 23, 4.1],
    ];
    for (const [px, py, pr, rot] of pads) {
      const x1 = px + Math.cos(rot) * pr;
      const y1 = py + Math.sin(rot) * pr;
      const x2 = px + Math.cos(rot + 0.45) * pr;
      const y2 = py + Math.sin(rot + 0.45) * pr;
      symbol += `<path d="M ${px} ${py} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${pr} ${pr} 0 1 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="none" stroke="${strokeMain}" stroke-width="1.3" />`;
    }
  } else if (meta.kind === "shrub") {
    const outer = buildScallopPath(cx, cy, R * 0.84, 12, 0.2, rand);
    const inner = buildScallopPath(cx, cy, R * 0.46, 8, 0.18, rand);
    symbol += `<path d="${outer}" fill="none" stroke="${strokeMain}" stroke-width="1.5" />`;
    symbol += `<path d="${inner}" fill="none" stroke="${strokeSub}" stroke-width="1" stroke-dasharray="3 2" />`;
  } else {
    symbol += refCircle;
    const outer = buildScallopPath(cx, cy, R * 0.94, 16, 0.15, rand);
    const inner = buildScallopPath(cx, cy, R * 0.56, 10, 0.15, rand);
    symbol += `<path d="${outer}" fill="none" stroke="${strokeMain}" stroke-width="1.65" />`;
    symbol += `<path d="${inner}" fill="none" stroke="${strokeSub}" stroke-width="0.95" />`;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.4;
      const bx = cx + Math.cos(a) * (R * 0.72);
      const by = cy + Math.sin(a) * (R * 0.72);
      symbol += `<line x1="${cx}" y1="${cy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${strokeSub}" stroke-width="0.85" opacity="0.7" />`;
    }
  }

  const dimY = 196;
  const dimLine = `
    <line x1="${cx - R}" y1="${cy}" x2="${cx - R}" y2="${dimY + 4}" stroke="${strokeDim}" stroke-width="0.6" stroke-dasharray="2 2" />
    <line x1="${cx + R}" y1="${cy}" x2="${cx + R}" y2="${dimY + 4}" stroke="${strokeDim}" stroke-width="0.6" stroke-dasharray="2 2" />
    <line x1="${cx - R}" y1="${dimY}" x2="${cx + R}" y2="${dimY}" stroke="${strokeDim}" stroke-width="0.9" />
    <polygon points="${cx - R},${dimY} ${cx - R + 5},${dimY - 2.5} ${cx - R + 5},${dimY + 2.5}" fill="${strokeDim}" />
    <polygon points="${cx + R},${dimY} ${cx + R - 5},${dimY - 2.5} ${cx + R - 5},${dimY + 2.5}" fill="${strokeDim}" />
    <rect x="${cx - 34}" y="${dimY - 8}" width="68" height="15" fill="${bg}" />
    <text x="${cx}" y="${dimY + 3}" text-anchor="middle" font-family="monospace" font-size="10" font-weight="600" fill="${strokeMain}">Ø ${meta.canopyM}m</text>
  `;

  return `<svg viewBox="0 0 240 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CAD 2D Plan ${s.scientificName}">
    <rect width="240" height="220" fill="${bg}" />
    <g stroke="${grid}" stroke-width="0.6">
      <line x1="0" y1="55" x2="240" y2="55" /><line x1="0" y1="110" x2="240" y2="110" /><line x1="0" y1="165" x2="240" y2="165" />
      <line x1="60" y1="0" x2="60" y2="220" /><line x1="120" y1="0" x2="120" y2="220" /><line x1="180" y1="0" x2="180" y2="220" />
    </g>
    ${symbol}
    ${crosshair}
    ${dimLine}
    <text x="10" y="18" font-family="monospace" font-size="9" fill="${strokeDim}">${meta.cadCode} · ${meta.cadLayer}</text>
  </svg>`;
}

export function generatePlantDxf(s: Species): string {
  const meta = getCadMeta(s);
  const layer = meta.cadLayer;
  const R = Math.max(0.25, meta.canopyM / 2);
  const lines: string[] = [];
  const add = (code: number, val: string | number) => {
    lines.push(String(code), String(val));
  };

  add(0, "SECTION"); add(2, "HEADER");
  add(9, "$INSUNITS"); add(70, 6); // Meters
  add(0, "ENDSEC");

  add(0, "SECTION"); add(2, "ENTITIES");

  const ch = Math.min(0.4, R * 0.2);
  add(0, "LINE"); add(8, "0"); add(62, 2);
  add(10, (-ch).toFixed(4)); add(20, "0.0"); add(30, "0.0");
  add(11, ch.toFixed(4)); add(21, "0.0"); add(31, "0.0");

  add(0, "LINE"); add(8, "0"); add(62, 2);
  add(10, "0.0"); add(20, (-ch).toFixed(4)); add(30, "0.0");
  add(11, "0.0"); add(21, ch.toFixed(4)); add(31, "0.0");

  add(0, "CIRCLE"); add(8, layer); add(62, 3);
  add(10, "0.0"); add(20, "0.0"); add(30, "0.0"); add(40, R.toFixed(4));

  if (meta.kind === "palm") {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      add(0, "LINE"); add(8, layer); add(62, 3);
      add(10, "0.0"); add(20, "0.0"); add(30, "0.0");
      add(11, (Math.cos(a) * R).toFixed(4));
      add(21, (Math.sin(a) * R).toFixed(4));
      add(31, "0.0");
    }
  } else {
    const rand = seededRandom(hashCode(s.slug || s.scientificName));
    const segs = 24;
    add(0, "POLYLINE"); add(8, layer); add(62, 3); add(66, 1); add(70, 1);
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const r = R * (i % 2 === 0 ? 1.0 : 0.88 + rand() * 0.08);
      add(0, "VERTEX"); add(8, layer);
      add(10, (Math.cos(a) * r).toFixed(4));
      add(20, (Math.sin(a) * r).toFixed(4));
      add(30, "0.0");
    }
    add(0, "SEQEND");
  }

  add(0, "TEXT"); add(8, "L-PLNT-TEXT"); add(62, 7);
  add(10, "0.0"); add(20, (-R - 0.35).toFixed(4)); add(30, "0.0");
  add(40, Math.max(0.2, R * 0.14).toFixed(3));
  add(1, `${meta.cadCode} (${s.scientificName})`);

  add(0, "ENDSEC");
  add(0, "EOF");
  return lines.join("\r\n");
}
