import rawCatalog from "./tvcq-plants.json";
import type { GalleryImage, L, RegionId, Species, TagId } from "@/lib/types";
import type { GrowthRateId, PlantFormId, PlantTraits, SunlightId, WaterId } from "@/lib/traits";

type RawTvcqPlant = {
  id: string;
  slug: string;
  code?: string;
  nameVi: string;
  nameEn?: string;
  scientificName: string;
  family?: string;
  mainCategory?: string;
  subCategory?: string;
  flowerColor?: string;
  leafColor?: string;
  lightCondition?: string;
  waterNeed?: string;
  growthRate?: string;
  plantSafety?: string;
  heightMinMm?: number;
  heightMaxMm?: number;
  spreadMinMm?: number;
  spreadMaxMm?: number;
  sourceCountries?: string;
  origin?: string;
  altNames?: string;
  commonUses?: string;
  primaryDesignRole?: string;
  collectionSource?: string;
  d5Name?: string;
  soil?: string;
  drought?: string;
  salt?: string;
  wind?: string;
  pollution?: string;
  desc?: string;
  viewCount?: number;
  updatedDate?: string;
  imageUrl?: string;
  gallery?: GalleryImage[];
};

const CATEGORY_MAP: Record<string, { group: L; form: PlantFormId; emoji: string; hue: number }> = {
  "BÓNG MÁT": { group: { vi: "Cây bóng mát", en: "Shade tree" }, form: "shade-tree", emoji: "🌳", hue: 138 },
  "CÂY TẦM TRUNG (Tiểu mộc)": { group: { vi: "Cây tầm trung", en: "Medium tree" }, form: "ornamental", emoji: "🌲", hue: 145 },
  "BỤI CAO": { group: { vi: "Cây bụi cao", en: "Tall shrub" }, form: "shrub", emoji: "🌿", hue: 130 },
  "BỤI THẤP": { group: { vi: "Cây bụi thấp", en: "Low shrub" }, form: "shrub", emoji: "🌺", hue: 122 },
  "PHỦ NỀN": { group: { vi: "Cây phủ nền", en: "Groundcover" }, form: "ground-cover", emoji: "☘️", hue: 112 },
  "DÂY LEO": { group: { vi: "Cây dây leo", en: "Climber & vine" }, form: "climber", emoji: "🪴", hue: 150 },
  "THỦY SINH": { group: { vi: "Cây thủy sinh", en: "Aquatic plant" }, form: "aquatic", emoji: "🪷", hue: 185 },
  "NỘI THẤT": { group: { vi: "Cây nội thất", en: "Indoor plant" }, form: "ornamental", emoji: "🪴", hue: 155 },
  "XƯƠNG RỒNG & MỌNG NƯỚC": { group: { vi: "Xương rồng & mọng nước", en: "Cactus & succulent" }, form: "ornamental", emoji: "🌵", hue: 98 },
};

function parseDateIso(raw?: string): string {
  if (!raw) return "2026-11-01";
  const iso = raw.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
  const dmy = raw.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  if (dmy) return `${dmy[3]}-${dmy[2]}-${dmy[1]}`;
  return "2026-11-01";
}

function mapSunlight(raw?: string): SunlightId | undefined {
  if (!raw) return undefined;
  const s = raw.toLowerCase();
  if (s.includes("nắng trực tiếp") || s.includes("full sun")) return "full-sun";
  if (s.includes("bán râm") || s.includes("gián tiếp") || s.includes("partial")) return "semi-shade";
  if (s.includes("râm mát") || s.includes("shade")) return "full-shadow";
  return undefined;
}

function mapWater(raw?: string): WaterId | undefined {
  if (!raw) return undefined;
  const s = raw.toLowerCase();
  if (s.includes("nhiều") || s.includes("moist") || s.includes("high") || s.includes("frequently")) return "lots-of-water";
  if (s.includes("ít") || s.includes("drought") || s.includes("minimal") || s.includes("low")) return "little-water";
  if (s.includes("trung bình") || s.includes("moderate") || s.includes("regular")) return "moderate-water";
  return undefined;
}

