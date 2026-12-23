import type { Species } from "@/lib/types";
import { moreSpecies } from "./species-more";
import { speciesBatch3 } from "./species-100";
import { FLORA_TRAITS } from "./flora-traits";
import { loadTvcqSpecies } from "./tvcq-loader";

/**
 * DỮ LIỆU MẪU (sample data) — được biên soạn ngắn gọn cho mục đích demo.
 * Cần chuyên gia thẩm định và đối chiếu Sách Đỏ Việt Nam / IUCN trước khi xuất bản.
 */
const rawSpecies: Species[] = [
  ...speciesBatch3,
  ...moreSpecies,
  // ───────────────────────── FAUNA ─────────────────────────
  {
    slug: "pseudoryx-nghetinhensis",
    kingdom: "fauna",
    scientificName: "Pseudoryx nghetinhensis",
    authority: "Dung, Giao, Chinh, Tuoc, Arctander & MacKinnon, 1993",
    family: "Bovidae",
    name: { vi: "Sao la", en: "Saola" },
    otherNames: ["Asian unicorn"],
    group: { vi: "Thú", en: "Mammal" },
    tags: ["native", "threatened"],
    regions: ["bac-trung-bo", "nam-trung-bo"],
    iucn: "CR",
    emoji: "🦌",
    hue: 30,
    summary: {
      vi: "Loài thú móng guốc được giới khoa học phát hiện năm 1992 tại Vũ Quang (Hà Tĩnh), chỉ sống ở dãy Trường Sơn. Đây là một trong những loài thú lớn hiếm nhất thế giới.",
      en: "A hoofed mammal discovered by science in 1992 in Vu Quang (Ha Tinh), found only in the Annamite Mountains. One of the rarest large mammals on Earth.",
    },
    identification: {
      vi: "Bộ lông nâu sẫm, mặt có các vệt trắng nổi bật. Hai sừng dài, thẳng, gần song song, có thể dài tới khoảng 50 cm.",
      en: "Dark brown coat with striking white facial markings. Two long, straight, nearly parallel horns up to about 50 cm.",
    },
    habitat: {
      vi: "Rừng thường xanh ẩm trên địa hình đồi núi dốc của dãy Trường Sơn, biên giới Việt Nam – Lào.",
      en: "Wet evergreen forest on steep terrain in the Annamite range along the Vietnam–Laos border.",
    },
    conservation: {
      vi: "Mối đe dọa chính là bẫy dây phục vụ săn bắt động vật hoang dã. Chưa từng có cá thể nào được nuôi nhốt thành công.",
      en: "The main threat is snaring for the wildlife trade. No individual has ever been kept successfully in captivity.",
    },
    addedAt: "2026-12-01",
  },
  {
    slug: "trachypithecus-poliocephalus",
    kingdom: "fauna",
    scientificName: "Trachypithecus poliocephalus",
    authority: "(Trouessart, 1911)",
    family: "Cercopithecidae",
    name: { vi: "Voọc Cát Bà", en: "Cat Ba langur" },
    otherNames: ["Voọc đầu vàng", "Golden-headed langur"],
    group: { vi: "Thú (linh trưởng)", en: "Mammal (primate)" },
    tags: ["native", "endemic", "threatened"],
    regions: ["dong-bac"],
    iucn: "CR",
    emoji: "🐒",
    hue: 45,
    summary: {
      vi: "Loài linh trưởng đặc hữu của Việt Nam, chỉ còn sống trên đảo Cát Bà (Hải Phòng). Đây là một trong những loài linh trưởng nguy cấp nhất thế giới.",
      en: "A primate endemic to Vietnam, surviving only on Cat Ba Island (Hai Phong). One of the world's most endangered primates.",
    },
    identification: {
      vi: "Thân phủ lông đen, đầu và vai có lông vàng nhạt đến trắng kem. Đuôi rất dài.",
      en: "Black body fur with a pale yellow to creamy-white head and shoulders. Very long tail.",
    },
    habitat: {
      vi: "Rừng trên núi đá vôi, vách đá dựng đứng và hang động ở quần đảo Cát Bà.",
      en: "Forest on limestone karst, sheer cliffs and caves of the Cat Ba archipelago.",
    },
    conservation: {
      vi: "Quần thể từng suy giảm xuống vài chục cá thể do săn bắt. Hiện loài được bảo vệ nghiêm ngặt trong Vườn quốc gia Cát Bà.",
      en: "Hunting once reduced the population to a few dozen. The species is now strictly protected in Cat Ba National Park.",
    },
    addedAt: "2026-11-28",
  },
  {
    slug: "pygathrix-nemaeus",
    kingdom: "fauna",
    scientificName: "Pygathrix nemaeus",
    authority: "(Linnaeus, 1771)",
    family: "Cercopithecidae",
    name: { vi: "Chà vá chân nâu", en: "Red-shanked douc" },
    otherNames: ["Voọc chà vá chân nâu"],
    group: { vi: "Thú (linh trưởng)", en: "Mammal (primate)" },
    tags: ["native", "threatened"],
    regions: ["bac-trung-bo", "nam-trung-bo"],
    iucn: "CR",
    emoji: "🐵",
    hue: 15,
    summary: {
      vi: "Loài linh trưởng có bộ lông nhiều màu sắc, được mệnh danh là \"nữ hoàng linh trưởng\". Bán đảo Sơn Trà (Đà Nẵng) là nơi có quần thể nổi tiếng nhất.",
      en: "A strikingly colourful primate nicknamed the \"queen of primates\". Son Tra Peninsula (Da Nang) hosts its best-known population.",
    },
    identification: {
      vi: "Mặt vàng cam, lông thân xám, cẳng chân nâu đỏ như mang \"tất\", cẳng tay trắng, đuôi trắng.",
      en: "Orange-yellow face, grey body, maroon-red lower legs like \"stockings\", white forearms and tail.",
    },
    habitat: {
      vi: "Rừng thường xanh và nửa rụng lá ở miền Trung Việt Nam và Lào.",
      en: "Evergreen and semi-evergreen forest in central Vietnam and Laos.",
    },
    conservation: {
      vi: "Bị đe dọa do mất sinh cảnh, săn bắt và phát triển hạ tầng du lịch.",
      en: "Threatened by habitat loss, hunting and tourism infrastructure development.",
    },
    addedAt: "2026-11-20",
  },
  {
    slug: "antigone-antigone",
    kingdom: "fauna",
    scientificName: "Antigone antigone",
    authority: "(Linnaeus, 1758)",
    family: "Gruidae",
    name: { vi: "Sếu đầu đỏ", en: "Sarus crane" },
    otherNames: ["Grus antigone", "Sếu cổ trụi"],
    group: { vi: "Chim", en: "Bird" },
    tags: ["native", "threatened", "wetland"],
    regions: ["dbscl"],
    iucn: "VU",
    emoji: "🦩",
    hue: 0,
    summary: {
      vi: "Loài chim bay được cao nhất thế giới. Ở Việt Nam, sếu thường về trú đông tại Vườn quốc gia Tràm Chim (Đồng Tháp) và vùng Kiên Giang.",
      en: "The world's tallest flying bird. In Vietnam it traditionally winters at Tram Chim National Park (Dong Thap) and in Kien Giang.",
    },
    identification: {
      vi: "Cao tới khoảng 1,8 m, lông xám. Đầu và phần trên cổ trụi lông, có da màu đỏ.",
      en: "Up to about 1.8 m tall with grey plumage. Bare red skin on the head and upper neck.",
    },
    habitat: {
      vi: "Đồng cỏ ngập nước theo mùa, đầm lầy và ruộng lúa.",
      en: "Seasonally flooded grasslands, marshes and rice fields.",
    },
    conservation: {
      vi: "Số lượng về Việt Nam giảm mạnh trong những năm gần đây. Việt Nam đang có dự án tái thả sếu tại Tràm Chim.",
      en: "Numbers visiting Vietnam have declined sharply in recent years. A reintroduction project is under way at Tram Chim.",
    },
    addedAt: "2026-11-15",
  },
  {
    slug: "manis-javanica",
    kingdom: "fauna",
    scientificName: "Manis javanica",
    authority: "Desmarest, 1822",
    family: "Manidae",
    name: { vi: "Tê tê Java", en: "Sunda pangolin" },
    otherNames: ["Tê tê", "Xuyên sơn giáp"],
    group: { vi: "Thú", en: "Mammal" },
    tags: ["native", "threatened"],
    regions: ["tay-nguyen", "dong-nam-bo", "nam-trung-bo", "dbscl"],
    iucn: "CR",
    emoji: "🦔",
    hue: 35,
    summary: {
      vi: "Loài thú duy nhất có vảy sừng phủ kín cơ thể. Tê tê là một trong những loài bị buôn bán trái phép nhiều nhất thế giới.",
      en: "A mammal covered in keratin scales. One of the most heavily trafficked animals in the world.",
    },
    identification: {
      vi: "Thân phủ vảy nâu xếp chồng như mái ngói, lưỡi rất dài, chân trước có móng khỏe để đào tổ kiến và tổ mối. Khi gặp nguy hiểm, tê tê cuộn tròn người lại.",
      en: "Overlapping brown scales like roof tiles, a very long tongue and strong front claws for digging into ant and termite nests. Rolls into a ball when threatened.",
    },
    habitat: {
      vi: "Rừng thường xanh, rừng thứ sinh, đồn điền. Hoạt động về đêm.",
      en: "Evergreen and secondary forest, plantations. Nocturnal.",
    },
    conservation: {
      vi: "Bị săn bắt để lấy vảy và thịt. Nếu phát hiện mua bán động vật hoang dã, hãy báo đường dây nóng ENV: 1800-1522.",
      en: "Hunted for scales and meat. Report wildlife trade to the ENV hotline: 1800-1522.",
    },
    addedAt: "2026-11-10",
  },
  {
    slug: "rafetus-swinhoei",
    kingdom: "fauna",
    scientificName: "Rafetus swinhoei",
    authority: "(Gray, 1873)",
    family: "Trionychidae",
    name: { vi: "Giải Thượng Hải", en: "Yangtze giant softshell turtle" },
    otherNames: ["Rùa Hoàn Kiếm", "Giải Sin-hoe"],
    group: { vi: "Bò sát", en: "Reptile" },
    tags: ["native", "threatened", "wetland"],
    regions: ["dbsh"],
    iucn: "CR",
    emoji: "🐢",
    hue: 90,
    summary: {
      vi: "Một trong những loài rùa nước ngọt lớn nhất và hiếm nhất thế giới, gắn với hình ảnh \"Cụ Rùa\" ở Hồ Gươm.",
      en: "One of the largest and rarest freshwater turtles in the world, linked to the famous \"Great Turtle\" of Hoan Kiem Lake.",
    },
    identification: {
      vi: "Mai mềm, phủ da, có thể dài trên 1 m. Đầu to, mõm ngắn và tù.",
      en: "Soft, leathery carapace that can exceed 1 m. Large head with a short, blunt snout.",
    },
    habitat: {
      vi: "Sông lớn và hồ nước ngọt ở đồng bằng Bắc Bộ.",
      en: "Large rivers and freshwater lakes of the Red River basin.",
    },
    conservation: {
      vi: "Chỉ còn rất ít cá thể được biết đến trên toàn cầu, trong đó có cá thể hoang dã ở hồ Đồng Mô (Hà Nội).",
      en: "Only a handful of individuals are known worldwide, including wild individuals at Dong Mo Lake (Hanoi).",
    },
    addedAt: "2026-11-05",
  },
  {
    slug: "lophura-edwardsi",
    kingdom: "fauna",
    scientificName: "Lophura edwardsi",
    authority: "(Oustalet, 1896)",
    family: "Phasianidae",
    name: { vi: "Gà lôi lam mào trắng", en: "Edwards's pheasant" },
    group: { vi: "Chim", en: "Bird" },
    tags: ["native", "endemic", "threatened"],
    regions: ["bac-trung-bo"],
    iucn: "CR",
    emoji: "🐓",
    hue: 220,
    summary: {
      vi: "Loài chim đặc hữu của miền Trung Việt Nam. Ngoài tự nhiên, loài có thể đã tuyệt chủng, chỉ còn tồn tại nhờ nuôi bảo tồn.",
      en: "A bird endemic to central Vietnam. Possibly extinct in the wild and surviving through conservation breeding.",
    },
    identification: {
      vi: "Con trống có bộ lông xanh lam đen óng ánh, mào trắng, da mặt đỏ. Con mái màu nâu.",
      en: "Male glossy blue-black with a white crest and red facial skin. Female brown.",
    },
    habitat: {
      vi: "Rừng thường xanh đất thấp ở Quảng Bình, Quảng Trị, Thừa Thiên Huế.",
      en: "Lowland evergreen forest in Quang Binh, Quang Tri and Thua Thien Hue.",
    },
    conservation: {
      vi: "Đang có chương trình nhân nuôi và chuẩn bị tái thả về tự nhiên.",
      en: "A captive breeding and reintroduction programme is under way.",
    },
    addedAt: "2026-10-30",
  },
  {
    slug: "paramesotriton-deloustali",
    kingdom: "fauna",
    scientificName: "Paramesotriton deloustali",
    authority: "(Bourret, 1934)",
    family: "Salamandridae",
    name: { vi: "Cá cóc Tam Đảo", en: "Tam Dao salamander" },
    group: { vi: "Lưỡng cư", en: "Amphibian" },
    tags: ["native", "endemic", "threatened"],
    regions: ["dong-bac"],
    iucn: "VU",
    emoji: "🦎",
    hue: 25,
    summary: {
      vi: "Loài lưỡng cư có đuôi, đặc hữu ở miền Bắc Việt Nam, nổi tiếng nhất ở dãy Tam Đảo.",
      en: "A tailed amphibian endemic to northern Vietnam, best known from the Tam Dao range.",
    },
    identification: {
      vi: "Lưng nâu đen sần sùi, bụng có các đốm màu cam đỏ rực.",
      en: "Rough dark brown back and a belly with bright orange-red blotches.",
    },
    habitat: {
      vi: "Suối nước trong, chảy chậm, mát trong rừng núi.",
      en: "Clear, cool, slow-flowing forest streams in the mountains.",
    },
    conservation: {
      vi: "Bị đe dọa do bị bắt làm vật nuôi cảnh và do ô nhiễm suối.",
      en: "Threatened by collection for the pet trade and stream pollution.",
    },
    addedAt: "2026-10-25",
  },
  {
    slug: "bos-gaurus",
    kingdom: "fauna",
    scientificName: "Bos gaurus",
    authority: "Smith, 1827",
    family: "Bovidae",
    name: { vi: "Bò tót", en: "Gaur" },
    group: { vi: "Thú", en: "Mammal" },
    tags: ["native", "threatened"],
    regions: ["tay-nguyen", "dong-nam-bo"],
    iucn: "VU",
    emoji: "🐃",
    hue: 20,
    summary: {
      vi: "Loài bò hoang dã lớn nhất thế giới. Ở Việt Nam, bò tót còn ở Vườn quốc gia Cát Tiên và một số khu rừng Tây Nguyên.",
      en: "The largest wild cattle species. In Vietnam it survives in Cat Tien National Park and parts of the Central Highlands.",
    },
    identification: {
      vi: "Thân đen bóng, u vai cao, bốn chân trắng từ đầu gối trở xuống như mang \"tất trắng\".",
      en: "Glossy black body, high shoulder ridge, white lower legs like \"white socks\".",
    },
    habitat: {
      vi: "Rừng thường xanh, rừng nửa rụng lá xen trảng cỏ.",
      en: "Evergreen and semi-deciduous forest interspersed with grassland.",
    },
    addedAt: "2026-10-20",
  },
  {
    slug: "ophiophagus-hannah",
    kingdom: "fauna",
    scientificName: "Ophiophagus hannah",
    authority: "(Cantor, 1836)",
    family: "Elapidae",
    name: { vi: "Rắn hổ mang chúa", en: "King cobra" },
    group: { vi: "Bò sát", en: "Reptile" },
    tags: ["native", "threatened"],
    regions: ["tay-bac", "dong-bac", "bac-trung-bo", "nam-trung-bo", "tay-nguyen", "dong-nam-bo"],
    iucn: "VU",
    emoji: "🐍",
    hue: 60,
    summary: {
      vi: "Loài rắn độc dài nhất thế giới. Thức ăn chính của chúng là các loài rắn khác.",
      en: "The world's longest venomous snake, feeding mainly on other snakes.",
    },
    identification: {
      vi: "Dài có thể trên 4 m. Thân màu ô liu đến nâu đen, có vằn nhạt. Khi bị đe dọa, rắn bạnh cổ hẹp và dài.",
      en: "Can exceed 4 m. Olive to dark brown with pale bands. Spreads a narrow, elongated hood when threatened.",
    },
    habitat: {
      vi: "Rừng thường xanh, rừng tre nứa, ven suối.",
      en: "Evergreen forest, bamboo thickets, near streams.",
    },
    conservation: {
      vi: "Rất nguy hiểm, không được tự ý bắt. Loài bị đe dọa do săn bắt để ngâm rượu và làm thuốc.",
      en: "Highly dangerous, do not handle. Threatened by harvesting for medicine and wine.",
    },
    addedAt: "2026-10-15",
  },
  {
    slug: "copsychus-saularis",
    kingdom: "fauna",
    scientificName: "Copsychus saularis",
    authority: "(Linnaeus, 1758)",
    family: "Muscicapidae",
    name: { vi: "Chích chòe than", en: "Oriental magpie-robin" },
    group: { vi: "Chim", en: "Bird" },
    tags: ["native"],
    regions: ["tay-bac", "dong-bac", "dbsh", "bac-trung-bo", "nam-trung-bo", "tay-nguyen", "dong-nam-bo", "dbscl"],
    iucn: "LC",
    emoji: "🐦",
    hue: 210,
    summary: {
      vi: "Loài chim hót phổ biến ở vườn, công viên và làng quê khắp Việt Nam.",
      en: "A common songbird in gardens, parks and villages throughout Vietnam.",
    },
    identification: {
      vi: "Con trống có đầu, lưng và ngực đen bóng, bụng trắng, cánh có vệt trắng. Chim thường vểnh đuôi.",
      en: "Male glossy black head, back and breast, white belly and white wing patch. Often cocks its tail.",
    },
    habitat: {
      vi: "Vườn cây, rìa rừng, khu dân cư.",
      en: "Gardens, forest edges, residential areas.",
    },
    addedAt: "2026-10-10",
  },
  {
    slug: "pomacea-canaliculata",
    kingdom: "fauna",
    scientificName: "Pomacea canaliculata",
    authority: "(Lamarck, 1822)",
    family: "Ampullariidae",
    name: { vi: "Ốc bươu vàng", en: "Golden apple snail" },
    group: { vi: "Thân mềm", en: "Mollusc" },
    tags: ["invasive", "wetland"],
    regions: ["dbsh", "bac-trung-bo", "dbscl", "dong-nam-bo"],
    emoji: "🐌",
    hue: 50,
    summary: {
      vi: "Loài ngoại lai xâm hại có nguồn gốc Nam Mỹ. Ốc gây hại nghiêm trọng cho lúa non ở Việt Nam.",
      en: "An invasive species native to South America that severely damages young rice in Vietnam.",
    },
    identification: {
      vi: "Vỏ tròn màu vàng nâu. Trứng màu hồng, đẻ thành chùm bám trên thân cây, bờ ruộng.",
      en: "Round yellowish-brown shell. Lays pink egg clusters on stems and field banks.",
    },
    habitat: {
      vi: "Ruộng lúa, ao hồ, kênh mương.",
      en: "Rice paddies, ponds and canals.",
    },
    conservation: {
      vi: "Thuộc danh mục loài ngoại lai xâm hại. Không được nuôi thả hoặc phát tán.",
      en: "Listed as an invasive alien species. Do not farm or release.",
    },
    addedAt: "2026-10-05",
  },

  // ───────────────────────── FLORA ─────────────────────────
  {
    slug: "heliotropium-foertherianum",
    kingdom: "flora",
    scientificName: "Heliotropium foertherianum",
    authority: "Diane & Hilger",
    family: "Boraginaceae",
    name: { vi: "Phong ba", en: "Octopus bush" },
    otherNames: ["Tournefortia argentea"],
    group: { vi: "Cây bụi / cây gỗ nhỏ", en: "Shrub / small tree" },
    tags: ["native", "coastal", "ornamental", "full-sun", "drought-tolerant"],
    regions: ["bien-dao", "nam-trung-bo"],
    emoji: "🌳",
    hue: 160,
    summary: {
      vi: "Cây chịu gió bão và nắng mặn, gắn liền với hình ảnh quần đảo Trường Sa.",
      en: "A tree that withstands storms and salt spray, iconic of the Truong Sa (Spratly) islands.",
    },
    identification: {
      vi: "Lá mọng, phủ lông mịn màu bạc, mọc tập trung ở đầu cành. Hoa nhỏ màu trắng xếp thành cụm cong.",
      en: "Fleshy, silvery-hairy leaves clustered at branch tips. Small white flowers in curled clusters.",
    },
    habitat: {
      vi: "Bãi cát và san hô ven biển, đảo nhỏ.",
      en: "Coastal sand and coral beaches, small islands.",
    },
    uses: {
      vi: "Trồng chắn gió, chống xói mòn bờ biển, làm cây cảnh bonsai.",
      en: "Windbreaks, coastal erosion control, bonsai.",
    },
    addedAt: "2026-12-05",
  },
  {
    slug: "barringtonia-asiatica",
    kingdom: "flora",
    scientificName: "Barringtonia asiatica",
    authority: "(L.) Kurz",
    family: "Lecythidaceae",
    name: { vi: "Bàng vuông", en: "Fish poison tree" },
    otherNames: ["Box fruit", "Chiếc bàng"],
    group: { vi: "Cây gỗ", en: "Tree" },
    tags: ["native", "coastal", "ornamental", "street-tree", "full-sun", "moderate-water"],
    regions: ["bien-dao", "nam-trung-bo"],
    iucn: "LC",
    emoji: "🌺",
    hue: 140,
    summary: {
      vi: "Cây biểu tượng của biển đảo, có quả hình hộp vuông trôi được trên biển để phát tán đi xa.",
      en: "An iconic island tree with box-shaped fruits that float across the sea to disperse.",
    },
    identification: {
      vi: "Lá to, dày, bóng. Hoa nở về đêm, có nhiều nhị dài màu trắng, đầu nhị hồng. Quả có 4 cạnh.",
      en: "Large, thick, glossy leaves. Night-blooming flowers with many long white stamens tipped pink. Four-angled fruit.",
    },
    habitat: {
      vi: "Bờ biển cát, đảo san hô.",
      en: "Sandy shores, coral islands.",
    },
    uses: {
      vi: "Cây bóng mát, chắn gió ven biển. Hạt có độc, không được ăn.",
      en: "Shade and coastal windbreak tree. Seeds are toxic and must not be eaten.",
    },
    addedAt: "2026-12-03",
  },
  {
    slug: "ipomoea-pes-caprae",
    kingdom: "flora",
    scientificName: "Ipomoea pes-caprae",
    authority: "(L.) R.Br.",
    family: "Convolvulaceae",
    name: { vi: "Muống biển", en: "Beach morning glory" },
    group: { vi: "Dây leo / thân bò", en: "Creeper" },
    tags: ["native", "coastal", "medicinal", "full-sun", "drought-tolerant"],
    regions: ["bac-trung-bo", "nam-trung-bo", "dong-nam-bo", "bien-dao"],
    emoji: "🌸",
    hue: 300,
    summary: {
      vi: "Cây thân bò mọc phủ kín các bãi cát ven biển, giúp giữ cát và chống xói mòn.",
      en: "A creeping vine that carpets coastal sand, stabilising dunes against erosion.",
    },
    identification: {
      vi: "Lá dày, xẻ đôi ở đầu giống móng chân dê. Hoa hình phễu màu hồng tím.",
      en: "Thick leaves notched at the tip like a goat's hoof. Pink-purple funnel-shaped flowers.",
    },
    habitat: {
      vi: "Bãi cát, cồn cát ven biển.",
      en: "Beaches and coastal dunes.",
    },
    uses: {
      vi: "Phủ xanh, cố định cát. Trong dân gian, cây được dùng làm thuốc đắp.",
      en: "Ground cover and dune stabiliser. Used in folk medicine as a poultice.",
    },
    addedAt: "2026-11-30",
  },
  {
    slug: "dalbergia-tonkinensis",
    kingdom: "flora",
    scientificName: "Dalbergia tonkinensis",
    authority: "Prain",
    family: "Fabaceae",
    name: { vi: "Sưa", en: "Vietnamese rosewood" },
    otherNames: ["Sưa đỏ", "Huê mộc", "Trắc thối"],
    group: { vi: "Cây gỗ", en: "Tree" },
    tags: ["native", "threatened", "timber", "street-tree", "full-sun", "moderate-water"],
    regions: ["dong-bac", "dbsh", "bac-trung-bo"],
    iucn: "VU",
    emoji: "🪵",
    hue: 100,
    summary: {
      vi: "Cây gỗ quý bậc nhất Việt Nam. Lõi gỗ sưa đỏ có giá trị rất cao nên cây thường bị trộm cắp.",
      en: "One of Vietnam's most valuable timbers. Its red heartwood fetches very high prices, so trees are often stolen.",
    },
    identification: {
      vi: "Lá kép lông chim lẻ, có 9–17 lá chét. Hoa nhỏ màu trắng, thơm. Quả đậu dẹt, mỏng.",
      en: "Odd-pinnate leaves with 9–17 leaflets. Small, fragrant white flowers. Flat, thin pods.",
    },
    habitat: {
      vi: "Rừng thường xanh và nửa rụng lá ở độ cao thấp. Cây được trồng nhiều ở Hà Nội và các tỉnh đồng bằng Bắc Bộ.",
      en: "Low-elevation evergreen and semi-deciduous forest. Widely planted in Hanoi and the Red River Delta.",
    },
    uses: {
      vi: "Gỗ làm đồ mỹ nghệ cao cấp. Cây trồng làm cây đường phố.",
      en: "Timber for luxury furniture and crafts. Planted as a street tree.",
    },
    addedAt: "2026-11-25",
  },
  {
    slug: "dalbergia-cochinchinensis",
    kingdom: "flora",
    scientificName: "Dalbergia cochinchinensis",
    authority: "Pierre",
    family: "Fabaceae",
    name: { vi: "Trắc", en: "Siamese rosewood" },
    otherNames: ["Cẩm lai nam bộ", "Trắc nam bộ"],
    group: { vi: "Cây gỗ", en: "Tree" },
    tags: ["native", "threatened", "timber", "full-sun", "moderate-water"],
    regions: ["nam-trung-bo", "tay-nguyen", "dong-nam-bo"],
    iucn: "VU",
    emoji: "🌲",
    hue: 110,
    summary: {
      vi: "Loài gỗ hồng mộc quý, bị khai thác và buôn bán trái phép nặng nề ở Đông Dương.",
      en: "A precious rosewood heavily logged and illegally traded across Indochina.",
    },
    identification: {
      vi: "Lá kép lông chim, có 7–9 lá chét. Lõi gỗ đỏ tím có vân sẫm, rất nặng và bền.",
      en: "Pinnate leaves with 7–9 leaflets. Purplish-red heartwood with dark streaks, very heavy and durable.",
    },
    habitat: {
      vi: "Rừng nửa rụng lá và rừng khô ở miền Nam và Tây Nguyên.",
      en: "Semi-deciduous and dry forest in the south and Central Highlands.",
    },
    uses: {
      vi: "Gỗ làm đồ nội thất và đồ mỹ nghệ cao cấp.",
      en: "Timber for high-end furniture and crafts.",
    },
    addedAt: "2026-11-22",
  },
  {
    slug: "fokienia-hodginsii",
    kingdom: "flora",
    scientificName: "Fokienia hodginsii",
    authority: "(Dunn) A.Henry & H.H.Thomas",
    family: "Cupressaceae",
    name: { vi: "Pơ mu", en: "Fujian cypress" },
    group: { vi: "Cây gỗ (hạt trần)", en: "Tree (conifer)" },
    tags: ["native", "threatened", "timber", "fragrant", "full-sun", "moderate-water"],
    regions: ["tay-bac", "dong-bac", "bac-trung-bo", "tay-nguyen"],
    iucn: "VU",
    emoji: "🌲",
    hue: 130,
    summary: {
      vi: "Cây hạt trần có gỗ thơm, bền, mọc trên núi cao. Gỗ pơ mu được ưa chuộng để làm nhà truyền thống.",
      en: "A conifer of high mountains with fragrant, durable wood prized for traditional houses.",
    },
    identification: {
      vi: "Cành dẹt, lá vảy xếp thành từng lớp, mặt dưới có vệt trắng. Gỗ có mùi thơm đặc trưng.",
      en: "Flattened sprays of scale leaves with white bands underneath. Distinctively scented wood.",
    },
    habitat: {
      vi: "Rừng núi cao khoảng 900–2.000 m.",
      en: "Montane forest at roughly 900–2,000 m.",
    },
    uses: {
      vi: "Gỗ xây dựng, đồ thủ công, tinh dầu.",
      en: "Construction timber, handicrafts, essential oil.",
    },
    addedAt: "2026-11-18",
  },
  {
    slug: "paphiopedilum-delenatii",
    kingdom: "flora",
    scientificName: "Paphiopedilum delenatii",
    authority: "Guillaumin",
    family: "Orchidaceae",
    name: { vi: "Lan hài đỏ", en: "Delenat's slipper orchid" },
    otherNames: ["Lan hài hồng"],
    group: { vi: "Lan", en: "Orchid" },
    tags: ["native", "endemic", "threatened", "ornamental", "fragrant", "partial-shade", "moderate-water"],
    regions: ["nam-trung-bo", "tay-nguyen"],
    iucn: "CR",
    emoji: "🌷",
    hue: 330,
    summary: {
      vi: "Loài lan hài đặc hữu của Việt Nam, hoa màu hồng phớt, cánh môi hình chiếc hài.",
      en: "A slipper orchid endemic to Vietnam with soft pink flowers and a slipper-shaped lip.",
    },
    identification: {
      vi: "Lá có vân khảm xanh đậm, mặt dưới tím. Hoa trắng hồng, môi hồng đậm, có mùi thơm nhẹ.",
      en: "Leaves mottled dark green, purple beneath. White-pink flowers with a deeper pink lip and a light scent.",
    },
    habitat: {
      vi: "Rừng trên núi ở Khánh Hòa và Lâm Đồng.",
      en: "Montane forest in Khanh Hoa and Lam Dong.",
    },
    conservation: {
      vi: "Bị khai thác cạn kiệt ngoài tự nhiên. Vị trí phân bố được ẩn để bảo vệ loài.",
      en: "Over-collected in the wild. Exact localities are withheld to protect the species.",
    },
    addedAt: "2026-11-12",
  },
  {
    slug: "panax-vietnamensis",
    kingdom: "flora",
    scientificName: "Panax vietnamensis",
    authority: "Ha & Grushv.",
    family: "Araliaceae",
    name: { vi: "Sâm Ngọc Linh", en: "Vietnamese ginseng" },
    otherNames: ["Sâm K5", "Sâm khu năm"],
    group: { vi: "Cây thảo", en: "Herb" },
    tags: ["native", "endemic", "threatened", "medicinal", "partial-shade", "moderate-water"],
    regions: ["tay-nguyen", "nam-trung-bo"],
    iucn: "EN",
    emoji: "🌿",
    hue: 120,
    summary: {
      vi: "Loài sâm đặc hữu của Việt Nam, được phát hiện năm 1973 trên núi Ngọc Linh (Kon Tum – Quảng Nam).",
      en: "A ginseng endemic to Vietnam, discovered in 1973 on Mount Ngoc Linh (Kon Tum – Quang Nam).",
    },
    identification: {
      vi: "Lá kép chân vịt, thường có 5 lá chét. Quả chín màu đỏ, đầu quả có chấm đen. Thân rễ có nhiều đốt.",
      en: "Palmately compound leaves, usually with 5 leaflets. Red ripe berries with a black tip. Knobby rhizome.",
    },
    habitat: {
      vi: "Dưới tán rừng ẩm ở độ cao trên 1.200 m.",
      en: "Under humid forest canopy above 1,200 m.",
    },
    uses: {
      vi: "Dược liệu quý. Thông tin chỉ để tham khảo, không thay thế tư vấn y tế.",
      en: "A prized medicinal plant. For reference only, not medical advice.",
    },
    addedAt: "2026-11-08",
  },
  {
    slug: "rhizophora-apiculata",
    kingdom: "flora",
    scientificName: "Rhizophora apiculata",
    authority: "Blume",
    family: "Rhizophoraceae",
    name: { vi: "Đước đôi", en: "Tall-stilt mangrove" },
    otherNames: ["Đước"],
    group: { vi: "Cây gỗ ngập mặn", en: "Mangrove tree" },
    tags: ["native", "mangrove", "coastal", "timber", "wildlife", "full-sun", "water-loving"],
    regions: ["dbscl", "dong-nam-bo"],
    iucn: "LC",
    emoji: "🌴",
    hue: 170,
    summary: {
      vi: "Loài cây chủ lực của rừng ngập mặn Cà Mau và Cần Giờ, có hệ rễ chống hình nơm đặc trưng.",
      en: "A dominant mangrove species of Ca Mau and Can Gio, with characteristic arching stilt roots.",
    },
    identification: {
      vi: "Rễ chống mọc từ thân cong xuống bùn. Lá dày, mọc đối. Trụ mầm dài phát triển ngay khi còn trên cây mẹ.",
      en: "Stilt roots arch from the trunk into the mud. Thick, opposite leaves. Long propagules germinate while still on the tree.",
    },
    habitat: {
      vi: "Bãi bùn ngập triều ven biển và cửa sông.",
      en: "Tidal mudflats along coasts and estuaries.",
    },
    uses: {
      vi: "Bảo vệ bờ biển, là nơi ương nuôi tôm cá. Gỗ dùng làm than và cừ.",
      en: "Coastal protection and fish/shrimp nursery habitat. Wood used for charcoal and poles.",
    },
    addedAt: "2026-11-02",
  },
  {
    slug: "melaleuca-cajuputi",
    kingdom: "flora",
    scientificName: "Melaleuca cajuputi",
    authority: "Powell",
    family: "Myrtaceae",
    name: { vi: "Tràm", en: "Cajeput tree" },
    otherNames: ["Tràm gió", "Tràm cừ"],
    group: { vi: "Cây gỗ", en: "Tree" },
    tags: ["native", "wetland", "medicinal", "fragrant", "wildlife", "full-sun", "water-loving"],
    regions: ["dbscl", "dong-nam-bo", "bac-trung-bo"],
    emoji: "🌳",
    hue: 80,
    summary: {
      vi: "Cây đặc trưng của rừng ngập phèn U Minh và Tràm Chim, là nơi làm tổ của nhiều loài chim nước.",
      en: "The signature tree of the acid-sulphate swamp forests of U Minh and Tram Chim, home to many waterbird colonies.",
    },
    identification: {
      vi: "Vỏ thân bong thành nhiều lớp mỏng màu trắng xám. Lá thơm khi vò. Hoa trắng dạng bàn chải.",
      en: "Papery, peeling whitish-grey bark. Aromatic leaves when crushed. White bottlebrush flowers.",
    },
    habitat: {
      vi: "Vùng đất ngập nước theo mùa, đất phèn.",
      en: "Seasonally flooded wetlands on acid-sulphate soils.",
    },
    uses: {
      vi: "Lá cất tinh dầu tràm. Thân làm cừ. Hoa cho mật ong.",
      en: "Leaves distilled for cajeput oil, trunks used as poles, flowers for honey.",
    },
    addedAt: "2026-10-28",
  },
  {
    slug: "nelumbo-nucifera",
    kingdom: "flora",
    scientificName: "Nelumbo nucifera",
    authority: "Gaertn.",
    family: "Nelumbonaceae",
    name: { vi: "Sen", en: "Sacred lotus" },
    group: { vi: "Cây thủy sinh", en: "Aquatic plant" },
    tags: ["native", "wetland", "edible", "medicinal", "ornamental", "fragrant", "full-sun", "water-loving"],
    regions: ["dbsh", "bac-trung-bo", "dbscl", "dong-nam-bo"],
    emoji: "🪷",
    hue: 340,
    summary: {
      vi: "Loài hoa gắn liền với văn hóa Việt Nam. Hầu hết các bộ phận của cây đều được sử dụng.",
      en: "A flower deeply rooted in Vietnamese culture. Almost every part of the plant is used.",
    },
    identification: {
      vi: "Lá tròn lớn vươn cao khỏi mặt nước, không thấm nước. Hoa hồng hoặc trắng, thơm. Gương sen chứa hạt.",
      en: "Large round water-repellent leaves held above the water. Fragrant pink or white flowers. Seed head holds the seeds.",
    },
    habitat: {
      vi: "Ao, hồ, đầm nước ngọt.",
      en: "Freshwater ponds, lakes and marshes.",
    },
    uses: {
      vi: "Hạt, ngó, củ dùng làm thực phẩm. Lá và tâm sen dùng làm trà. Hoa dùng ướp trà.",
      en: "Seeds, shoots and rhizomes are eaten. Leaves and embryos make tea. Flowers scent tea.",
    },
    addedAt: "2026-10-22",
  },
  {
    slug: "bauhinia-variegata",
    kingdom: "flora",
    scientificName: "Bauhinia variegata",
    authority: "L.",
    family: "Fabaceae",
    name: { vi: "Hoa ban", en: "Orchid tree" },
    otherNames: ["Ban trắng", "Móng bò sọc"],
    group: { vi: "Cây gỗ", en: "Tree" },
    tags: ["native", "ornamental", "edible", "street-tree", "full-sun", "moderate-water"],
    regions: ["tay-bac", "dong-bac"],
    iucn: "LC",
    emoji: "🤍",
    hue: 280,
    summary: {
      vi: "Loài hoa biểu tượng của núi rừng Tây Bắc, nở rộ vào khoảng tháng 2–3.",
      en: "The emblematic flower of the Northwest mountains, blooming around February–March.",
    },
    identification: {
      vi: "Lá xẻ đôi hình móng bò. Hoa 5 cánh màu trắng hoặc tím hồng, có vân.",
      en: "Two-lobed leaves like a cow's hoof. Five-petalled white or pinkish-purple flowers with veins.",
    },
    habitat: {
      vi: "Rừng thưa, sườn đồi vùng núi phía Bắc.",
      en: "Open forest and hillsides in the northern mountains.",
    },
    uses: {
      vi: "Hoa và lá non được người Thái chế biến thành món ăn. Cây trồng làm cây cảnh.",
      en: "Flowers and young leaves are cooked by the Thai ethnic group. Planted as an ornamental.",
    },
    addedAt: "2026-10-18",
  },
  {
    slug: "alstonia-scholaris",
    kingdom: "flora",
    scientificName: "Alstonia scholaris",
    authority: "(L.) R.Br.",
    family: "Apocynaceae",
    name: { vi: "Hoa sữa", en: "Blackboard tree" },
    otherNames: ["Mò cua", "Devil's tree"],
    group: { vi: "Cây gỗ", en: "Tree" },
    tags: ["native", "street-tree", "fragrant", "medicinal", "full-sun", "moderate-water"],
    regions: ["dbsh", "dong-bac", "bac-trung-bo", "tay-nguyen"],
    iucn: "LC",
    emoji: "🌼",
    hue: 75,
    summary: {
      vi: "Cây đường phố gắn với mùa thu Hà Nội. Hoa có hương rất nồng, nở khoảng tháng 10–11.",
      en: "The street tree of autumn in Hanoi, with a heavy scent when it blooms around October–November.",
    },
    identification: {
      vi: "Lá mọc vòng 5–7 lá, cành xếp thành tầng. Thân có nhựa mủ trắng. Hoa nhỏ màu trắng xanh, mọc thành chùm.",
      en: "Leaves in whorls of 5–7, branches in tiers. White latex. Clusters of small greenish-white flowers.",
    },
    habitat: {
      vi: "Rừng thứ sinh. Cây được trồng rộng rãi ở đô thị.",
      en: "Secondary forest. Widely planted in cities.",
    },
    uses: {
      vi: "Cây bóng mát. Vỏ được dùng trong y học cổ truyền. Không nên trồng sát cửa sổ vì mùi hoa quá nồng.",
      en: "Shade tree. Bark used in traditional medicine. Avoid planting next to windows because the scent is overpowering.",
    },
    addedAt: "2026-10-12",
  },
  {
    slug: "delonix-regia",
    kingdom: "flora",
    scientificName: "Delonix regia",
    authority: "(Bojer ex Hook.) Raf.",
    family: "Fabaceae",
    name: { vi: "Phượng vĩ", en: "Flame tree" },
    otherNames: ["Phượng đỏ", "Royal poinciana"],
    group: { vi: "Cây gỗ", en: "Tree" },
    tags: ["ornamental", "street-tree", "full-sun", "drought-tolerant"],
    regions: ["dbsh", "bac-trung-bo", "nam-trung-bo", "dong-nam-bo"],
    emoji: "🔥",
    hue: 10,
    summary: {
      vi: "Cây có nguồn gốc Madagascar. Hoa đỏ rực nở vào mùa hè nên phượng thường gắn với mùa thi và tuổi học trò.",
      en: "Native to Madagascar. Its fiery red summer blossoms are linked to exam season and school memories.",
    },
    identification: {
      vi: "Lá kép lông chim hai lần, lá chét rất nhỏ. Hoa đỏ cam, có một cánh lốm đốm trắng vàng. Quả đậu dài, dẹt, hóa gỗ.",
      en: "Bipinnate leaves with tiny leaflets. Red-orange flowers with one white-yellow spotted petal. Long, flat, woody pods.",
    },
    habitat: {
      vi: "Cây trồng ở sân trường, đường phố và công viên.",
      en: "Planted in schoolyards, streets and parks.",
    },
    uses: {
      vi: "Cây cảnh và cây bóng mát. Rễ nông, dễ đổ khi có bão, cần cắt tỉa định kỳ.",
      en: "Ornamental and shade tree. Shallow roots make it prone to falling in storms, so it needs regular pruning.",
    },
    addedAt: "2026-10-08",
  },
  {
    slug: "erythrophleum-fordii",
    kingdom: "flora",
    scientificName: "Erythrophleum fordii",
    authority: "Oliv.",
    family: "Fabaceae",
    name: { vi: "Lim xanh", en: "Ironwood (Lim)" },
    group: { vi: "Cây gỗ", en: "Tree" },
    tags: ["native", "timber", "full-sun", "moderate-water"],
    regions: ["dong-bac", "bac-trung-bo"],
    emoji: "🌳",
    hue: 95,
    summary: {
      vi: "Loài gỗ \"thiết mộc\" nổi tiếng, cực kỳ bền. Gỗ lim xưa được dùng làm đình, chùa và nhà cổ.",
      en: "A famous \"ironwood\" timber of exceptional durability, traditionally used for communal houses, pagodas and old homes.",
    },
    identification: {
      vi: "Lá kép lông chim hai lần. Lá non màu hồng tím. Hoa nhỏ màu vàng nhạt xếp thành bông dài. Quả đậu dẹt.",
      en: "Bipinnate leaves. Young leaves pinkish-purple. Small pale yellow flowers in long spikes. Flat pods.",
    },
    habitat: {
      vi: "Rừng thường xanh đất thấp ở miền Bắc và Bắc Trung Bộ.",
      en: "Lowland evergreen forest in the north and north-central regions.",
    },
    uses: {
      vi: "Gỗ xây dựng cao cấp. Hạt và vỏ cây có độc.",
      en: "Premium construction timber. Seeds and bark are toxic.",
    },
    addedAt: "2026-10-03",
  },
  {
    slug: "mimosa-pigra",
    kingdom: "flora",
    scientificName: "Mimosa pigra",
    authority: "L.",
    family: "Fabaceae",
    name: { vi: "Mai dương", en: "Giant sensitive plant" },
    otherNames: ["Trinh nữ đầm lầy", "Mai dương gai"],
    group: { vi: "Cây bụi", en: "Shrub" },
    tags: ["invasive", "wetland", "full-sun", "water-loving"],
    regions: ["dbscl", "dong-nam-bo", "tay-nguyen", "nam-trung-bo"],
    emoji: "⚠️",
    hue: 55,
    summary: {
      vi: "Loài ngoại lai xâm hại có nguồn gốc Trung Mỹ. Cây lấn chiếm đất ngập nước, đe dọa sinh cảnh của sếu tại Tràm Chim.",
      en: "An invasive species from tropical America that overruns wetlands, threatening sarus crane habitat at Tram Chim.",
    },
    identification: {
      vi: "Cây bụi có nhiều gai. Lá kép cụp lại khi chạm vào. Hoa hình cầu màu hồng tím. Quả có lông cứng, mọc thành chùm.",
      en: "Thorny shrub. Compound leaves fold when touched. Pink-purple ball flowers. Bristly pods in clusters.",
    },
    habitat: {
      vi: "Bờ sông, đầm lầy, vùng ngập nước.",
      en: "Riverbanks, swamps and floodplains.",
    },
    conservation: {
      vi: "Cần nhổ bỏ trước khi cây ra hạt. Không vận chuyển đất có lẫn hạt sang nơi khác.",
      en: "Remove before seeding. Do not move soil that contains seeds.",
    },
    addedAt: "2026-09-28",
  },
  {
    slug: "pontederia-crassipes",
    kingdom: "flora",
    scientificName: "Pontederia crassipes",
    authority: "Mart.",
    family: "Pontederiaceae",
    name: { vi: "Lục bình", en: "Water hyacinth" },
    otherNames: ["Bèo tây", "Bèo Nhật Bản", "Eichhornia crassipes"],
    group: { vi: "Cây thủy sinh", en: "Aquatic plant" },
    tags: ["invasive", "wetland", "ornamental", "full-sun", "water-loving"],
    regions: ["dbsh", "bac-trung-bo", "dbscl", "dong-nam-bo"],
    emoji: "💜",
    hue: 265,
    summary: {
      vi: "Cây thủy sinh có nguồn gốc Nam Mỹ, sinh sôi rất nhanh và gây tắc nghẽn sông ngòi, kênh rạch.",
      en: "A South American aquatic plant that multiplies rapidly and clogs rivers and canals.",
    },
    identification: {
      vi: "Cuống lá phình to, xốp giúp cây nổi. Hoa màu tím nhạt, cánh trên có đốm vàng.",
      en: "Swollen, spongy leaf stalks keep it afloat. Pale violet flowers with a yellow spot on the upper petal.",
    },
    habitat: {
      vi: "Sông, kênh, ao hồ nước ngọt và nước lợ nhẹ.",
      en: "Rivers, canals, freshwater and slightly brackish ponds.",
    },
    uses: {
      vi: "Thân phơi khô dùng đan lát thủ công mỹ nghệ, một hướng tận dụng loài xâm hại.",
      en: "Dried stems are woven into handicrafts, a way of putting the invasive plant to use.",
    },
    addedAt: "2026-09-20",
  },
];

