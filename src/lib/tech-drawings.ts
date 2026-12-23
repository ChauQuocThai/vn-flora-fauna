// Technical Landscape Construction Cross-Section SVG & AutoCAD R12 (.DXF) Generator
import type { TechDetail } from "@/data/tech-details";

type Palette = {
  bg: string;
  grid: string;
  stroke: string;
  concrete: string;
  concreteFill: string;
  stone: string;
  stoneFill: string;
  soil: string;
  soilFill: string;
  gravel: string;
  gravelFill: string;
  water: string;
  waterFill: string;
  green: string;
  greenLight: string;
  wood: string;
  woodFill: string;
  accent: string;
  dim: string;
  calloutBg: string;
  calloutTxt: string;
  wp: string;
};

function getPalette(dark: boolean): Palette {
  return dark
    ? {
        bg: "#0D1310",
        grid: "rgba(255,255,255,0.05)",
        stroke: "#E2E8F0",
        concrete: "#64748B",
        concreteFill: "rgba(100,116,139,0.28)",
        stone: "#CBD5E1",
        stoneFill: "rgba(203,213,225,0.22)",
        soil: "#A16207",
        soilFill: "rgba(161,98,7,0.22)",
        gravel: "#94A3B8",
        gravelFill: "rgba(148,163,184,0.18)",
        water: "#38BDF8",
        waterFill: "rgba(56,189,248,0.26)",
        green: "#10B981",
        greenLight: "#34D399",
        wood: "#D97706",
        woodFill: "rgba(217,119,6,0.28)",
        accent: "#FACC15",
        dim: "#94A3B8",
        calloutBg: "#10B981",
        calloutTxt: "#062016",
        wp: "#F43F5E",
      }
    : {
        bg: "#FFFFFF",
        grid: "rgba(15,23,42,0.06)",
        stroke: "#0F172A",
        concrete: "#475569",
        concreteFill: "#E2E8F0",
        stone: "#334155",
        stoneFill: "#CBD5E1",
        soil: "#854D0E",
        soilFill: "#FEF3C7",
        gravel: "#64748B",
        gravelFill: "#F1F5F9",
        water: "#0284C7",
        waterFill: "#BAE6FD",
        green: "#059669",
        greenLight: "#10B981",
        wood: "#B45309",
        woodFill: "#FDE68A",
        accent: "#D97706",
        dim: "#475569",
        calloutBg: "#0F172A",
        calloutTxt: "#FFFFFF",
        wp: "#E11D48",
      };
}

function callout(x1: number, y1: number, x2: number, y2: number, num: number, p: Palette) {
  return `
    <g>
      <circle cx="${x1}" cy="${y1}" r="2.2" fill="${p.accent}" />
      <polyline points="${x1},${y1} ${x2},${y2}" fill="none" stroke="${p.accent}" stroke-width="0.9" />
      <circle cx="${x2}" cy="${y2}" r="8.5" fill="${p.calloutBg}" stroke="${p.stroke}" stroke-width="0.8" />
      <text x="${x2}" y="${y2 + 3.2}" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="${p.calloutTxt}">${num}</text>
    </g>
  `;
}

function dimV(x: number, y1: number, y2: number, label: string, p: Palette) {
  const mid = (y1 + y2) / 2;
  return `
    <g stroke="${p.dim}" stroke-width="0.8" fill="${p.dim}" font-family="monospace" font-size="8.5">
      <line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" />
      <line x1="${x - 4}" y1="${y1}" x2="${x + 4}" y2="${y1}" />
      <line x1="${x - 4}" y1="${y2}" x2="${x + 4}" y2="${y2}" />
      <text x="${x - 5}" y="${mid + 3}" text-anchor="end" stroke="none">${label}</text>
    </g>
  `;
}

function dimH(x1: number, x2: number, y: number, label: string, p: Palette) {
  const mid = (x1 + x2) / 2;
  return `
    <g stroke="${p.dim}" stroke-width="0.8" fill="${p.dim}" font-family="monospace" font-size="8.5">
      <line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" />
      <line x1="${x1}" y1="${y - 4}" x2="${x1}" y2="${y + 4}" />
      <line x1="${x2}" y1="${y - 4}" x2="${x2}" y2="${y + 4}" />
      <text x="${mid}" y="${y - 4}" text-anchor="middle" stroke="none">${label}</text>
    </g>
  `;
}

