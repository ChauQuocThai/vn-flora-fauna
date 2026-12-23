import type { PlantTraits } from "./traits";

export type Locale = "vi" | "en";

/** Bilingual text */
export type L = { vi: string; en: string };

export type Kingdom = "flora" | "fauna";

export type IucnStatus = "CR" | "EN" | "VU" | "NT" | "LC" | "DD";

export type RegionId =
  | "tay-bac"
  | "dong-bac"
  | "dbsh"
  | "bac-trung-bo"
  | "nam-trung-bo"
  | "tay-nguyen"
  | "dong-nam-bo"
  | "dbscl"
  | "bien-dao";

export type TagId =
  | "native"
  | "endemic"
  | "threatened"
  | "medicinal"
  | "edible"
  | "ornamental"
  | "fragrant"
  | "timber"
  | "mangrove"
  | "coastal"
  | "wetland"
  | "street-tree"
  | "wildlife"
  | "invasive"
  | "full-sun"
  | "partial-shade"
  | "moderate-water"
  | "water-loving"
  | "drought-tolerant";

export type GalleryImage = {
  url: string;
  caption?: string;
  type?: "MAIN" | "NORMAL";
  tags?: string[];
  source?: string;
};

export type LandscapeMeta = {
  /** Short 3-char landscape drawing symbol code, e.g. MVA, MCA, COE */
  code?: string;
  /** Landscape canopy stratum (thuviencanhquan.vn 9 groups) */
  mainCategory?: string;
  subCategory?: string;
  flowerColor?: string;
  leafColor?: string;
  lightCondition?: string;
  waterNeed?: string;
  growthRateLabel?: string;
  plantSafety?: string;
  heightMinMm?: number;
  heightMaxMm?: number;
  spreadMinMm?: number;
  spreadMaxMm?: number;
  sourceCountries?: string;
  origin?: string;
  commonUses?: string;
  primaryDesignRole?: string;
  collectionSource?: string;
  d5Name?: string;
  soilRequirements?: string;
  droughtTolerance?: string;
  saltTolerance?: string;
  windTolerance?: string;
  pollutionTolerance?: string;
  viewCount?: number;
};

export type Species = {
  slug: string;
  kingdom: Kingdom;
  scientificName: string;
  authority: string;
  family: string;
  name: L;
  otherNames?: string[];
  group: L;
  tags: TagId[];
  regions: RegionId[];
  iucn?: IucnStatus;
  /** Visual placeholder until licensed photos are added */
  emoji: string;
  hue: number;
  photo?: { url: string; author: string; license: string; page?: string };
  gallery?: GalleryImage[];
  traits?: PlantTraits;
  landscape?: LandscapeMeta;
  summary: L;
  identification: L;
  habitat: L;
  uses?: L;
  conservation?: L;
  addedAt: string; // ISO date
};