export const coreSpecies: Species[] = rawSpecies.map((s) =>
  !s.traits && FLORA_TRAITS[s.slug] ? { ...s, traits: FLORA_TRAITS[s.slug] } : s,
);

const tvcqSpecies = loadTvcqSpecies();

/**
 * Merge curated vn-flora-fauna core species with 996 thuviencanhquan.vn landscape plants.
 * When a scientificName matches an existing core flora species, enrich the core species with
 * landscape metadata + multi-angle gallery while avoiding duplicate entries.
 */
const sciToTvcq = new Map<string, Species>();
const usedTvcqSlugs = new Set<string>();
for (const p of tvcqSpecies) {
  const key = p.scientificName.trim().toLowerCase();
  if (key && !sciToTvcq.has(key)) sciToTvcq.set(key, p);
}

const enrichedCore: Species[] = coreSpecies.map((s) => {
  if (s.kingdom !== "flora") return s;
  const match = sciToTvcq.get(s.scientificName.trim().toLowerCase());
  if (!match) return s;
  usedTvcqSlugs.add(match.slug);
  return {
    ...s,
    landscape: s.landscape ?? match.landscape,
    gallery: s.gallery ?? match.gallery,
    photo: s.photo ?? match.photo,
  };
});

const existingSlugs = new Set(enrichedCore.map((s) => s.slug));
const extraTvcq = tvcqSpecies.filter((p) => !usedTvcqSlugs.has(p.slug) && !existingSlugs.has(p.slug));

export const species: Species[] = [...enrichedCore, ...extraTvcq];

export function getSpecies(slug: string) {
  return species.find((s) => s.slug === slug);
}