export function renderSectionSvg(detail: TechDetail, options: { dark?: boolean } = {}): string {
  const dark = options.dark !== false;
  const p = getPalette(dark);
  const t = detail.drawingType || "paving-pedestrian";
  const uid = `${detail.id}-${dark ? "d" : "l"}`;

  const defs = `
    <defs>
      <pattern id="pat-conc-${uid}" width="14" height="14" patternUnits="userSpaceOnUse">
        <rect width="14" height="14" fill="${p.concreteFill}" />
        <polygon points="3,3 6,2 5,5" fill="${p.concrete}" opacity="0.65" />
        <circle cx="11" cy="10" r="1" fill="${p.concrete}" opacity="0.65" />
        <line x1="0" y1="14" x2="14" y2="0" stroke="${p.concrete}" stroke-width="0.4" opacity="0.35" />
      </pattern>
      <pattern id="pat-gravel-${uid}" width="12" height="10" patternUnits="userSpaceOnUse">
        <rect width="12" height="10" fill="${p.gravelFill}" />
        <circle cx="3" cy="3" r="1.5" fill="none" stroke="${p.gravel}" stroke-width="0.7" />
        <circle cx="9" cy="7" r="1.7" fill="none" stroke="${p.gravel}" stroke-width="0.7" />
      </pattern>
      <pattern id="pat-soil-${uid}" width="16" height="10" patternUnits="userSpaceOnUse">
        <rect width="16" height="10" fill="${p.soilFill}" />
        <line x1="2" y1="3" x2="6" y2="3" stroke="${p.soil}" stroke-width="0.7" opacity="0.7" />
        <line x1="9" y1="7" x2="14" y2="7" stroke="${p.soil}" stroke-width="0.7" opacity="0.7" />
      </pattern>
    </defs>
  `;
  const cFill = `url(#pat-conc-${uid})`;
  const gFill = `url(#pat-gravel-${uid})`;
  const sFill = `url(#pat-soil-${uid})`;
  let body = "";

  if (t === "tree-pit") {
    body = `
      <rect x="20" y="135" width="320" height="95" fill="${sFill}" opacity="0.45" />
      <line x1="20" y1="135" x2="340" y2="135" stroke="${p.green}" stroke-width="1.8" />
      <polygon points="105,135 255,135 245,215 115,215" fill="${sFill}" stroke="${p.stroke}" stroke-width="1.1" />
      <polygon points="117,197 243,197 245,215 115,215" fill="${gFill}" stroke="${p.gravel}" stroke-width="0.9" />
      <line x1="116" y1="197" x2="244" y2="197" stroke="${p.wp}" stroke-width="1.6" stroke-dasharray="5 3" />
      <path d="M 148 134 L 212 134 L 204 185 L 156 185 Z" fill="${p.soilFill}" stroke="${p.soil}" stroke-width="1.3" />
      <path d="M 118 135 Q 130 127 148 133 L 212 133 Q 230 127 242 135 Z" fill="${p.woodFill}" stroke="${p.wood}" stroke-width="1" />
      <path d="M 176 134 L 177 52 L 183 52 L 184 134 Z" fill="${p.wood}" />
      <ellipse cx="180" cy="48" rx="46" ry="24" fill="none" stroke="${p.green}" stroke-width="1.6" stroke-dasharray="6 3" />
      <line x1="176" y1="78" x2="122" y2="155" stroke="${p.stone}" stroke-width="2.4" />
      <line x1="184" y1="78" x2="238" y2="155" stroke="${p.stone}" stroke-width="2.4" />
      <rect x="172" y="74" width="16" height="7" rx="2" fill="${p.accent}" />
      <rect x="216" y="128" width="6" height="62" fill="none" stroke="${p.water}" stroke-width="1.2" />
      ${dimH(105, 255, 228, "1200–1500mm", p)}
      ${dimV(94, 135, 215, "1000", p)}
      ${callout(146, 108, 66, 72, 1, p)}
      ${callout(134, 132, 66, 108, 2, p)}
      ${callout(180, 162, 294, 118, 3, p)}
      ${callout(134, 168, 294, 152, 4, p)}
      ${callout(236, 197, 294, 184, 5, p)}
      ${callout(224, 208, 294, 212, 6, p)}
    `;
  } else if (t === "roof-garden") {
    body = `
      <rect x="28" y="54" width="24" height="162" fill="${cFill}" stroke="${p.stroke}" stroke-width="1.3" />
      <polygon points="52,186 330,192 330,216 52,216" fill="${cFill}" stroke="${p.stroke}" stroke-width="1.3" />
      <polyline points="52,88 52,184 330,190" fill="none" stroke="${p.wp}" stroke-width="2.4" />
      <polygon points="54,174 330,180 330,189 54,183" fill="${p.stoneFill}" stroke="${p.stone}" stroke-width="0.9" />
      <rect x="54" y="156" width="276" height="17" fill="none" stroke="${p.water}" stroke-width="1.3" />
      ${Array.from({ length: 18 }, (_, i) => `<rect x="${60 + i * 15}" y="159" width="9" height="11" fill="none" stroke="${p.water}" stroke-width="0.8" />`).join("")}
      <line x1="54" y1="155" x2="330" y2="155" stroke="${p.accent}" stroke-width="1.6" stroke-dasharray="5 3" />
      <rect x="54" y="142" width="276" height="13" fill="${gFill}" stroke="${p.gravel}" stroke-width="0.8" />
      <rect x="54" y="88" width="276" height="54" fill="${sFill}" stroke="${p.soil}" stroke-width="1" />
      <path d="M 54 88 Q 110 82 170 88 T 330 88" fill="none" stroke="${p.green}" stroke-width="2.2" />
      <circle cx="140" cy="68" r="19" fill="none" stroke="${p.greenLight}" stroke-width="1.6" />
      <circle cx="176" cy="74" r="14" fill="none" stroke="${p.green}" stroke-width="1.4" />
      <text x="190" y="208" text-anchor="middle" font-family="monospace" font-size="8.5" fill="${p.dim}">DỐC SÀN 1.5% – 2.0% →</text>
      ${dimV(336, 88, 142, "450", p)}
      ${callout(156, 68, 250, 48, 1, p)}
      ${callout(195, 112, 278, 76, 2, p)}
      ${callout(220, 148, 294, 108, 3, p)}
      ${callout(120, 155, 86, 52, 4, p)}
      ${callout(180, 165, 294, 136, 5, p)}
      ${callout(105, 179, 86, 120, 6, p)}
      ${callout(52, 125, 20, 125, 7, p)}
      ${callout(120, 202, 86, 224, 8, p)}
    `;
  } else if (t === "tree-grate") {
    body = `
      <rect x="20" y="102" width="80" height="16" fill="${p.stoneFill}" stroke="${p.stroke}" stroke-width="1.1" />
      <rect x="260" y="102" width="80" height="16" fill="${p.stoneFill}" stroke="${p.stroke}" stroke-width="1.1" />
      <rect x="20" y="118" width="80" height="28" fill="${cFill}" stroke="${p.concrete}" stroke-width="1" />
      <rect x="260" y="118" width="80" height="28" fill="${cFill}" stroke="${p.concrete}" stroke-width="1" />
      <rect x="94" y="102" width="14" height="58" fill="${cFill}" stroke="${p.stroke}" stroke-width="1.2" />
      <rect x="252" y="102" width="14" height="58" fill="${cFill}" stroke="${p.stroke}" stroke-width="1.2" />
      <rect x="108" y="102" width="144" height="8" fill="${p.accent}" opacity="0.8" stroke="${p.stroke}" stroke-width="1" />
      <rect x="108" y="116" width="144" height="16" fill="${gFill}" stroke="${p.gravel}" stroke-width="0.9" />
      <rect x="108" y="132" width="144" height="82" fill="${sFill}" />
      <line x1="108" y1="114" x2="108" y2="205" stroke="${p.wp}" stroke-width="2.6" />
      <line x1="252" y1="114" x2="252" y2="205" stroke="${p.wp}" stroke-width="2.6" />
      <rect x="172" y="34" width="16" height="98" fill="${p.wood}" />
      <path d="M 164 132 Q 180 146 196 132" fill="none" stroke="${p.wood}" stroke-width="1.5" />
      ${dimH(108, 252, 86, "1500mm", p)}
      ${dimV(90, 114, 205, "600", p)}
      ${callout(146, 106, 62, 62, 1, p)}
      ${callout(101, 118, 62, 92, 2, p)}
      ${callout(215, 124, 300, 74, 3, p)}
      ${callout(252, 175, 300, 168, 4, p)}
      ${callout(180, 180, 300, 202, 5, p)}
    `;
  } else if (t === "paving-pedestrian" || t === "paving-vehicular") {
    const isVeh = t === "paving-vehicular";
    body = `
      <rect x="44" y="64" width="256" height="${isVeh ? 26 : 16}" fill="${p.stoneFill}" stroke="${p.stroke}" stroke-width="1.3" />
      ${Array.from({ length: isVeh ? 9 : 4 }, (_, i) => `<line x1="${44 + (i + 1) * (256 / (isVeh ? 10 : 5))}" y1="64" x2="${44 + (i + 1) * (256 / (isVeh ? 10 : 5))}" y2="${isVeh ? 90 : 80}" stroke="${p.stroke}" stroke-width="0.9" />`).join("")}
      <rect x="44" y="${isVeh ? 90 : 80}" width="256" height="16" fill="${gFill}" stroke="${p.gravel}" stroke-width="1" />
      <rect x="44" y="${isVeh ? 106 : 96}" width="256" height="${isVeh ? 44 : 34}" fill="${cFill}" stroke="${p.stroke}" stroke-width="1.2" />
      ${isVeh ? `<line x1="50" y1="128" x2="294" y2="128" stroke="${p.wp}" stroke-width="1.4" stroke-dasharray="8 4" />` : ""}
      <rect x="44" y="${isVeh ? 150 : 130}" width="256" height="36" fill="${gFill}" stroke="${p.concrete}" stroke-width="1" />
      <rect x="44" y="${isVeh ? 186 : 166}" width="256" height="34" fill="${sFill}" stroke="${p.soil}" stroke-width="0.9" />
      <text x="172" y="54" text-anchor="middle" font-family="monospace" font-size="8.5" fill="${p.green}">DỐC THOÁT NƯỚC 1.5% – 2.0% →</text>
      ${dimV(38, 64, isVeh ? 90 : 80, isVeh ? "80" : "30", p)}
      ${dimV(38, isVeh ? 106 : 96, isVeh ? 150 : 130, isVeh ? "160" : "100", p)}
      ${dimV(38, isVeh ? 150 : 130, isVeh ? 186 : 166, isVeh ? "150" : "100", p)}
      ${callout(240, 72, 326, 66, 1, p)}
      ${callout(240, isVeh ? 98 : 88, 326, 96, 2, p)}
      ${callout(240, isVeh ? 128 : 112, 326, 128, 3, p)}
      ${callout(240, isVeh ? 168 : 148, 326, 162, 4, p)}
      ${callout(240, isVeh ? 202 : 184, 326, 198, 5, p)}
    `;
  } else if (t === "slot-drain" || t === "grated-drain") {
    const isSlot = t === "slot-drain";
    body = `
      <rect x="20" y="76" width="138" height="18" fill="${p.stoneFill}" stroke="${p.stroke}" stroke-width="1.2" />
      <rect x="${isSlot ? 174 : 212}" y="76" width="${isSlot ? 166 : 128}" height="18" fill="${p.stoneFill}" stroke="${p.stroke}" stroke-width="1.2" />
      <path d="M 112 94 L 112 204 L 248 204 L 248 94 L 222 94 L 222 178 L 138 178 L 138 94 Z" fill="${cFill}" stroke="${p.stroke}" stroke-width="1.3" />
      <rect x="139" y="150" width="82" height="27" fill="${p.waterFill}" stroke="${p.water}" stroke-width="1" />
      <rect x="102" y="204" width="156" height="18" fill="${gFill}" stroke="${p.concrete}" stroke-width="1" />
      ${
        isSlot
          ? `<polyline points="154,76 158,76 158,108 138,108" fill="none" stroke="${p.accent}" stroke-width="2.4" />
             <polyline points="178,76 174,76 174,108 222,108" fill="none" stroke="${p.accent}" stroke-width="2.4" />
             ${dimH(158, 174, 62, "18mm", p)}`
          : `<rect x="158" y="76" width="54" height="12" fill="${p.accent}" opacity="0.85" stroke="${p.stroke}" stroke-width="1.1" />
             ${dimH(158, 212, 62, "250mm", p)}`
      }
      ${callout(166, 82, 74, 52, 1, p)}
      ${callout(86, 85, 74, 128, 2, p)}
      ${callout(234, 146, 304, 142, 3, p)}
      ${callout(226, 212, 304, 206, 4, p)}
    `;
  } else if (t === "french-drain") {
    body = `
      <rect x="20" y="72" width="320" height="36" fill="${sFill}" />
      <line x1="20" y1="72" x2="340" y2="72" stroke="${p.green}" stroke-width="2.4" />
      <rect x="115" y="108" width="130" height="98" fill="${gFill}" stroke="${p.wp}" stroke-width="2" stroke-dasharray="6 3" />
      <circle cx="180" cy="172" r="22" fill="${p.bg}" stroke="${p.water}" stroke-width="2.6" />
      <circle cx="180" cy="172" r="17" fill="${p.waterFill}" opacity="0.5" />
      <circle cx="166" cy="158" r="2.2" fill="${p.accent}" />
      <circle cx="180" cy="152" r="2.2" fill="${p.accent}" />
      <circle cx="194" cy="158" r="2.2" fill="${p.accent}" />
      <path d="M 155 86 L 155 104 M 180 86 L 180 104 M 205 86 L 205 104" stroke="${p.water}" stroke-width="1.2" />
      ${dimH(115, 245, 222, "400mm", p)}
      ${dimV(100, 72, 206, "600", p)}
      ${callout(82, 86, 56, 50, 1, p)}
      ${callout(245, 126, 302, 114, 2, p)}
      ${callout(214, 142, 302, 148, 3, p)}
      ${callout(194, 178, 302, 184, 4, p)}
    `;
  } else if (t === "infinity-pond" || t === "bio-edge-pond") {
    const isBio = t === "bio-edge-pond";
    body = isBio
      ? `
        <rect x="150" y="96" width="190" height="106" fill="${p.waterFill}" />
        <line x1="150" y1="96" x2="340" y2="96" stroke="${p.water}" stroke-width="2" />
        <polygon points="20,76 120,76 178,128 242,128 292,202 340,202 340,224 20,224" fill="${sFill}" stroke="${p.soil}" stroke-width="1" />
        <polyline points="56,96 56,82 118,82 178,134 242,134 292,208 340,208" fill="none" stroke="${p.wp}" stroke-width="2.4" />
        <ellipse cx="136" cy="92" rx="18" ry="12" fill="${p.stoneFill}" stroke="${p.stroke}" stroke-width="1.2" />
        <ellipse cx="164" cy="112" rx="15" ry="10" fill="${p.stoneFill}" stroke="${p.stroke}" stroke-width="1.2" />
        <line x1="200" y1="128" x2="195" y2="58" stroke="${p.green}" stroke-width="2" />
        <line x1="212" y1="128" x2="214" y2="50" stroke="${p.greenLight}" stroke-width="2" />
        <line x1="224" y1="128" x2="230" y2="62" stroke="${p.green}" stroke-width="2" />
        ${callout(146, 92, 82, 48, 1, p)}
        ${callout(212, 82, 276, 52, 2, p)}
        ${callout(194, 134, 294, 118, 3, p)}
        ${callout(56, 94, 34, 130, 4, p)}
        ${callout(268, 180, 140, 186, 5, p)}
      `
      : `
        <rect x="20" y="76" width="166" height="104" fill="${p.waterFill}" />
        <line x1="20" y1="76" x2="192" y2="76" stroke="${p.water}" stroke-width="2.2" />
        <path d="M 192 76 Q 214 76 218 118 L 218 148" fill="none" stroke="${p.water}" stroke-width="2.6" />
        <path d="M 20 180 L 184 180 L 184 78 L 208 78 L 208 156 L 266 156 L 266 94 L 290 94 L 290 212 L 20 212 Z" fill="${cFill}" stroke="${p.stroke}" stroke-width="1.3" />
        <polyline points="20,178 182,178 182,82" fill="none" stroke="${p.wp}" stroke-width="2" />
        <polygon points="180,76 210,76 208,85 180,85" fill="${p.stoneFill}" stroke="${p.stroke}" stroke-width="1.1" />
        <rect x="210" y="108" width="54" height="18" fill="${gFill}" stroke="${p.gravel}" stroke-width="0.9" />
        <rect x="210" y="130" width="54" height="25" fill="${p.waterFill}" opacity="0.7" />
        <circle cx="88" cy="186" r="7" fill="none" stroke="${p.accent}" stroke-width="1.6" />
        ${callout(194, 78, 136, 44, 1, p)}
        ${callout(236, 116, 306, 70, 2, p)}
        ${callout(120, 128, 66, 118, 3, p)}
        ${callout(182, 130, 136, 138, 4, p)}
        ${callout(248, 186, 314, 178, 5, p)}
        ${callout(88, 186, 88, 224, 6, p)}
      `;
  } else if (t === "light-pole" || t === "inground-light") {
    const isPole = t === "light-pole";
    body = isPole
      ? `
        <rect x="20" y="114" width="320" height="110" fill="${sFill}" opacity="0.45" />
        <line x1="20" y1="114" x2="340" y2="114" stroke="${p.green}" stroke-width="2" />
        <rect x="166" y="34" width="28" height="80" rx="3" fill="${p.stoneFill}" stroke="${p.stroke}" stroke-width="1.3" />
        <rect x="168" y="42" width="24" height="12" fill="${p.accent}" opacity="0.85" />
        <rect x="156" y="109" width="48" height="5" fill="${p.stroke}" />
        <rect x="136" y="114" width="88" height="92" fill="${cFill}" stroke="${p.stroke}" stroke-width="1.3" />
        <path d="M 164 109 L 164 148 L 158 148 M 196 109 L 196 148 L 202 148" fill="none" stroke="${p.accent}" stroke-width="1.6" />
        <path d="M 180 114 L 180 172 Q 180 184 198 184 L 330 184" fill="none" stroke="${p.water}" stroke-width="3" />
        <line x1="234" y1="154" x2="330" y2="154" stroke="${p.accent}" stroke-width="2.2" stroke-dasharray="8 4" />
        ${dimH(136, 224, 218, "400–600mm", p)}
        ${dimV(124, 114, 206, "600", p)}
        ${callout(180, 62, 92, 54, 1, p)}
        ${callout(152, 148, 86, 152, 2, p)}
        ${callout(274, 154, 294, 92, 3, p)}
        ${callout(274, 184, 304, 208, 4, p)}
      `
      : `
        <rect x="20" y="92" width="320" height="18" fill="${p.stoneFill}" stroke="${p.stroke}" stroke-width="1.1" />
        <rect x="20" y="110" width="320" height="114" fill="${sFill}" opacity="0.4" />
        <rect x="148" y="92" width="64" height="54" fill="${p.bg}" stroke="${p.stroke}" stroke-width="1.6" />
        <rect x="142" y="88" width="76" height="6" fill="${p.accent}" stroke="${p.stroke}" stroke-width="1" />
        <polygon points="154,88 124,26 236,26 206,88" fill="${p.accent}" opacity="0.16" />
        <rect x="132" y="110" width="16" height="36" fill="${cFill}" stroke="${p.concrete}" stroke-width="1" />
        <rect x="212" y="110" width="16" height="36" fill="${cFill}" stroke="${p.concrete}" stroke-width="1" />
        <rect x="128" y="146" width="104" height="62" fill="${gFill}" stroke="${p.wp}" stroke-width="1.5" stroke-dasharray="5 3" />
        <path d="M 180 146 L 180 176 L 260 176" fill="none" stroke="${p.water}" stroke-width="2" />
        <rect x="242" y="168" width="28" height="16" rx="3" fill="${p.waterFill}" stroke="${p.water}" stroke-width="1.3" />
        ${dimV(114, 146, 208, "250", p)}
        ${callout(180, 90, 80, 56, 1, p)}
        ${callout(256, 176, 308, 144, 2, p)}
        ${callout(140, 128, 76, 134, 3, p)}
        ${callout(180, 192, 308, 194, 4, p)}
      `;
  } else if (t === "bench-detail") {
    body = `
      <rect x="20" y="182" width="320" height="28" fill="${cFill}" stroke="${p.stroke}" stroke-width="1.1" />
      <rect x="108" y="164" width="144" height="18" fill="${p.concreteFill}" stroke="${p.stroke}" stroke-width="1.1" />
      <circle cx="104" cy="166" r="4" fill="${p.accent}" />
      <circle cx="256" cy="166" r="4" fill="${p.accent}" />
      <rect x="86" y="88" width="188" height="76" rx="3" fill="${cFill}" stroke="${p.stroke}" stroke-width="1.4" />
      <rect x="92" y="78" width="176" height="10" fill="${p.stone}" />
      ${Array.from({ length: 6 }, (_, i) => `<rect x="${90 + i * 31}" y="62" width="25" height="16" rx="2" fill="${p.woodFill}" stroke="${p.wood}" stroke-width="1.2" />`).join("")}
      ${dimH(86, 274, 46, "480mm", p)}
      ${dimV(68, 62, 182, "450", p)}
      ${callout(152, 68, 46, 44, 1, p)}
      ${callout(260, 82, 314, 72, 2, p)}
      ${callout(236, 126, 314, 122, 3, p)}
      ${callout(256, 168, 314, 164, 4, p)}
      ${callout(180, 196, 314, 204, 5, p)}
    `;
  } else if (t === "raised-planter") {
    body = `
      <rect x="20" y="184" width="320" height="24" fill="${cFill}" stroke="${p.stroke}" stroke-width="1.1" />
      <rect x="56" y="74" width="24" height="110" fill="${cFill}" stroke="${p.stroke}" stroke-width="1.3" />
      <rect x="280" y="74" width="24" height="110" fill="${cFill}" stroke="${p.stroke}" stroke-width="1.3" />
      <rect x="48" y="62" width="36" height="12" fill="${p.stoneFill}" stroke="${p.stroke}" stroke-width="1.1" />
      <rect x="276" y="62" width="36" height="12" fill="${p.stoneFill}" stroke="${p.stroke}" stroke-width="1.1" />
      <rect x="48" y="74" width="8" height="110" fill="${p.stoneFill}" stroke="${p.stroke}" stroke-width="0.9" />
      <polyline points="80,74 80,182 280,182 280,74" fill="none" stroke="${p.wp}" stroke-width="2.2" />
      <rect x="82" y="154" width="196" height="26" fill="${gFill}" stroke="${p.gravel}" stroke-width="0.9" />
      <line x1="82" y1="153" x2="278" y2="153" stroke="${p.accent}" stroke-width="1.5" stroke-dasharray="5 3" />
      <rect x="82" y="88" width="196" height="65" fill="${sFill}" />
      <circle cx="150" cy="68" r="19" fill="none" stroke="${p.green}" stroke-width="1.8" />
      <circle cx="205" cy="70" r="17" fill="none" stroke="${p.greenLight}" stroke-width="1.6" />
      <line x1="40" y1="170" x2="96" y2="170" stroke="${p.water}" stroke-width="4.5" />
      ${dimV(324, 62, 184, "550", p)}
      ${callout(64, 68, 28, 48, 1, p)}
      ${callout(80, 114, 28, 114, 2, p)}
      ${callout(180, 118, 240, 44, 3, p)}
      ${callout(180, 166, 326, 146, 4, p)}
      ${callout(52, 170, 28, 168, 5, p)}
    `;
  } else if (t === "stepping-stones") {
    body = `
      <rect x="20" y="128" width="320" height="72" fill="${sFill}" opacity="0.55" />
      <line x1="20" y1="128" x2="340" y2="128" stroke="${p.green}" stroke-width="2.2" />
      ${[74, 204]
        .map(
          (x) => `
          <rect x="${x}" y="114" width="84" height="14" rx="2" fill="${p.stoneFill}" stroke="${p.stroke}" stroke-width="1.3" />
          <rect x="${x}" y="128" width="84" height="12" fill="${cFill}" stroke="${p.concrete}" stroke-width="0.9" />
          <rect x="${x - 6}" y="140" width="96" height="22" fill="${gFill}" stroke="${p.gravel}" stroke-width="0.9" />
        `,
        )
        .join("")}
      ${dimH(116, 246, 94, "600–650mm (Tim-Tim)", p)}
      ${callout(116, 120, 56, 68, 1, p)}
      ${callout(158, 134, 180, 74, 2, p)}
      ${callout(158, 152, 180, 192, 3, p)}
      ${callout(308, 128, 326, 86, 4, p)}
    `;
  } else if (t === "bioswale") {
    body = `
      <polygon points="20,76 74,76 132,126 228,126 286,76 340,76 340,218 20,218" fill="${sFill}" opacity="0.45" />
      <polyline points="20,76 74,76 132,126 228,126 286,76 340,76" fill="none" stroke="${p.green}" stroke-width="2.2" />
      <line x1="98" y1="98" x2="262" y2="98" stroke="${p.water}" stroke-width="1.4" stroke-dasharray="5 3" />
      <polygon points="98,98 262,98 228,126 132,126" fill="${p.waterFill}" opacity="0.45" />
      <rect x="120" y="126" width="120" height="46" fill="${sFill}" stroke="${p.soil}" stroke-width="1" />
      <rect x="120" y="172" width="120" height="34" fill="${gFill}" stroke="${p.wp}" stroke-width="1.5" stroke-dasharray="5 3" />
      <circle cx="180" cy="189" r="10" fill="${p.bg}" stroke="${p.water}" stroke-width="2" />
      <line x1="166" y1="126" x2="160" y2="62" stroke="${p.greenLight}" stroke-width="2" />
      <line x1="180" y1="126" x2="180" y2="54" stroke="${p.green}" stroke-width="2.2" />
      <line x1="194" y1="126" x2="200" y2="64" stroke="${p.greenLight}" stroke-width="2" />
      ${callout(180, 74, 240, 44, 1, p)}
      ${callout(140, 124, 72, 112, 2, p)}
      ${callout(224, 148, 294, 142, 3, p)}
      ${callout(192, 189, 294, 188, 4, p)}
    `;
  } else if (t === "retaining-wall") {
    body = `
      <polygon points="154,64 340,64 340,186 154,186" fill="${sFill}" opacity="0.65" />
      <line x1="154" y1="64" x2="340" y2="64" stroke="${p.green}" stroke-width="2" />
      <rect x="20" y="156" width="110" height="60" fill="${sFill}" opacity="0.45" />
      <line x1="20" y1="156" x2="130" y2="156" stroke="${p.green}" stroke-width="1.8" />
      <polygon points="130,54 154,54 154,184 236,184 236,208 102,208 102,184 130,184" fill="${cFill}" stroke="${p.stroke}" stroke-width="1.4" />
      <rect x="124" y="46" width="36" height="8" fill="${p.stoneFill}" stroke="${p.stroke}" stroke-width="1" />
      <rect x="154" y="72" width="34" height="112" fill="${gFill}" stroke="${p.wp}" stroke-width="1.5" stroke-dasharray="5 3" />
      <line x1="124" y1="142" x2="162" y2="138" stroke="${p.water}" stroke-width="4" />
      <circle cx="171" cy="172" r="8" fill="${p.bg}" stroke="${p.water}" stroke-width="2" />
      ${dimV(86, 54, 184, "1200", p)}
      ${callout(138, 50, 74, 42, 1, p)}
      ${callout(142, 114, 74, 110, 2, p)}
      ${callout(126, 142, 74, 144, 3, p)}
      ${callout(172, 128, 260, 122, 4, p)}
    `;
  } else {
    const layers = detail.layers || [];
    const topY = 44;
    const totalH = 152;
    const stepH = Math.max(20, Math.floor(totalH / Math.max(1, layers.length)));
    const fills = [p.stoneFill, p.woodFill, cFill, gFill, sFill, p.waterFill];
    body = layers
      .map((ly, i) => {
        const y = topY + i * stepH;
        const h = stepH - 2;
        const f = fills[i % fills.length];
        return `
          <rect x="52" y="${y}" width="212" height="${h}" fill="${f}" stroke="${p.stroke}" stroke-width="1.1" />
          <text x="62" y="${y + h / 2 + 3.5}" font-family="sans-serif" font-size="9" font-weight="600" fill="${p.stroke}">${ly.thickness || ""}</text>
          ${callout(250, y + h / 2, 304, y + h / 2, ly.no, p)}
        `;
      })
      .join("");
    body += `<text x="158" y="34" text-anchor="middle" font-family="monospace" font-size="9" fill="${p.green}">CẤU TẠO CÁC LỚP (${detail.code})</text>`;
  }

  return `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bản vẽ cấu tạo ${detail.title}">
    ${defs}
    <rect width="360" height="240" fill="${p.bg}" />
    <g stroke="${p.grid}" stroke-width="0.6">
      <line x1="0" y1="60" x2="360" y2="60" /><line x1="0" y1="120" x2="360" y2="120" /><line x1="0" y1="180" x2="360" y2="180" />
      <line x1="90" y1="0" x2="90" y2="240" /><line x1="180" y1="0" x2="180" y2="240" /><line x1="270" y1="0" x2="270" y2="240" />
    </g>
    ${body}
    <text x="12" y="18" font-family="monospace" font-size="9" fill="${p.dim}">${detail.code} · SCALE ${detail.scale || "1:10"} · SECTION</text>
  </svg>`;
}

