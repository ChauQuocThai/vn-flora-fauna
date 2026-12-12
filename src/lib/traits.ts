import type { L, Locale } from "./types";

export const TOPOGRAPHY = {
  lowlands: { vi: "Đồng bằng", en: "Lowlands" },
  mountainous: { vi: "Miền núi", en: "Mountainous areas" },
  coastal: { vi: "Ven biển", en: "Coastal areas" },
} as const satisfies Record<string, L>;

export const PLANT_FORM = {
  "shade-tree": { vi: "Bóng mát", en: "Shade tree" },
  ornamental: { vi: "Trang trí", en: "Ornamental" },
  shrub: { vi: "Cây bụi", en: "Shrub" },
  "ground-cover": { vi: "Cây thảm", en: "Ground cover" },
  climber: { vi: "Cây leo", en: "Climber" },
  aquatic: { vi: "Cây thủy sinh", en: "Aquatic plant" },
  topiary: { vi: "Cây cắt tỉa", en: "Topiary plant" },
} as const satisfies Record<string, L>;

export const SUNLIGHT = {
  "full-sun": { vi: "Toàn phần", en: "Full sun" },
  "semi-shade": { vi: "Bóng bán phần", en: "Semi shade" },
  "full-shadow": { vi: "Bóng toàn phần", en: "Full shadow" },
} as const satisfies Record<string, L>;

export const WATER = {
  "lots-of-water": { vi: "Nước nhiều", en: "Lots of water" },
  "moderate-water": { vi: "Nước vừa phải", en: "Moderate water" },
  "little-water": { vi: "Nước ít", en: "Little water" },
  misting: { vi: "Phun sương", en: "Occasional misting" },
} as const satisfies Record<string, L>;

export const GROWTH_RATE = {
  slow: { vi: "Chậm", en: "Slow" },
  normal: { vi: "Trung bình", en: "Normal" },
  fast: { vi: "Nhanh", en: "Fast" },
} as const satisfies Record<string, L>;

export const GROWTH_HABITAT = {
  "drought-tolerant": { vi: "Chịu hạn", en: "Drought tolerant" },
  coastal: { vi: "Bờ biển", en: "Coastal" },
  wayside: { vi: "Ven đường", en: "Wayside" },
  "green-roof": { vi: "Trên mái", en: "Green roof" },
  indoor: { vi: "Trong nhà", en: "Indoor" },
  outdoor: { vi: "Ngoài trời", en: "Outdoor" },
  tropical: { vi: "Vùng nhiệt đới", en: "Tropical area" },
  subtropical: { vi: "Vùng cận nhiệt đới", en: "Subtropical area" },
  temperate: { vi: "Vùng ôn đới", en: "Temperate regions" },
  "shallow-water": { vi: "Khu nước nông", en: "Shallow water" },
  "hanging-basket": { vi: "Chậu treo", en: "Hanging basket" },
  slope: { vi: "Sườn dốc", en: "Slope" },
  wild: { vi: "Hoang dại", en: "Wild" },
  wall: { vi: "Trên tường", en: "Wall" },
  aquatic: { vi: "Cây thủy sinh", en: "Aquatic plant" },
  swamp: { vi: "Đầm lầy", en: "Swamp" },
} as const satisfies Record<string, L>;

export const CHARACTERISTICS = {
  fragrant: { vi: "Cây có mùi", en: "Fragrant plant" },
  "bird-attracting": { vi: "Thu hút chim", en: "Bird attracting" },
  nectar: { vi: "Cây có mật", en: "Nectar plant" },
  "butterfly-attracting": { vi: "Thu hút bướm", en: "Butterfly attracting" },
  creeper: { vi: "Dây leo & bò lan", en: "Creeper & trailing" },
  bonsai: { vi: "Bonsai", en: "Bonsai" },
  foliage: { vi: "Phiến lá lớn", en: "Foliage plant" },
  "fruit-veg": { vi: "Có quả & củ", en: "Fruit & vegetables" },
  "herb-spice": { vi: "Thảo mộc & gia vị", en: "Herb & spices" },
  pruning: { vi: "Cắt tỉa", en: "Pruning" },
  "butterfly-host": { vi: "Cây có sâu bướm", en: "Butterfly host plant" },
  vine: { vi: "Dây leo dàn", en: "Climber, vine" },
  "ornamental-flower-leaf": { vi: "Hoa và lá đặc trưng", en: "Ornamental flower & leaves" },
  succulent: { vi: "Cây mọng nước", en: "Succulent" },
  annual: { vi: "Theo vụ", en: "Annual" },
} as const satisfies Record<string, L>;

export type TopographyId = keyof typeof TOPOGRAPHY;
export type PlantFormId = keyof typeof PLANT_FORM;
export type SunlightId = keyof typeof SUNLIGHT;
export type WaterId = keyof typeof WATER;
export type GrowthRateId = keyof typeof GROWTH_RATE;
export type GrowthHabitatId = keyof typeof GROWTH_HABITAT;
export type CharacteristicId = keyof typeof CHARACTERISTICS;

export type PlantTraits = {
  topography?: TopographyId[];
  plantForm?: PlantFormId[];
  sunlight?: SunlightId;
  water?: WaterId;
  growthRate?: GrowthRateId;
  growthHabitat?: GrowthHabitatId[];
  characteristics?: CharacteristicId[];
};

export const TRAIT_GROUP_LABELS: Record<keyof PlantTraits, L> = {
  topography: { vi: "Hình thái địa hình", en: "Topography" },
  plantForm: { vi: "Hình thái cây", en: "Plant form" },
  sunlight: { vi: "Điều kiện ánh sáng", en: "Sunlight condition" },
  water: { vi: "Điều kiện nước", en: "Water condition" },
  growthRate: { vi: "Tốc độ sinh trưởng", en: "Growth rate" },
  growthHabitat: { vi: "Môi trường sinh trưởng", en: "Growth habitat" },
  characteristics: { vi: "Tính chất", en: "Characteristics" },
};

export function formatTraitList<K extends string>(
  ids: K[] | undefined,
  dict: Record<K, L>,
  lang: Locale,
): string {
  return (ids ?? []).map((id) => dict[id]?.[lang] ?? id).join(", ");
}