function mapGrowthRate(raw?: string): GrowthRateId | undefined {
  if (!raw) return undefined;
  const s = raw.toLowerCase();
  if (s.includes("nhanh") || s.includes("fast")) return "fast";
  if (s.includes("chậm") || s.includes("slow")) return "slow";
  if (s.includes("trung bình") || s.includes("medium") || s.includes("moderate")) return "normal";
  return undefined;
}

function fmtHeight(minMm?: number, maxMm?: number): string {
  if (!minMm && !maxMm) return "";
  const fmt = (mm: number) => (mm >= 1000 ? `${+(mm / 1000).toFixed(1)} m` : `${Math.round(mm)} mm`);
  if (minMm && maxMm && minMm !== maxMm) return `${fmt(minMm)} – ${fmt(maxMm)}`;
  return fmt(maxMm || minMm || 0);
}

export function loadTvcqSpecies(): Species[] {
  const rows = rawCatalog as RawTvcqPlant[];
  return rows.map((p): Species => {
    const catMeta = (p.mainCategory && CATEGORY_MAP[p.mainCategory]) || {
      group: { vi: "Cây cảnh quan", en: "Landscape plant" },
      form: "ornamental" as PlantFormId,
      emoji: "🌿",
      hue: 140,
    };

    const sun = mapSunlight(p.lightCondition);
    const water = mapWater(p.waterNeed);
    const rate = mapGrowthRate(p.growthRate);

    const tags: TagId[] = ["ornamental"];
    if (p.sourceCountries?.includes("VN")) tags.push("native");
    if (p.mainCategory === "BÓNG MÁT") tags.push("street-tree");
    if (p.mainCategory === "THỦY SINH") tags.push("wetland", "water-loving");
    if (p.mainCategory === "XƯƠNG RỒNG & MỌNG NƯỚC") tags.push("drought-tolerant");
    if (sun === "full-sun") tags.push("full-sun");
    if (sun === "semi-shade" || sun === "full-shadow") tags.push("partial-shade");
    if (water === "moderate-water") tags.push("moderate-water");
    if (water === "lots-of-water" && !tags.includes("water-loving")) tags.push("water-loving");
    if (water === "little-water" && !tags.includes("drought-tolerant")) tags.push("drought-tolerant");
    if (p.salt && /cao|high|tốt|good/i.test(p.salt)) tags.push("coastal");

    const traits: PlantTraits = {
      plantForm: [catMeta.form],
      ...(sun ? { sunlight: sun } : {}),
      ...(water ? { water } : {}),
      ...(rate ? { growthRate: rate } : {}),
      ...(p.mainCategory === "NỘI THẤT" ? { growthHabitat: ["indoor"] } : { growthHabitat: ["outdoor"] }),
    };

    const regions: RegionId[] = p.sourceCountries?.includes("VN")
      ? ["dbsh", "dong-nam-bo", "dbscl"]
      : ["dong-nam-bo"];

    const hText = fmtHeight(p.heightMinMm, p.heightMaxMm);
    const spreadText = fmtHeight(p.spreadMinMm, p.spreadMaxMm);

    const summaryViParts = [
      p.desc,
      `${p.nameVi} (${p.scientificName}) thuộc nhóm ${catMeta.group.vi.toLowerCase()}${p.family ? `, họ ${p.family}` : ""}.`,
      hText ? `Chiều cao thiết kế phổ biến: ${hText}${spreadText ? `, đường kính tán ${spreadText}` : ""}.` : "",
      p.lightCondition ? `Điều kiện ánh sáng: ${p.lightCondition}.` : "",
      p.flowerColor ? `Màu hoa: ${p.flowerColor}.` : "",
    ].filter(Boolean);

    const summaryEnParts = [
      `${p.nameEn || p.nameVi} (${p.scientificName}) is categorized as ${catMeta.group.en.toLowerCase()}${p.family ? ` in the ${p.family} family` : ""}.`,
      hText ? `Typical mature height: ${hText}${spreadText ? `, canopy spread ${spreadText}` : ""}.` : "",
      p.lightCondition ? `Light requirement: ${p.lightCondition}.` : "",
    ].filter(Boolean);

    const idVi = [
      p.mainCategory ? `Phân tầng cảnh quan: ${p.mainCategory}.` : "",
      hText ? `Chiều cao: ${hText}.` : "",
      spreadText ? `Đường kính tán: ${spreadText}.` : "",
      p.flowerColor ? `Màu hoa: ${p.flowerColor}.` : "",
      p.leafColor ? `Màu lá: ${p.leafColor}.` : "",
      p.growthRate ? `Tốc độ sinh trưởng: ${p.growthRate}.` : "",
    ]
      .filter(Boolean)
      .join(" ");

    const habVi = [
      p.lightCondition ? `Ánh sáng: ${p.lightCondition}.` : "",
      p.waterNeed ? `Nhu cầu nước: ${p.waterNeed}.` : "",
      p.soil ? `Yêu cầu đất trồng: ${p.soil}.` : "",
      p.origin ? `Nguồn gốc: ${p.origin}.` : "",
      p.sourceCountries ? `Thị trường cung ứng: ${p.sourceCountries}.` : "",
    ]
      .filter(Boolean)
      .join(" ");

    const usesVi = [
      p.commonUses,
      p.primaryDesignRole ? `Vai trò thiết kế chính: ${p.primaryDesignRole}.` : "",
      p.d5Name ? `Thư viện 3D D5 Render: ${p.d5Name}.` : "",
    ]
      .filter(Boolean)
      .join(" ");

    const otherNames = p.altNames
      ? p.altNames
          .split(/[,;]+/)
          .map((x) => x.trim())
          .filter(Boolean)
      : undefined;

    return {
      slug: p.slug,
      kingdom: "flora",
      scientificName: p.scientificName,
      authority: "",
      family: p.family || "Đang cập nhật",
      name: { vi: p.nameVi, en: p.nameEn || p.nameVi },
      otherNames: otherNames?.length ? otherNames : undefined,
      group: catMeta.group,
      tags,
      regions,
      emoji: catMeta.emoji,
      hue: catMeta.hue,
      photo: p.imageUrl
        ? {
            url: p.imageUrl,
            author: p.collectionSource || "Thư Viện Cảnh Quan",
            license: "Reference Catalog",
            page: `https://thuviencanhquan.vn/plants/${p.slug}`,
          }
        : undefined,
      gallery: p.gallery,
      traits,
      landscape: {
        code: p.code,
        mainCategory: p.mainCategory,
        subCategory: p.subCategory,
        flowerColor: p.flowerColor,
        leafColor: p.leafColor,
        lightCondition: p.lightCondition,
        waterNeed: p.waterNeed,
        growthRateLabel: p.growthRate,
        plantSafety: p.plantSafety,
        heightMinMm: p.heightMinMm,
        heightMaxMm: p.heightMaxMm,
        spreadMinMm: p.spreadMinMm,
        spreadMaxMm: p.spreadMaxMm,
        sourceCountries: p.sourceCountries,
        origin: p.origin,
        commonUses: p.commonUses,
        primaryDesignRole: p.primaryDesignRole,
        collectionSource: p.collectionSource,
        d5Name: p.d5Name,
        soilRequirements: p.soil,
        droughtTolerance: p.drought,
        saltTolerance: p.salt,
        windTolerance: p.wind,
        pollutionTolerance: p.pollution,
        viewCount: p.viewCount,
      },
      summary: {
        vi: summaryViParts.join(" "),
        en: summaryEnParts.join(" "),
      },
      identification: {
        vi: idVi || `Thông số hình thái của ${p.nameVi} đang tiếp tục được chuẩn hóa.`,
        en: idVi || `Morphological specifications for ${p.nameEn || p.nameVi}.`,
      },
      habitat: {
        vi: habVi || "Phù hợp trồng cảnh quan nhiệt đới và sân vườn đô thị.",
        en: habVi || "Suitable for tropical and urban landscape architecture.",
      },
      uses: usesVi ? { vi: usesVi, en: usesVi } : undefined,
      addedAt: parseDateIso(p.updatedDate),
    };
  });
}
