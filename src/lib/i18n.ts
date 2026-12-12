import type { IucnStatus, L, Locale, RegionId, TagId } from "./types";

export const locales: Locale[] = ["vi", "en"];
export const defaultLocale: Locale = "vi";

export const hasLocale = (v: string): v is Locale => (locales as string[]).includes(v);

export const t = (l: L, lang: Locale) => l[lang];

export const TAGS: Record<TagId, L & { icon: string }> = {
  native: { vi: "Loài bản địa", en: "Native", icon: "🇻🇳" },
  endemic: { vi: "Đặc hữu Việt Nam", en: "Endemic to Vietnam", icon: "⭐" },
  threatened: { vi: "Bị đe dọa", en: "Threatened", icon: "🔴" },
  medicinal: { vi: "Cây thuốc", en: "Medicinal", icon: "💊" },
  edible: { vi: "Ăn được", en: "Edible", icon: "🍽️" },
  ornamental: { vi: "Cây cảnh", en: "Ornamental", icon: "🌸" },
  fragrant: { vi: "Có hương thơm", en: "Fragrant", icon: "👃" },
  timber: { vi: "Gỗ quý", en: "Valuable timber", icon: "🪵" },
  mangrove: { vi: "Rừng ngập mặn", en: "Mangrove", icon: "🌊" },
  coastal: { vi: "Ven biển", en: "Coastal", icon: "🏖️" },
  wetland: { vi: "Đất ngập nước", en: "Wetland", icon: "💧" },
  "street-tree": { vi: "Cây đường phố", en: "Street tree", icon: "🏙️" },
  wildlife: { vi: "Thu hút động vật", en: "Wildlife-attracting", icon: "🐝" },
  invasive: { vi: "Ngoại lai xâm hại", en: "Invasive alien", icon: "⚠️" },
};

export const REGIONS: Record<RegionId, L> = {
  "tay-bac": { vi: "Tây Bắc", en: "Northwest" },
  "dong-bac": { vi: "Đông Bắc", en: "Northeast" },
  dbsh: { vi: "ĐB sông Hồng", en: "Red River Delta" },
  "bac-trung-bo": { vi: "Bắc Trung Bộ", en: "North Central Coast" },
  "nam-trung-bo": { vi: "Nam Trung Bộ", en: "South Central Coast" },
  "tay-nguyen": { vi: "Tây Nguyên", en: "Central Highlands" },
  "dong-nam-bo": { vi: "Đông Nam Bộ", en: "Southeast" },
  dbscl: { vi: "ĐB sông Cửu Long", en: "Mekong Delta" },
  "bien-dao": { vi: "Biển đảo", en: "Islands & sea" },
};

export const IUCN: Record<IucnStatus, L & { color: string }> = {
  CR: { vi: "Cực kỳ nguy cấp", en: "Critically Endangered", color: "bg-red-700 text-white" },
  EN: { vi: "Nguy cấp", en: "Endangered", color: "bg-orange-600 text-white" },
  VU: { vi: "Sẽ nguy cấp", en: "Vulnerable", color: "bg-amber-500 text-black" },
  NT: { vi: "Sắp bị đe dọa", en: "Near Threatened", color: "bg-lime-500 text-black" },
  LC: { vi: "Ít quan tâm", en: "Least Concern", color: "bg-emerald-600 text-white" },
  DD: { vi: "Thiếu dữ liệu", en: "Data Deficient", color: "bg-stone-400 text-black" },
};