export function generateDetailDxf(detail: TechDetail): string {
  const lines: string[] = [];
  const add = (c: number, v: string | number) => {
    lines.push(String(c), String(v));
  };

  add(0, "SECTION"); add(2, "HEADER");
  add(9, "$INSUNITS"); add(70, 4); // Millimeters
  add(0, "ENDSEC");

  add(0, "SECTION"); add(2, "ENTITIES");

  add(0, "TEXT"); add(8, "L-DETL-TEXT"); add(62, 3);
  add(10, "0"); add(20, "1150"); add(30, "0");
  add(40, "55"); add(1, `${detail.code} - ${detail.titleEn || detail.title}`);

  const layers = detail.layers || [];
  let curY = 1000;
  const layerH = 140;
  const width = 1200;

  layers.forEach((ly, idx) => {
    const yTop = curY;
    const yBot = curY - layerH;
    const color = (idx % 6) + 1;

    add(0, "POLYLINE"); add(8, "L-DETL-SECT"); add(62, color); add(66, 1); add(70, 1);
    [
      [0, yTop],
      [width, yTop],
      [width, yBot],
      [0, yBot],
    ].forEach(([x, y]) => {
      add(0, "VERTEX"); add(8, "L-DETL-SECT"); add(10, x); add(20, y); add(30, "0");
    });
    add(0, "SEQEND");

    const yMid = (yTop + yBot) / 2;
    add(0, "LINE"); add(8, "L-DETL-DIMS"); add(62, 2);
    add(10, width); add(20, yMid); add(30, "0");
    add(11, width + 180); add(21, yMid); add(31, "0");

    add(0, "TEXT"); add(8, "L-DETL-TEXT"); add(62, 7);
    add(10, width + 200); add(20, yMid - 14); add(30, "0");
    add(40, "28"); add(1, `${ly.no}. ${ly.name} (${ly.thickness || ""})`);

    curY = yBot;
  });

  add(0, "ENDSEC");
  add(0, "EOF");
  return lines.join("\r\n");
}