const vi = {
  siteName: "Động Thực Vật Việt Nam",
  siteTagline: "Cổng tra cứu hệ động thực vật Việt Nam",
  nav: { home: "Trang chủ", species: "Tra cứu loài", compare: "So sánh", about: "Giới thiệu", admin: "Quản trị" },
  compare: { title: "So sánh loài", intro: "Chọn hai loài để đối chiếu đặc điểm nhận dạng, sinh cảnh và tình trạng bảo tồn.", choose: "Chọn loài…", go: "So sánh" },
  hero: {
    title: "Khám phá đa dạng sinh học Việt Nam",
    subtitle: "Tra cứu thông tin về các loài thực vật và động vật bản địa, đặc hữu, quý hiếm và ngoại lai trên khắp Việt Nam.",
    placeholder: "Nhập tên tiếng Việt, tên khoa học…",
    search: "Tìm kiếm",
  },
  kingdom: { all: "Tất cả", flora: "Thực vật", fauna: "Động vật" },
  stats: { flora: "Loài thực vật", fauna: "Loài động vật", endemic: "Loài đặc hữu", threatened: "Loài bị đe dọa" },
  home: {
    whatsNew: "Mới cập nhật",
    browseTags: "Khám phá theo chủ đề",
    plantOfMonth: "Cây của tháng",
    animalOfMonth: "Động vật của tháng",
    learnMore: "Xem chi tiết",
    didYouKnow: "Bạn có biết?",
    regions: "Theo vùng sinh thái",
    viewAll: "Xem tất cả",
  },
  list: {
    title: "Tra cứu loài",
    results: "kết quả",
    sort: "Sắp xếp",
    sortVi: "Tên tiếng Việt",
    sortSci: "Tên khoa học",
    sortNew: "Mới nhất",
    filters: "Bộ lọc",
    tags: "Chủ đề",
    region: "Vùng",
    iucn: "IUCN",
    anyRegion: "Mọi vùng",
    anyIucn: "Mọi mức",
    group: "Nhóm",
    anyGroup: "Mọi nhóm",
    anyFamily: "Mọi họ",
    clear: "Xóa bộ lọc",
    empty: "Không tìm thấy loài phù hợp.",
  },
  detail: {
    back: "← Quay lại danh sách",
    family: "Họ",
    group: "Nhóm",
    otherNames: "Tên khác",
    summary: "Tổng quan",
    identification: "Đặc điểm nhận dạng",
    habitat: "Sinh cảnh & phân bố",
    uses: "Giá trị & công dụng",
    conservation: "Bảo tồn & lưu ý",
    regions: "Vùng phân bố",
    iucn: "Tình trạng IUCN",
    notAssessed: "Chưa cập nhật",
    tags: "Đặc tính",
    related: "Loài cùng họ / cùng nhóm",
    photoNote: "Ảnh minh họa tạm thời: sẽ thay bằng ảnh có giấy phép CC.",
    photoBy: "Ảnh",
    disclaimer: "Thông tin chỉ mang tính tham khảo, không thay thế tư vấn y tế. Dữ liệu mẫu cần được chuyên gia thẩm định.",
    updated: "Cập nhật",
  },
  about: {
    title: "Giới thiệu",
    body: [
      "Động Thực Vật Việt Nam là cổng thông tin tra cứu mở về đa dạng sinh học Việt Nam, lấy cảm hứng từ mô hình NParks Flora & Fauna Web của Singapore.",
      "Mỗi loài được mô tả theo một cấu trúc thống nhất: tên gọi, phân loại, đặc điểm nhận dạng, sinh cảnh, vùng phân bố, công dụng và tình trạng bảo tồn. Nhờ đó người dùng có thể lọc và so sánh dễ dàng.",
      "Trang hướng tới học sinh, sinh viên, người làm vườn, ngành cảnh quan đô thị, kiểm lâm và người yêu thiên nhiên.",
      "Dữ liệu hiện tại là dữ liệu mẫu. Bản chính thức sẽ được biên soạn và thẩm định cùng các nhà khoa học, đối chiếu với Sách Đỏ Việt Nam, IUCN Red List, GBIF và iNaturalist.",
    ],
    hotline: "Phát hiện buôn bán động vật hoang dã? Gọi đường dây nóng ENV: 1800-1522 (miễn phí).",
  },
  footer: {
    note: "Dữ liệu mẫu, phục vụ mục đích minh họa. Tình trạng IUCN tham khảo từ IUCN Red List.",
  },
  notFound: "Không tìm thấy trang.",
};

export type Dict = typeof vi;

const en: Dict = {
  siteName: "Vietnam Flora & Fauna",
  siteTagline: "A reference portal for Vietnam's plants and animals",
  nav: { home: "Home", species: "Species", compare: "Compare", about: "About", admin: "Admin" },
  compare: { title: "Compare species", intro: "Pick two species to compare identification, habitat and conservation status side by side.", choose: "Choose a species…", go: "Compare" },
  hero: {
    title: "Discover Vietnam's biodiversity",
    subtitle: "Look up native, endemic, threatened and invasive plants and animals found across Vietnam.",
    placeholder: "Search by common or scientific name…",
    search: "Search",
  },
  kingdom: { all: "All", flora: "Plants", fauna: "Animals" },
  stats: { flora: "Plant species", fauna: "Animal species", endemic: "Endemic species", threatened: "Threatened species" },
  home: {
    whatsNew: "What's new",
    browseTags: "Browse by theme",
    plantOfMonth: "Plant of the month",
    animalOfMonth: "Animal of the month",
    learnMore: "Learn more",
    didYouKnow: "Did you know?",
    regions: "By ecoregion",
    viewAll: "View all",
  },
  list: {
    title: "Species search",
    results: "results",
    sort: "Sort",
    sortVi: "Common name",
    sortSci: "Scientific name",
    sortNew: "Newest",
    filters: "Filters",
    tags: "Themes",
    region: "Region",
    iucn: "IUCN",
    anyRegion: "Any region",
    anyIucn: "Any status",
    group: "Group",
    anyGroup: "Any group",
    anyFamily: "Any family",
    clear: "Clear filters",
    empty: "No matching species found.",
  },
  detail: {
    back: "← Back to list",
    family: "Family",
    group: "Group",
    otherNames: "Other names",
    summary: "Overview",
    identification: "Identification",
    habitat: "Habitat & distribution",
    uses: "Uses & value",
    conservation: "Conservation & notes",
    regions: "Regions",
    iucn: "IUCN status",
    notAssessed: "Not yet recorded",
    tags: "Characteristics",
    related: "Related species",
    photoNote: "Placeholder illustration: to be replaced with CC-licensed photos.",
    photoBy: "Photo",
    disclaimer: "For reference only, not medical advice. Sample data pending expert review.",
    updated: "Updated",
  },
  about: {
    title: "About",
    body: [
      "Vietnam Flora & Fauna is an open reference portal on Vietnam's biodiversity, inspired by Singapore's NParks Flora & Fauna Web.",
      "Every species follows a consistent structure (names, taxonomy, identification, habitat, regions, uses and conservation status), which makes filtering and comparing easy.",
      "It is built for students, gardeners, urban landscapers, rangers and nature lovers.",
      "Current content is sample data. The official version will be compiled and reviewed with scientists, cross-checked against the Vietnam Red Data Book, the IUCN Red List, GBIF and iNaturalist.",
    ],
    hotline: "Seen wildlife being traded? Call the ENV hotline: 1800-1522 (toll-free).",
  },
  footer: {
    note: "Sample data for demonstration. IUCN statuses referenced from the IUCN Red List.",
  },
  notFound: "Page not found.",
};

export const getDict = (lang: Locale): Dict => (lang === "en" ? en : vi);
