// Auto-ported from luc-diep-cay-xanh Typical Landscape Construction Details (32 Vietnamese TCVN details)
export type TechCategoryId = "planting" | "paving" | "drainage" | "water" | "lighting" | "furniture";

export type TechCategoryMeta = {
  label: string;
  labelEn: string;
  code: string;
  icon: string;
};

export type TechLayer = {
  no: number;
  name: string;
  spec: string;
  thickness?: string;
};

export type TechDetail = {
  id: string;
  code: string;
  category: TechCategoryId;
  title: string;
  titleEn: string;
  drawingType: string;
  scale: string;
  standards: string[];
  applications: string[];
  keySpecs: Record<string, string>;
  summary: string;
  layers: TechLayer[];
  qaChecklist: string[];
  boq: string;
};

const EN_LABELS: Record<TechCategoryId, string> = {
  planting: "Planting & Tree Pits",
  paving: "Paving & Hardscape",
  drainage: "Landscape Drainage",
  water: "Water Features & Ponds",
  lighting: "Landscape Lighting",
  furniture: "Site Furniture & Structures",
};

export const TECH_CATEGORIES: Record<TechCategoryId, TechCategoryMeta> = {
  planting: { ...{"label":"Trồng cây & Bồn cây","code":"CX","icon":"🌱"}, labelEn: EN_LABELS.planting },
  paving: { ...{"label":"Sân đường & Vật liệu lát","code":"SD","icon":"🧱"}, labelEn: EN_LABELS.paving },
  drainage: { ...{"label":"Thoát nước Cảnh quan","code":"TN","icon":"💧"}, labelEn: EN_LABELS.drainage },
  water: { ...{"label":"Cảnh quan Nước & Hồ","code":"MN","icon":"🌊"}, labelEn: EN_LABELS.water },
  lighting: { ...{"label":"Chiếu sáng Cảnh quan","code":"CS","icon":"💡"}, labelEn: EN_LABELS.lighting },
  furniture: { ...{"label":"Tiện ích & Kết cấu","code":"TI","icon":"🪑"}, labelEn: EN_LABELS.furniture },
};

export const TECH_DETAILS: TechDetail[] = [
  {
    "id": "ct-cx-01",
    "code": "CT-CX-01",
    "category": "planting",
    "title": "Hố trồng cây bóng mát & Hệ chống cọc cố định",
    "titleEn": "Shade Tree Planting Pit & Guying / Staking Detail",
    "drawingType": "tree-pit",
    "scale": "1:20",
    "standards": [
      "TCVN 9257:2012",
      "TCVN 4447:2012"
    ],
    "applications": [
      "Công viên / Đô thị",
      "Đường phố",
      "Biệt thự / Resort"
    ],
    "keySpecs": {
      "Kích thước hố": "D_bầu + 400–600 mm (thường 1200×1200×1000 mm)",
      "Lớp thoát nước đáy": "Đá 1x2 / sỏi dày 150 mm + vải địa kỹ thuật",
      "Chống cọc": "3 hoặc 4 cọc gỗ tràm Ø70–90 hoặc thép hộp, nghiêng 60°",
      "Bồi đắp cổ rễ": "Cổ rễ cao hơn mặt sân hoàn thiện 30–50 mm (chống lún)"
    },
    "summary": "Chi tiết chuẩn hố trồng cây tầng cao / tầm trung trên nền đất tự nhiên, đảm bảo thoát nước đáy hố, chống úng rễ và chống gió đổ trong 12 tháng đầu.",
    "layers": [
      {
        "no": 1,
        "name": "Hệ cọc chống 3–4 chân & đai đệm cao su",
        "spec": "Cọc gỗ tràm Ø80 dài 2.5–3.0m chôn sâu ≥500mm, bọc bố/cao su vị trí buộc thân tránh trầy vỏ",
        "thickness": "H = 2.0–2.5m"
      },
      {
        "no": 2,
        "name": "Lớp phủ gốc giữ ẩm (Mulch) & Bờ giữ nước",
        "spec": "Vỏ thông hoặc xơ dừa dày 50mm (chừa cách cổ thân 100mm tránh nấm cổ rễ)",
        "thickness": "50 mm"
      },
      {
        "no": 3,
        "name": "Bầu rễ cây & Ống tưới/thoáng khí đứng",
        "spec": "Tháo bỏ lưới nilon/bao tải không phân hủy; ống PVC Ø60 đục lỗ dẫn nước xuống đáy bầu",
        "thickness": "600–800 mm"
      },
      {
        "no": 4,
        "name": "Hỗn hợp đất trồng dinh dưỡng",
        "spec": "60% đất thịt sạch tơi xốp + 25% tro trấu/xơ dừa + 15% phân hữu cơ hoai mục + vôi bột xử lý nấm",
        "thickness": "Xung quanh bầu"
      },
      {
        "no": 5,
        "name": "Lớp vải địa kỹ thuật phân cách",
        "spec": "Vải địa không dệt ART12 (150g/m²) ngăn đất mịn trôi xuống làm tắc lớp sỏi đáy",
        "thickness": "1.2 mm"
      },
      {
        "no": 6,
        "name": "Lớp đá lọc thoát nước đáy hố",
        "spec": "Đá dăm 1x2 hoặc sỏi sông rửa sạch, tạo vùng đệm thoát nước mưa cho rễ",
        "thickness": "150 mm"
      }
    ],
    "qaChecklist": [
      "Kiểm tra thoát nước đáy hố (đổ nước đầy hố, phải rút trong vòng 24 giờ) trước khi hạ bầu.",
      "Cắt bỏ hoàn toàn dây nilon, lưới bọc bầu không tự hủy; giữ nguyên bầu đất không vỡ rễ cám.",
      "Đặt cổ rễ cao hơn cao độ hoàn thiện 30–50 mm để bù độ lún tự nhiên sau khi tưới đẫm.",
      "Đầm chặt đất xung quanh bầu kết hợp tưới nước theo từng lớp 300 mm để triệt tiêu túi khí."
    ],
    "boq": "1 hố chuẩn 1.2×1.2×1.0m: Đất trồng màu ~0.85 m³ · Phân hữu cơ ~80 kg · Đá 1x2 ~0.22 m³ · Vải địa ART12 ~2.0 m² · Cọc chống 3–4 cây."
  },
  {
    "id": "ct-cx-02",
    "code": "CT-CX-02",
    "category": "planting",
    "title": "Cấu tạo trồng cây trên sàn bê tông / Mái tầng hầm (Roof Garden)",
    "titleEn": "Green Roof / Podium Slab Planting Assembly",
    "drawingType": "roof-garden",
    "scale": "1:10",
    "standards": [
      "TCVN 9257:2012",
      "FLL Green Roof Guidelines"
    ],
    "applications": [
      "Chung cư / Mái tầng hầm",
      "Biệt thự / Resort",
      "Sân thượng"
    ],
    "keySpecs": {
      "Độ dốc sàn BTCT": "Tối thiểu 1.5% – 2.0% về phễu thu nước",
      "Vỉ thoát nước": "DrainCell / VersiCell HDPE dày 30 mm (chịu nén ≥80 tấn/m²)",
      "Chiều dày đất trồng": "Cỏ: 250–300mm · Bụi: 450–600mm · Cây lớn: 900–1200mm",
      "Trọng lượng ướt tham khảo": "Đất nhẹ bão hòa ~1,350–1,500 kg/m³ (kiểm tra kết cấu sàn)"
    },
    "summary": "Hệ cấu tạo 8 lớp chuẩn chống thấm – thoát nước – ngăn rễ cho vườn trên mái, sân vườn trên nóc tầng hầm chung cư và khách sạn cao tầng.",
    "layers": [
      {
        "no": 1,
        "name": "Lớp thực vật & Phủ bề mặt",
        "spec": "Cỏ nhung / cây bụi / cây tầm trung (tránh loài rễ cọc xâm hại mạnh như Ficus lớn)",
        "thickness": "Theo thiết kế"
      },
      {
        "no": 2,
        "name": "Lớp đất trồng nhẹ chuyên dụng (Growing Media)",
        "spec": "50% đất thịt nhẹ + 30% tro trấu/xơ dừa/perlite + 20% phân hữu cơ, giảm tải trọng sàn",
        "thickness": "300–1000 mm"
      },
      {
        "no": 3,
        "name": "Lớp cát sạch lọc trung gian (tùy chọn)",
        "spec": "Cát vàng hạt trung rửa sạch giúp tăng tốc độ tiêu nước đứng",
        "thickness": "50 mm"
      },
      {
        "no": 4,
        "name": "Vải địa kỹ thuật lọc đất",
        "spec": "Vải địa không dệt ART12–ART15 (150–200g/m²), vén cao lên thành bồn và chồng mí ≥150mm",
        "thickness": "1.5 mm"
      },
      {
        "no": 5,
        "name": "Vỉ nhựa thoát nước ngầm (Drainage Cell)",
        "spec": "Tấm nhựa HDPE rỗng kích thước 333×333×30mm hoặc 500×500×30mm khóa ngàm liên kết",
        "thickness": "30 mm"
      },
      {
        "no": 6,
        "name": "Lớp vữa bảo vệ chống thấm & Màng ngăn rễ",
        "spec": "Vữa xi măng M75–M100 có lưới thủy tinh gia cường + màng HDPE 0.5mm chống xuyên rễ",
        "thickness": "30 mm"
      },
      {
        "no": 7,
        "name": "Hệ chống thấm 2 lớp chuyên dụng",
        "spec": "Màng khò nóng Bitum SBS 4mm hoặc Polyurethane/Polyurea chống rễ, vén thành ≥300mm",
        "thickness": "3–4 mm"
      },
      {
        "no": 8,
        "name": "Lớp vữa tạo dốc & Sàn BTCT chống thấm W8",
        "spec": "Vữa tạo dốc 1.5%–2% hướng về phễu thu nước 2 tầng (thu mặt + thu đáy vỉ)",
        "thickness": "≥150 mm"
      }
    ],
    "qaChecklist": [
      "BẮT BUỘC thử ngâm nước chống thấm tối thiểu 48–72 giờ trước khi thi công lớp vữa bảo vệ.",
      "Lắp đặt phễu thu nước 2 tầng (có hộp kiểm tra/lưới chắn rác) tại tất cả điểm trũng của sàn.",
      "Xác nhận tải trọng hoạt tải + tĩnh tải đất bão hòa nước với kỹ sư kết cấu trước khi đổ đất.",
      "Vải địa kỹ thuật phải chồng mí tối thiểu 150 mm và vén lên thành tường bồn cao hơn mặt đất 50 mm."
    ],
    "boq": "Cho 1 m² vườn mái (đất 450mm): Chống thấm 1.15 m² · Vỉ DrainCell 30mm: 1.02 m² · Vải địa ART12: 1.2 m² · Đất trồng nhẹ: 0.45 m³."
  },
  {
    "id": "ct-cx-03",
    "code": "CT-CX-03",
    "category": "planting",
    "title": "Bồn cây vỉa hè, Ghi bảo vệ gốc & Tấm chắn rễ (Root Barrier)",
    "titleEn": "Urban Tree Pit with Tree Grate & Root Barrier",
    "drawingType": "tree-grate",
    "scale": "1:15",
    "standards": [
      "TCVN 9257:2012",
      "QCVN 07-4:2023"
    ],
    "applications": [
      "Đường phố",
      "Quảng trường",
      "Công viên / Đô thị"
    ],
    "keySpecs": {
      "Ô trống gốc cây": "1200×1200 mm hoặc 1500×1500 mm (lọt lòng thân ≥400 mm)",
      "Tấm ghi bảo vệ": "Gang cầu / Thép mạ kẽm nhúng nóng hoặc Sỏi nhựa thấm nước",
      "Tấm chắn rễ (Root Barrier)": "Tấm HDPE gân định hướng dày 1.5–2.0 mm, sâu 600 mm",
      "Khung đỡ": "Thép góc L50×50×5 mạ kẽm neo trên dầm viền BTCT"
    },
    "summary": "Giải pháp hố trồng cây đô thị trên vỉa hè đông người qua lại: vừa giữ mặt phẳng đi bộ an toàn, vừa ngăn rễ ngang ăn nông làm đội gạch lát và vỡ bó vỉa.",
    "layers": [
      {
        "no": 1,
        "name": "Tấm ghi chắn gốc (Tree Grate) 2–4 mảnh ghép",
        "spec": "Gang đúc sơn tĩnh điện hoặc thép cắt CNC dày 10mm, khe hở ≤12mm an toàn giày cao gót",
        "thickness": "25–30 mm"
      },
      {
        "no": 2,
        "name": "Khung thép đỡ L50×50×5 & Gờ bê tông viền",
        "spec": "Thép góc mạ kẽm nhúng nóng neo bằng râu thép vào thành bê tông M200 dày 120mm",
        "thickness": "50 mm"
      },
      {
        "no": 3,
        "name": "Lớp sỏi trang trí thấm khí bề mặt",
        "spec": "Sỏi cuội 20–40mm dày 60mm tạo khoảng thoáng khí và nước mưa thấm xuống bầu",
        "thickness": "60 mm"
      },
      {
        "no": 4,
        "name": "Tấm chắn rễ dọc (Root Barrier HDPE)",
        "spec": "Đặt sát chu vi hố sâu 600mm, gân đứng hướng vào trong ép rễ phát triển đâm sâu xuống dưới",
        "thickness": "H = 600 mm"
      },
      {
        "no": 5,
        "name": "Đất trồng kết cấu / Đất màu chuẩn",
        "spec": "Đất thịt trộn hữu cơ đảm bảo độ thoáng khí lâu dài cho vùng rễ đô thị",
        "thickness": "800–1000 mm"
      }
    ],
    "qaChecklist": [
      "Tấm ghi phải bằng phẳng hoàn toàn với cao độ đá lát vỉa hè (sai số ≤2 mm) tránh vấp ngã.",
      "Đảm bảo tấm ghi tháo lắp được 2–4 mảnh và vòng trong có thể nới rộng khi đường kính thân cây lớn lên.",
      "Gân nổi của tấm chắn rễ (Root Barrier) phải quay hướng vào phía gốc cây."
    ],
    "boq": "1 bồn 1.5×1.5m: Ghi gang/thép 1 bộ · Khung L50: 6 md · Root Barrier cao 60cm: 6 md · Sỏi cuội: 0.12 m³."
  },
  {
    "id": "ct-cx-04",
    "code": "CT-CX-04",
    "category": "planting",
    "title": "Chi tiết trồng thảm cỏ, cây bụi & Thanh chặn ranh (Lawn Edging)",
    "titleEn": "Turf, Shrub Bed & Landscape Edging Separation",
    "drawingType": "lawn-edging",
    "scale": "1:10",
    "standards": [
      "TCVN 9257:2012"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Công viên / Đô thị"
    ],
    "keySpecs": {
      "Đất trồng cỏ": "Đất thịt pha cát tơi xốp dày 150–200 mm (lu lèn nhẹ phẳng)",
      "Đất bồn cây bụi": "Đất màu giàu hữu cơ dày 300–400 mm",
      "Thanh chặn ranh (Edging)": "Nhôm định hình / HDPE dày 3–4mm cao 100–120mm, chốt neo a500mm",
      "Chênh cao độ": "Mép cỏ thấp hơn mặt đường dạo 15–20 mm để gom nước & tiện cắt cỏ"
    },
    "summary": "Chi tiết tách ranh sắc nét giữa thảm cỏ, bồn cây bụi phủ sỏi/mulch và đường dạo lát đá — ngăn cỏ lan sang bồn hoa và giữ dáng thiết kế bền đẹp nhiều năm.",
    "layers": [
      {
        "no": 1,
        "name": "Thảm cỏ nhung / Cỏ lá gừng hoàn thiện",
        "spec": "Trải thảm kín hoặc cấy mắt dày, lu lèn nhẹ tạo độ phẳng và tưới đẫm bám rễ",
        "thickness": "30–50 mm"
      },
      {
        "no": 2,
        "name": "Thanh chặn ranh cảnh quan (Landscape Edging)",
        "spec": "Thanh hợp kim nhôm dày 3mm hoặc nhựa HDPE cao 100mm, đóng cọc ghim mỗi 500mm theo đường cong mềm",
        "thickness": "H = 100 mm"
      },
      {
        "no": 3,
        "name": "Lớp phủ bồn bụi (Vỏ thông / Sỏi cuội)",
        "spec": "Phủ dày 50mm giúp giữ ẩm, hạn chế cỏ dại và làm sạch mặt bồn khi mưa lớn",
        "thickness": "50 mm"
      },
      {
        "no": 4,
        "name": "Đất màu dinh dưỡng tơi xốp",
        "spec": "Đất trồng sàn sạch đá rác + tro trấu + phân hữu cơ hoai mục, pH 5.8–6.8",
        "thickness": "200–350 mm"
      },
      {
        "no": 5,
        "name": "Đất nền hiện trạng xới tơi",
        "spec": "Cày xới mặt nền sâu 100mm trước khi đổ đất màu để chống tách lớp và đọng nước",
        "thickness": "100 mm"
      }
    ],
    "qaChecklist": [
      "Mép trên thanh chặn cỏ chỉ nhô cao hơn mặt đất 10–15 mm (ngang gốc cỏ) để lưỡi máy cắt cỏ không bị va chạm.",
      "Định tuyến đường cong mượt bằng ống nhựa dẻo trước khi ghim cố định thanh chặn ranh.",
      "Sàng sạch đá >20mm và xà bần xây dựng trong lớp đất trồng cỏ."
    ],
    "boq": "10 md ranh cỏ: Thanh chặn nhôm/HDPE 10 md + 20 chốt neo · 10 m² cỏ: Đất màu 1.5–2.0 m³ + 10 m² thảm cỏ."
  },
  {
    "id": "ct-cx-05",
    "code": "CT-CX-05",
    "category": "planting",
    "title": "Cấu tạo tường cây đứng (Vertical Green Wall — Hệ Module)",
    "titleEn": "Modular Vertical Green Wall with Drip Irrigation",
    "drawingType": "green-wall",
    "scale": "1:10",
    "standards": [
      "TCVN 9257:2012"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Chung cư / Mái tầng hầm",
      "Nội thất / Sảnh"
    ],
    "keySpecs": {
      "Tổng chiều dày hệ": "180 – 230 mm (tính cả cây trưởng thành ~350 mm)",
      "Trọng lượng bão hòa": "45 – 65 kg/m² (hệ module giá thể nhẹ)",
      "Tưới tự động": "Ống nhỏ giọt bù áp 2L/h đặt mỗi hàng, van điện từ + hẹn giờ",
      "Thu nước hồi lưu": "Máng inox 304 dưới chân tường dẫn về phễu thoát sàn"
    },
    "summary": "Giải pháp phủ xanh mặt đứng kiến trúc bằng khung thép mạ kẽm, tấm chống ẩm và chậu module tháo lắp độc lập giúp bảo trì thay cây cực nhanh.",
    "layers": [
      {
        "no": 1,
        "name": "Module chậu nhựa HDPE & Giá thể nhẹ",
        "spec": "Chậu nghiêng 30–45° gắn ngàm lên thanh ray; giá thể xơ dừa + perlite + vỏ thông (không dùng đất nặng)",
        "thickness": "130–150 mm"
      },
      {
        "no": 2,
        "name": "Hệ ống tưới nhỏ giọt bù áp",
        "spec": "Ống LDPE Ø16 chạy từng tầng chậu, có đầu lọc đĩa & bộ châm phân tự động Venturi",
        "thickness": "Ø16 mm"
      },
      {
        "no": 3,
        "name": "Tấm chống ẩm PVC Foam / Alumex",
        "spec": "Tấm PVC Foam dày 10mm bắt kín trên khung thép ngăn ẩm thẩm thấu vào tường chính",
        "thickness": "10 mm"
      },
      {
        "no": 4,
        "name": "Khung xương thép hộp mạ kẽm",
        "spec": "Thép hộp 30×30×1.4mm sơn chống gỉ 2 lớp, bắt nở inox vào tường cách tường 20–30mm thoáng khí",
        "thickness": "30 mm"
      },
      {
        "no": 5,
        "name": "Tường xây / BTCT đã chống thấm",
        "spec": "Quét 2 lớp chống thấm gốc xi măng-polymer trên toàn bộ diện tích sau khung",
        "thickness": "Theo kết cấu"
      },
      {
        "no": 6,
        "name": "Máng thu nước thừa bằng Inox 304",
        "spec": "Rộng 200mm, sâu 100mm đặt chân tường có ống thoát Ø42–60mm về hố ga",
        "thickness": "Dày 1.0 mm"
      }
    ],
    "qaChecklist": [
      "Kiểm tra áp lực đồng đều của hệ tưới nhỏ giọt ở tầng trên cùng và tầng dưới cùng trước khi treo cây.",
      "Đảm bảo khe thoáng 20–30 mm giữa tấm PVC và tường chính chống đọng ẩm mốc.",
      "Với tường cây trong nhà, bố trí đèn chiếu sáng quang hợp (Grow Light 4000K–5000K, 1500–2500 lux)."
    ],
    "boq": "1 m² tường xanh: Khung thép ~3.5 md · Tấm PVC 10mm: 1.05 m² · Module chậu: 25–36 bầu/m² · Ống tưới LDPE: 2.5 md."
  },
  {
    "id": "ct-sd-01",
    "code": "CT-SD-01",
    "category": "paving",
    "title": "Mặt cắt đường dạo bộ lát đá tự nhiên Granite / Bazan",
    "titleEn": "Pedestrian Natural Stone Paving Cross-Section",
    "drawingType": "paving-pedestrian",
    "scale": "1:10",
    "standards": [
      "TCVN 4447:2012",
      "TCVN 7957:2008"
    ],
    "applications": [
      "Công viên / Đô thị",
      "Biệt thự / Resort",
      "Đường dạo / Quảng trường"
    ],
    "keySpecs": {
      "Tổng chiều dày kết cấu": "260 mm (chưa kể nền đất)",
      "Đá hoàn thiện": "Granite / Bazan khò mặt hoặc băm nhám dày 30 mm (chống trượt R11)",
      "Độ dốc thoát nước": "1.5% – 2.0% (dốc 1 mái hoặc 2 mái hình mui luyện)",
      "Khe co giãn": "Bố trí khe co giãn 10mm mỗi 6–8 m theo chiều dài đường"
    },
    "summary": "Kết cấu chuẩn đường dạo bộ sân vườn, vỉa hè công viên và quảng trường chịu tải người đi bộ & xe đẩy bảo dưỡng, độ bền >20 năm.",
    "layers": [
      {
        "no": 1,
        "name": "Đá tự nhiên hoàn thiện chống trượt",
        "spec": "Đá Granite / Bazan khò lửa hoặc băm mặt dày 30mm, mạch chít vữa xi măng màu 3–5mm",
        "thickness": "30 mm"
      },
      {
        "no": 2,
        "name": "Lớp vữa xi măng lát đá",
        "spec": "Vữa xi măng cát vàng M75 trải đều, tưới hồ dầu liên kết đáy viên đá",
        "thickness": "30 mm"
      },
      {
        "no": 3,
        "name": "Lớp bê tông nền kết cấu",
        "spec": "Bê tông đá 1x2 M150–M200 (cắt khe co giãn mặt bê tông mỗi 6m)",
        "thickness": "100 mm"
      },
      {
        "no": 4,
        "name": "Lớp cấp phối đá dăm đệm",
        "spec": "Cấp phối đá dăm loại 1 (Dmax 25mm) đầm chặt K95",
        "thickness": "100 mm"
      },
      {
        "no": 5,
        "name": "Nền đất tự nhiên đầm chặt",
        "spec": "Bóc hữu cơ, lu lèn / đầm cóc đạt độ chặt K90–K95",
        "thickness": "Nền hiện trạng"
      }
    ],
    "qaChecklist": [
      "Tuyệt đối dùng bề mặt đá khò lửa/băm nhám ngoài trời (không dùng đá mài bóng gây trơn trượt khi mưa).",
      "Kiểm tra độ rỗng dưới viên đá (gõ búa cao su không có tiếng bộp) tránh nứt vỡ góc đá.",
      "Cắt khe co giãn thẳng hàng với mạch đá và bơm keo Polyurethane đàn hồi chịu UV."
    ],
    "boq": "1 m² đường dạo: Đá dày 30mm: 1.05 m² · Vữa M75: 0.032 m³ · Bê tông M150: 0.10 m³ · Cấp phối đá dăm: 0.12 m³."
  },
  {
    "id": "ct-sd-02",
    "code": "CT-SD-02",
    "category": "paving",
    "title": "Mặt cắt sân đường chịu tải xe ô tô / Xe PCCC (Đá Cubic / Gạch Block)",
    "titleEn": "Vehicular & Fire-Truck Heavy Duty Stone Paving",
    "drawingType": "paving-vehicular",
    "scale": "1:10",
    "standards": [
      "TCVN 4054:2005",
      "QCVN 06:2022/BXD"
    ],
    "applications": [
      "Chung cư / Mái tầng hầm",
      "Đường phố",
      "Biệt thự / Resort"
    ],
    "keySpecs": {
      "Tải trọng thiết kế": "Xe ô tô & Xe chữa cháy trục 10–13 tấn",
      "Vật liệu mặt": "Đá Cubic Bazan 100×100×80 mm hoặc Granite dày 50–80 mm",
      "Bản bê tông cốt thép": "BTCT M250–M300 dày 150–180 mm, 1–2 lớp thép Ø10 a200",
      "Độ chặt nền cấp phối": "Đá cấp phối loại 1 dày 150–200 mm, K ≥ 98%"
    },
    "summary": "Kết cấu sân đường nội bộ, sảnh đón drop-off và đường xe cứu hỏa lát đá Cubic hoặc gạch tự chèn cường độ cao không bị lún vệt bánh xe.",
    "layers": [
      {
        "no": 1,
        "name": "Đá Cubic tự nhiên / Gạch tự chèn M350",
        "spec": "Đá Cubic 100×100×80mm xếp kiểu rẻ quạt/chạy thẳng, chèn mạch cát hạt mịn hoặc vữa khô 8–10mm",
        "thickness": "80 mm"
      },
      {
        "no": 2,
        "name": "Lớp cát đệm / Vữa bán khô",
        "spec": "Vữa xi măng cát trộn khô tỷ lệ 1:4 đầm rung phẳng bám chặt chân viên Cubic",
        "thickness": "40 mm"
      },
      {
        "no": 3,
        "name": "Bản bê tông cốt thép chịu lực",
        "spec": "BTCT M250–M300 đá 1x2, thép lưới Ø10 a200 (2 lớp nếu xe PCCC), có khe lún a6m",
        "thickness": "160 mm"
      },
      {
        "no": 4,
        "name": "Lớp nilon lót chống mất nước xi măng",
        "spec": "Màng PE tái sinh 1 lớp ngăn nước xi măng thấm xuống đá dăm",
        "thickness": "0.2 mm"
      },
      {
        "no": 5,
        "name": "Lớp cấp phối đá dăm loại 1",
        "spec": "Cấp phối đá dăm Dmax 37.5mm lu lèn đạt K98",
        "thickness": "150 mm"
      },
      {
        "no": 6,
        "name": "Nền đất đầm chặt K95",
        "spec": "Thay đất yếu nếu có, kiểm tra mô đun đàn hồi E0 ≥ 40 MPa",
        "thickness": "Nền hiện trạng"
      }
    ],
    "qaChecklist": [
      "Với đường xe PCCC, chiều rộng thông thủy ≥3.5m, bán kính quay xe và tải trọng trục phải đạt chuẩn QCVN 06.",
      "Đầm rung mặt đá Cubic sau khi rải cát/vữa chèn khe để các viên khóa chặt nhau.",
      "Lắp đặt bó vỉa khóa biên chắc chắn hai bên mép đường trước khi lát để tránh xô ngang."
    ],
    "boq": "1 m² đường xe: Đá Cubic 80mm: ~92–100 viên · Vữa khô: 0.045 m³ · BTCT M250: 0.16 m³ · Thép Ø10: ~12 kg · Đá dăm: 0.18 m³."
  },
  {
    "id": "ct-sd-03",
    "code": "CT-SD-03",
    "category": "paving",
    "title": "Chi tiết bó vỉa đá Granite (Bó vỉa vát & Bó vỉa đứng)",
    "titleEn": "Granite Curb Installation & Haunching Detail",
    "drawingType": "curb-detail",
    "scale": "1:10",
    "standards": [
      "TCVN 10379:2014"
    ],
    "applications": [
      "Đường phố",
      "Công viên / Đô thị",
      "Đường dạo / Quảng trường"
    ],
    "keySpecs": {
      "Quy cách phổ biến": "180×220×1000 mm (vỉa hè) · 230×260×1000 mm (đường xe)",
      "Đệm đáy bê tông": "Bê tông M150 đá 1x2 dày 100 mm, rộng hơn bó vỉa mỗi bên 100 mm",
      "Lưng bê tông khóa sau": "Bê tông M150 vát 45° cao tối thiểu 1/2 chiều cao viên bó vỉa",
      "Mạch nối giữa các viên": "Rộng 10 mm chèn vữa M100, khe co giãn mỗi 6–10 m"
    },
    "summary": "Chi tiết đặt và khóa lưng bó vỉa đá tự nhiên ngăn xô lệch, nứt vỡ do xe leo lề hoặc sạt nền đất trồng cây phía sau.",
    "layers": [
      {
        "no": 1,
        "name": "Viên bó vỉa đá Granite tự nhiên",
        "spec": "Bề mặt khò/băm, vát cạnh trên 20×20mm hoặc bo cong R20 chống sứt mẻ khi va chạm",
        "thickness": "180×220 mm"
      },
      {
        "no": 2,
        "name": "Lớp vữa căn chỉnh cao độ",
        "spec": "Vữa xi măng M100 dày 20mm để căn phẳng theo dây căng chuẩn",
        "thickness": "20 mm"
      },
      {
        "no": 3,
        "name": "Khối bê tông khóa lưng (Concrete Haunch)",
        "spec": "Bê tông M150 đắp phía sau cao tối thiểu 120–150mm, dày chân 150mm chống xô ngang",
        "thickness": "150×150 mm"
      },
      {
        "no": 4,
        "name": "Móng đệm bê tông dưới bó vỉa",
        "spec": "Bê tông M150 đá 1x2 chạy liên tục dọc tuyến bó vỉa",
        "thickness": "100 mm"
      },
      {
        "no": 5,
        "name": "Lớp cấp phối đá dăm nền",
        "spec": "Đầm chặt K95 tạo nền đồng nhất không lún cục bộ",
        "thickness": "100 mm"
      }
    ],
    "qaChecklist": [
      "Tại vị trí lối qua đường cho người khuyết tật / xe đẩy, hạ bó vỉa vuốt dốc ≤1:12 (8.3%) kết hợp gạch dẫn hướng.",
      "Tuyến bó vỉa cong R < 15m phải đặt gia công viên cong hoặc cắt ngắn 500 mm để đường cong mượt.",
      "Kiểm tra tim tuyến và cao độ bằng máy thủy bình trước khi đổ bê tông khóa lưng."
    ],
    "boq": "1 md bó vỉa 180×220: Đá bó vỉa 1 md · Bê tông M150 (đáy + khóa lưng): ~0.065 m³ · Vữa chèn mạch: ~0.008 m³."
  },
  {
    "id": "ct-sd-04",
    "code": "CT-SD-04",
    "category": "paving",
    "title": "Chi tiết bậc tam cấp ngoài trời, Rãnh chống trượt & Đèn hắt bậc",
    "titleEn": "Exterior Landscape Steps with Anti-Slip Grooves & Recessed LED",
    "drawingType": "steps-detail",
    "scale": "1:10",
    "standards": [
      "QCVN 10:2014/BXD",
      "TCVN 4319:2012"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Công viên / Đô thị",
      "Đường dạo / Quảng trường"
    ],
    "keySpecs": {
      "Kích thước bậc chuẩn ngoài trời": "Mặt bậc (Tread) 320–380 mm · Cổ bậc (Riser) 130–150 mm",
      "Độ dốc mặt bậc": "Dốc ra mũi bậc 1.0% – 1.5% (3–5 mm) tránh đọng nước mưa",
      "Chống trượt mũi bậc": "Xẻ 3 rãnh song song 5×3 mm hoặc khò nhám sâu",
      "Mũi bậc vươn (Shadow Gap)": "Vươn 20–30 mm giấu thanh nhôm LED IP67 24V"
    },
    "summary": "Cấu tạo bậc cấp cảnh quan chuẩn nhân trắc ngoài trời: mặt rộng êm chân, thoát nước tốt, chống trượt an toàn và tích hợp khe hắt sáng ban đêm tinh tế.",
    "layers": [
      {
        "no": 1,
        "name": "Đá lát mặt bậc & Rãnh chống trượt",
        "spec": "Đá Granite khò mặt dày 30mm, vát cạnh 3×3mm, xẻ 3 rãnh cách mũi bậc 30mm",
        "thickness": "30 mm"
      },
      {
        "no": 2,
        "name": "Đá ốp cổ bậc & Khe đèn LED âm mũi bậc",
        "spec": "Đá dày 20mm thụt lùi 25mm tạo khe gắn thanh nhôm LED IP67 3000K hắt xuống mặt bậc dưới",
        "thickness": "20 mm"
      },
      {
        "no": 3,
        "name": "Vữa dán lát & Keo dán đá ngoài trời",
        "spec": "Vữa M75 dày 25mm cho mặt bậc + keo dán đá C2TES1 cho cổ bậc đứng chống bong",
        "thickness": "25 mm"
      },
      {
        "no": 4,
        "name": "Bản thang & Gối móng BTCT",
        "spec": "BTCT M250 đá 1x2, thép Ø10 a150, có dầm khóa chân bậc sâu ≥300mm chống trượt sụt",
        "thickness": "120–150 mm"
      },
      {
        "no": 5,
        "name": "Bê tông lót & Đá cấp phối đầm chặt",
        "spec": "Bê tông lót M100 dày 100mm trên nền đất/cấp phối đầm chặt K95",
        "thickness": "100 mm"
      }
    ],
    "qaChecklist": [
      "Tất cả cổ bậc trong cùng 1 vế thang phải có chiều cao bằng nhau tuyệt đối (sai số ≤3 mm) để tránh hụt chân.",
      "Công thức nhân trắc ngoài trời tối ưu: 2×H + B = 620–660 mm (với H ≤ 150 mm).",
      "Mặt bậc nghiêng nhẹ 1% ra phía trước, tuyệt đối không để lõm hoặc dốc ngược vào cổ bậc."
    ],
    "boq": "1 md bậc (B=350, H=150): Đá mặt 30mm: 0.38 m² · Đá cổ 20mm: 0.15 m² · BTCT M250: ~0.09 m³ · LED IP67: 1 md."
  },
  {
    "id": "ct-sd-05",
    "code": "CT-SD-05",
    "category": "paving",
    "title": "Chi tiết sàn gỗ nhựa ngoài trời (WPC Decking) & Hệ khung nâng",
    "titleEn": "Outdoor WPC Decking on Galvanized Steel Joists / Pedestals",
    "drawingType": "wpc-decking",
    "scale": "1:10",
    "standards": [
      "ASTM D7032"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Chung cư / Mái tầng hầm",
      "Cảnh quan nước"
    ],
    "keySpecs": {
      "Thanh sàn WPC": "140×25 mm (đặc cho khu đông người/hồ bơi, rỗng cho sân vườn)",
      "Bước khung đà (Joist Spacing)": "300 – 350 mm (tính từ tim đến tim, không vượt quá 350 mm)",
      "Khe giãn nở dọc / ngang": "Khe hở giữa 2 thanh 5–6 mm · Khe đầu nối 5 mm · Cách tường 10 mm",
      "Độ dốc nền thoát nước dưới sàn": "Nền bê tông bên dưới dốc 1.5% về rãnh thu nước"
    },
    "summary": "Cấu tạo chuẩn sàn gỗ nhựa composite ven hồ bơi, sân thượng và cầu dạo gỗ trên khung thép hộp mạ kẽm hoặc chân đế nhựa điều chỉnh cao độ chống ngập ẩm.",
    "layers": [
      {
        "no": 1,
        "name": "Thanh ván sàn gỗ nhựa WPC + Chốt ẩn Inox/Nhựa",
        "spec": "WPC dày 25mm bề mặt sọc chống trượt, liên kết bằng ke chữ T Inox 304 ẩn trong rãnh hông",
        "thickness": "25 mm"
      },
      {
        "no": 2,
        "name": "Hệ xà gồ / Đà phụ thép hộp mạ kẽm",
        "spec": "Thép hộp mạ kẽm nhúng nóng 40×40×1.8mm (hoặc Inox 304 gần biển), bước tim a350mm",
        "thickness": "40 mm"
      },
      {
        "no": 3,
        "name": "Dầm chính / Chân đế tăng chỉnh cao độ (Pedestal)",
        "spec": "Chân đế nhựa PP chịu lực điều chỉnh cao độ 35–150mm hoặc đệm cao su EPDM kê dầm",
        "thickness": "40–120 mm"
      },
      {
        "no": 4,
        "name": "Nền bê tông thoát nước hoàn thiện",
        "spec": "Bê tông M150–M200 dày 100mm đánh dốc 1.5% và chống thấm (nếu là mái tầng hầm)",
        "thickness": "100 mm"
      }
    ],
    "qaChecklist": [
      "Tại vị trí nối đầu 2 thanh WPC, BẮT BUỘC đặt 2 thanh đà song song (mỗi đầu thanh gối riêng 1 đà + chốt riêng).",
      "Không lắp sàn WPC sát kín xuống nền bê tông không thoát nước (dễ cong vênh do chênh ẩm mặt trên/dưới).",
      "Khu vực sát biển phải dùng ốc vít và chốt Inox 316 chống gỉ muối."
    ],
    "boq": "1 m² sàn WPC: Thanh 140×25: ~6.8 md · Chốt ke ẩn: ~22 cái · Thép hộp 40×40: ~3.2 md · Chân đế: ~5–6 cái."
  },
  {
    "id": "ct-tn-01",
    "code": "CT-TN-01",
    "category": "drainage",
    "title": "Mương thoát nước rãnh khe ẩn bằng Inox 304 (Slot Drain)",
    "titleEn": "Hidden Stainless Steel Slot Drain Detail",
    "drawingType": "slot-drain",
    "scale": "1:5",
    "standards": [
      "TCVN 7957:2008"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Đường dạo / Quảng trường",
      "Chung cư / Mái tầng hầm"
    ],
    "keySpecs": {
      "Bề rộng khe thu nước": "15 – 20 mm (liên mạch, ẩn tinh tế theo đường ron đá lát)",
      "Vật liệu cổ khe": "Inox 304 dày 1.5–2.0 mm (khu ven biển dùng Inox 316)",
      "Độ dốc đáy mương": "Tối thiểu i = 0.5% về hố ga có giỏ chắn rác (khoảng cách ≤15 m)",
      "Tiết diện lòng mương": "Rộng 150–200 mm × Sâu 200–350 mm"
    },
    "summary": "Giải pháp thu nước mặt thẩm mỹ cao cấp cho quảng trường, sảnh khách sạn và sân hồ bơi — loại bỏ hoàn toàn nắp ghi lộ thiên mà vẫn đảm bảo lưu lượng thoát nước mưa.",
    "layers": [
      {
        "no": 1,
        "name": "Khung rãnh khe Inox 304 chữ L/T âm đá",
        "spec": "Khe hở 18mm, thanh giằng ngang chống ép khép khe a300mm, lát đá áp sát 2 mép khe",
        "thickness": "W = 18 mm"
      },
      {
        "no": 2,
        "name": "Đá lát hoàn thiện & Vữa chèn mép khe",
        "spec": "Cắt cạnh đá phẳng mịn, bo mép 2mm dọc theo rãnh khe Inox",
        "thickness": "30 mm"
      },
      {
        "no": 3,
        "name": "Thân mương thu nước BTCT / Polymer Concrete",
        "spec": "Thành dày 100–120mm, trát chống thấm láng mịn bên trong tạo dốc đáy ≥0.5%",
        "thickness": "200×250 mm"
      },
      {
        "no": 4,
        "name": "Lớp bê tông lót đáy mương",
        "spec": "Bê tông đá 1x2 M100–M150 dày 100mm trên nền đầm chặt K95",
        "thickness": "100 mm"
      }
    ],
    "qaChecklist": [
      "Bắt buộc bố trí hố thăm nắp âm lát đá (Access Box) có rọ lọc rác mỗi 10–15 m và tại các góc chuyển hướng để thông rửa định kỳ.",
      "Chèn xốp bảo vệ khe rãnh trong suốt quá trình lát đá và chít mạch để vữa không rơi làm tắc mương.",
      "Nền sân hai bên dốc tối thiểu 1.5% hướng về trục rãnh khe."
    ],
    "boq": "1 md rãnh khe: Cổ khe Inox 304: 1 md · BTCT thân mương: ~0.09 m³ · Cứ 12 md bố trí 1 hộp thăm lọc rác Inox."
  },
  {
    "id": "ct-tn-02",
    "code": "CT-TN-02",
    "category": "drainage",
    "title": "Rãnh thoát nước ngầm bãi cỏ bằng ống đục lỗ (French Drain)",
    "titleEn": "Sub-Soil Perforated Pipe Drainage (French Drain)",
    "drawingType": "french-drain",
    "scale": "1:10",
    "standards": [
      "TCVN 7957:2008"
    ],
    "applications": [
      "Công viên / Đô thị",
      "Biệt thự / Resort",
      "Hạ tầng kỹ thuật"
    ],
    "keySpecs": {
      "Đường kính ống đục lỗ": "HDPE gân xoắn / uPVC Ø90 – Ø110 mm (đục lỗ nửa trên/hông)",
      "Độ dốc đặt ống": "i = 0.5% – 1.0% chảy về hố ga gần nhất",
      "Vật liệu lọc bao quanh": "Đá dăm 1x2 hoặc sỏi 10–20 mm dày tối thiểu 150 mm quanh ống",
      "Khoảng cách giữa các tuyến xương cá": "6 – 10 m tùy độ thấm của đất nền"
    },
    "summary": "Hệ thống tiêu úng ngầm dạng xương cá cho đồi cỏ công viên, sân bóng và vùng đất sét khó thấm — giữ bãi cỏ luôn khô ráo không lầy lội sau mưa lớn.",
    "layers": [
      {
        "no": 1,
        "name": "Thảm cỏ & Lớp đất trồng pha cát",
        "spec": "Đất thịt pha cát tăng độ thấm đứng, dày 150–200mm phía trên rãnh đá",
        "thickness": "180 mm"
      },
      {
        "no": 2,
        "name": "Vải địa kỹ thuật bọc kín rãnh lọc (Burrito Wrap)",
        "spec": "Vải địa không dệt ART12 (150g/m²) phủ kín 4 mặt, chồng mí phía trên ≥200mm ngăn bùn đất chui vào đá",
        "thickness": "1.2 mm"
      },
      {
        "no": 3,
        "name": "Lớp đá dăm lọc 1x2 rửa sạch",
        "spec": "Đá 1x2 không lẫn bột đá, bao dày tối thiểu 150mm trên đỉnh và 100mm hai bên + đáy ống",
        "thickness": "350×400 mm"
      },
      {
        "no": 4,
        "name": "Ống thu nước ngầm đục lỗ",
        "spec": "Ống HDPE gân xoắn Ø90/110 có lỗ khe thấm, đấu nối chữ Y góc 45° về hố ga",
        "thickness": "Ø110 mm"
      },
      {
        "no": 5,
        "name": "Đáy rãnh đất đào tạo dốc chuẩn",
        "spec": "Đào sâu 550–650mm, tạo dốc đáy liên tục ≥0.5% không võng cục bộ",
        "thickness": "Nền đào"
      }
    ],
    "qaChecklist": [
      "Không bọc vải địa sát trực tiếp quanh lỗ ống (dễ tắc màng sinh học); hãy bọc quanh toàn bộ khối đá dăm lọc.",
      "Đá dăm 1x2 phải được rửa sạch bụi đá trước khi đổ vào rãnh.",
      "Đầu tuyến ống nên có nắp bịt hoặc ống thông rửa nhô mặt đất có nắp chụp ẩn."
    ],
    "boq": "1 md rãnh 0.4×0.6m: Ống HDPE đục lỗ Ø110: 1 md · Đá 1x2: 0.15 m³ · Vải địa ART12: 1.8 m²."
  },
  {
    "id": "ct-tn-03",
    "code": "CT-TN-03",
    "category": "drainage",
    "title": "Hố ga thu nước sân vườn nắp âm lát đá (Recessed Catch Basin)",
    "titleEn": "Landscaped Catch Basin with Recessed Stone Cover",
    "drawingType": "catch-basin",
    "scale": "1:10",
    "standards": [
      "TCVN 7957:2008"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Công viên / Đô thị",
      "Hạ tầng kỹ thuật"
    ],
    "keySpecs": {
      "Kích thước lọt lòng": "400×400 mm hoặc 500×500 mm",
      "Hố lắng cặn (Sump)": "Sâu tối thiểu 250 – 300 mm tính từ đáy ống thoát ra",
      "Khay nắp âm lát đá": "Khung + khay Inox 304 dày 2.0 mm, sâu 50–60 mm, có tay móc nâng ẩn",
      "Lưới chắn rác": "Giỏ inox 304 đặt dưới cổ thu ngăn lá cây trôi xuống cống chính"
    },
    "summary": "Hố ga thu và lắng bùn sân vườn có nắp khay inox âm lát đá đồng bộ hoa văn mặt sân, đảm bảo thẩm mỹ kiến trúc cao mà vẫn dễ mở vệ sinh.",
    "layers": [
      {
        "no": 1,
        "name": "Khay nắp Inox 304 âm lát đá đồng bộ",
        "spec": "Đá lát dày 30mm + vữa M100 trong khay Inox, khe viền mảnh 4mm + lỗ khóa nâng 2 bên",
        "thickness": "60 mm"
      },
      {
        "no": 2,
        "name": "Thành hố ga BTCT / Gạch thẻ xây vữa M100",
        "spec": "Dày 150–200mm, trát vữa xi măng chống thấm dày 20mm cả trong và ngoài",
        "thickness": "150 mm"
      },
      {
        "no": 3,
        "name": "Ống vào / Ống ra uPVC & Giỏ chắn rác",
        "spec": "Ống ra Ø114–Ø160 đặt thấp hơn ống vào ≥30mm; cổ ống chèn vữa không co ngót SikaGrout",
        "thickness": "Ø114–160 mm"
      },
      {
        "no": 4,
        "name": "Đáy hố lắng bùn (Sump) & Bản đáy BTCT",
        "spec": "Bản đáy BTCT M200 dày 150mm + bê tông lót M100 dày 100mm, sâu hơn đáy ống ra 300mm",
        "thickness": "250 mm"
      }
    ],
    "qaChecklist": [
      "Mạch đá trên khay nắp phải căn trùng tuyệt đối với hướng vân và mạch đá của nền sân xung quanh.",
      "Đảm bảo trọng lượng khay nắp sau khi lát đá ≤40 kg để 1–2 người có thể nhấc lên vệ sinh dễ dàng.",
      "Chống thấm cổ ống xuyên thành hố ga bằng thanh trương nở + vữa không co ngót."
    ],
    "boq": "1 hố ga 500×500×800mm: Bộ khung khay Inox 304: 1 bộ · BTCT M200: ~0.28 m³ · Giỏ rác Inox: 1 cái."
  },
  {
    "id": "ct-tn-04",
    "code": "CT-TN-04",
    "category": "drainage",
    "title": "Mương thu nước nắp ghi gang / Đá xẻ rãnh chịu lực",
    "titleEn": "Heavy-Duty Grated Trench Drain Detail",
    "drawingType": "grated-drain",
    "scale": "1:10",
    "standards": [
      "EN 124 (B125 / D400)",
      "TCVN 7957:2008"
    ],
    "applications": [
      "Đường phố",
      "Chung cư / Mái tầng hầm",
      "Hạ tầng kỹ thuật"
    ],
    "keySpecs": {
      "Cấp tải trọng nắp ghi": "B125 (12.5 tấn — vỉa hè/xe con) · D400 (40 tấn — đường xe lớn)",
      "Bề rộng lòng mương": "200 – 300 mm",
      "Khung gờ đỡ nắp": "Thép góc L50×50×5 mạ kẽm nhúng nóng có râu neo vào thành BTCT",
      "Khe rãnh nắp ghi": "Rộng 12–15 mm (chống kẹt bánh xe đạp/xe lăn)"
    },
    "summary": "Mương cắt ngang cửa dốc hầm, lối vào ô tô và tuyến đường rộng giúp thu nhanh lưu lượng nước mưa lớn mà không bị tràn qua mặt đường.",
    "layers": [
      {
        "no": 1,
        "name": "Nắp ghi gang cầu / Đá Granite xẻ rãnh chịu lực",
        "spec": "Gang cầu sơn đen chống gỉ (có khóa chống ồn cao su EPDM) hoặc đá Granite dày 50mm xẻ rãnh",
        "thickness": "35–50 mm"
      },
      {
        "no": 2,
        "name": "Khung thép góc L50×50×5 neo râu thép",
        "spec": "Hàn râu thép Ø10 a300 chôn cứng vào thành BTCT, đặt thấp hơn mặt đường 3mm",
        "thickness": "50 mm"
      },
      {
        "no": 3,
        "name": "Thành & Đáy mương BTCT M250",
        "spec": "Dày 150mm, thép Ø10 a150, láng tạo dốc đáy ≥0.5% về hố ga xả",
        "thickness": "150 mm"
      },
      {
        "no": 4,
        "name": "Lớp bê tông lót M100 & Đá dăm đệm",
        "spec": "Bê tông lót dày 100mm trên nền cấp phối đầm chặt K95",
        "thickness": "100 mm"
      }
    ],
    "qaChecklist": [
      "Gắn đệm cao su giảm chấn dưới nắp ghi tại các tuyến xe chạy để triệt tiêu tiếng kêu lộc cộc.",
      "Đặt hướng khe rãnh vuông góc với hướng di chuyển xe đạp/xe lăn để bánh xe không lọt khe.",
      "Bố trí đầu nối ống xả Ø160–200 mỗi 15–20 m dài mương."
    ],
    "boq": "1 md mương W=250: Nắp ghi gang 1 md · Khung L50: 2 md · BTCT M250: ~0.16 m³."
  },
  {
    "id": "ct-mn-01",
    "code": "CT-MN-01",
    "category": "water",
    "title": "Thành hồ cảnh quan / Hồ cá Koi tràn mặt vô cực (Infinity Edge)",
    "titleEn": "Infinity Edge Ornamental Pond / Koi Pond Wall Detail",
    "drawingType": "infinity-pond",
    "scale": "1:10",
    "standards": [
      "TCVN 5574:2018",
      "TCVN 9345:2012"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Chung cư / Mái tầng hầm",
      "Cảnh quan nước"
    ],
    "keySpecs": {
      "Độ sâu hồ": "Hồ cảnh quan: 350–500 mm · Hồ cá Koi: 1000–1400 mm",
      "Kết cấu thành & đáy": "BTCT chống thấm cấp W8 dày 200 mm + băng cản nước mạch ngừng",
      "Mép tràn (Weir Edge)": "Đá Granite nguyên tấm mài vát 15°–30° tạo màng nước mịn không tiếng ồn",
      "Máng thu nước tràn": "Rộng 200–250 mm phủ sỏi cuội đen hoặc lưới inox giấu máng"
    },
    "summary": "Chi tiết cấu tạo thành hồ tràn vô cực đạt hiệu ứng mặt gương phẳng lặng, chống thấm tuyệt đối và tích hợp máng thu hồi nước về bể lọc tuần hoàn.",
    "layers": [
      {
        "no": 1,
        "name": "Đá viền tràn (Coping Stone) vát giọt nước",
        "spec": "Đá Granite đen dày 30–40mm cân bằng laser sai số ≤1mm toàn chu vi, tạo rãnh cắt nước mặt dưới",
        "thickness": "35 mm"
      },
      {
        "no": 2,
        "name": "Máng thu nước tràn & Sỏi che máng",
        "spec": "Máng BTCT rộng 200mm sâu 250mm đặt tấm lưới inox đỡ lớp sỏi đen 30–50mm trang trí",
        "thickness": "200×250 mm"
      },
      {
        "no": 3,
        "name": "Lớp hoàn thiện lòng hồ (Đá tối màu / Sơn Epoxy)",
        "spec": "Ốp đá đen/xanh đen bằng keo chuyên dụng hồ bơi hoặc sơn chống thấm gốc xi măng đen tạo hiệu ứng gương",
        "thickness": "20 mm"
      },
      {
        "no": 4,
        "name": "Lớp chống thấm thẩm thấu 2 thành phần",
        "spec": "Quét 2–3 lớp chống thấm tinh thể thẩm thấu (SikaTop Seal 107 / Penetron) + gia cường góc",
        "thickness": "3 mm"
      },
      {
        "no": 5,
        "name": "Thành & Bản đáy BTCT chống thấm W8",
        "spec": "BTCT M300 W8 dày 200mm, đặt băng cản nước PVC Waterstop V200 tại mạch ngừng đáy–thành",
        "thickness": "200 mm"
      },
      {
        "no": 6,
        "name": "Hệ ống hút đáy (Bottom Drain) & Cấp bù tự động",
        "spec": "Ống uPVC Class 3 Ø90–114 đặt âm đáy dốc 3% về ống hút, có van phao cấp nước tự động",
        "thickness": "Ø90–114 mm"
      }
    ],
    "qaChecklist": [
      "Cân bằng cao độ mép đá tràn bằng máy laser trên toàn chu vi (sai số >1.5 mm sẽ khiến nước chỉ tràn lệch một phía).",
      "Thử ngâm nước toàn hồ tối thiểu 7 ngày sau khi hoàn thiện chống thấm trước khi ốp đá.",
      "Với hồ cá Koi, tách riêng khoang lọc sinh học (thể tích 25%–30% thể tích hồ chính) và bổ sung đèn UV diệt tảo."
    ],
    "boq": "1 md thành hồ H=1.0m: BTCT W8: ~0.35 m³ · Chống thấm: ~2.4 m² · Đá viền tràn dày 35mm: 0.35 m²."
  },
  {
    "id": "ct-mn-02",
    "code": "CT-MN-02",
    "category": "water",
    "title": "Bờ kè hồ sinh thái mềm, Màng HDPE & Thềm thực vật ngập nước",
    "titleEn": "Ecological Bio-Edge Pond with HDPE Liner & Wetland Shelf",
    "drawingType": "bio-edge-pond",
    "scale": "1:20",
    "standards": [
      "TCVN 9844:2013"
    ],
    "applications": [
      "Công viên / Đô thị",
      "Biệt thự / Resort",
      "Cảnh quan nước"
    ],
    "keySpecs": {
      "Độ dốc mái taluy": "1:2.5 đến 1:3 (an toàn tự nhiên không cần lan can cứng)",
      "Màng chống thấm": "Màng HDPE dày 1.0–1.5 mm kẹp giữa 2 lớp vải địa bảo vệ 300 g/m²",
      "Bậc thềm cây thủy sinh": "Rộng 600–1000 mm, sâu dưới mực nước 150–400 mm",
      "Rãnh neo màng trên đỉnh bờ": "Rãnh neo sâu 300×300 mm chôn mép màng tránh tuột"
    },
    "summary": "Cấu tạo hồ cảnh quan sinh thái (Natural/Sponge Park Pond) mềm mại không bê tông hóa bờ, tạo sinh cảnh cho sen, súng, thủy trúc tự lọc sạch nước hồ.",
    "layers": [
      {
        "no": 1,
        "name": "Kè đá hộc tự nhiên & Sỏi cuội ven bờ",
        "spec": "Đá hộc 200–400mm xếp giật cấp tạo khe trú ẩn sinh thái và che kín hoàn toàn mép màng HDPE",
        "thickness": "300 mm"
      },
      {
        "no": 2,
        "name": "Lớp đất bùn/sỏi trồng cây thủy sinh trên thềm",
        "spec": "Trồng thủy trúc, cỏ nến, sen, súng trong túi vải/sỏi lọc trên bậc thềm sâu 150–400mm",
        "thickness": "250 mm"
      },
      {
        "no": 3,
        "name": "Vải địa bảo vệ lớp trên",
        "spec": "Vải địa không dệt 300g/m² chống đá hộc và rễ cây làm thủng màng HDPE",
        "thickness": "2.5 mm"
      },
      {
        "no": 4,
        "name": "Màng chống thấm HDPE nguyên sinh",
        "spec": "Màng HDPE dày 1.0–1.5mm hàn nhiệt kép kiểm tra áp suất khí các mối hàn, neo chặt vào rãnh đỉnh bờ",
        "thickness": "1.5 mm"
      },
      {
        "no": 5,
        "name": "Vải địa bảo vệ lớp dưới & Lớp cát đệm",
        "spec": "Vải địa 300g/m² + cát mịn dày 50mm làm êm mặt đất tự nhiên, loại bỏ hoàn toàn rễ/đá sắc",
        "thickness": "50 mm"
      }
    ],
    "qaChecklist": [
      "Mép trên màng HDPE phải cao hơn mực nước cao nhất tối thiểu 150 mm và được chôn khóa vào rãnh neo 300×300 mm.",
      "Kiểm tra toàn bộ mối hàn nhiệt màng HDPE bằng máy thử áp suất hoặc kiểm tra chân không.",
      "Phủ kín 100% diện tích màng tiếp xúc nắng bằng đá/sỏi để tăng tuổi thọ màng lên >30 năm."
    ],
    "boq": "1 m² lòng/bờ hồ: Màng HDPE 1.5mm: 1.15 m² · Vải địa 300g/m² (2 lớp): 2.3 m² · Cát đệm: 0.05 m³."
  },
  {
    "id": "ct-mn-03",
    "code": "CT-MN-03",
    "category": "water",
    "title": "Sàn phun nước âm nền tương tác (Dry Deck Fountain)",
    "titleEn": "Interactive Dry Deck Fountain Chamber Detail",
    "drawingType": "dry-fountain",
    "scale": "1:10",
    "standards": [
      "TCVN 7447-7-702 (An toàn điện khu vực nước)"
    ],
    "applications": [
      "Đường dạo / Quảng trường",
      "Chung cư / Mái tầng hầm",
      "Cảnh quan nước"
    ],
    "keySpecs": {
      "Chiều sâu bể chứa ngầm": "700 – 900 mm (lắp bơm biến tần/van điện từ & bảo trì)",
      "Điện áp an toàn": "BẮT BUỘC đèn LED & thiết bị trong nước dùng 12V–24V DC (IP68)",
      "Khe thu nước mặt sàn": "Khe hở lưới/đá ≤ 8 mm an toàn cho ngón chân trẻ em",
      "Chiều dày đá nắp chịu lực": "Đá Granite dày 40–50 mm đặt trên khung đỡ Inox 304"
    },
    "summary": "Quảng trường nước khô cho phép trẻ em vui chơi trực tiếp khi phun và trở thành mặt sân phẳng đi lại bình thường khi tắt vòi.",
    "layers": [
      {
        "no": 1,
        "name": "Tấm đá Granite khoan lỗ vòi phun + Hộp Inox 304",
        "spec": "Đá dày 40–50mm chống trượt R11, khe thu nước quanh hộp vòi ≤8mm, lắp vòi phun + đèn LED âm vòng IP68",
        "thickness": "50 mm"
      },
      {
        "no": 2,
        "name": "Hệ khung dầm đỡ Inox 304 & Chân đế nâng",
        "spec": "Chịu tải bộ hành ≥500 kg/m², các tấm nắp tháo mở được bằng khóa hút chân không",
        "thickness": "100 mm"
      },
      {
        "no": 3,
        "name": "Hệ ống phân phối Inox/uPVC & Van Solenoid 24V",
        "spec": "Đấu nối độc lập từng cụm vòi phun cho phép lập trình kịch bản múa nước DMX",
        "thickness": "Ø34–60 mm"
      },
      {
        "no": 4,
        "name": "Bể ngầm BTCT chống thấm W8",
        "spec": "Đáy dốc 1% về hố bơm chìm/bơm khô đặt phòng máy kề bên, có ống xả tràn & xả cặn",
        "thickness": "200 mm"
      }
    ],
    "qaChecklist": [
      "Tất cả mạch điện khu vực sàn phun bắt buộc trang bị RCBO chống giật độ nhạy 10mA–30mA và tiếp địa đẳng thế.",
      "Độ nhám bề mặt đá hoàn thiện tối thiểu R11 (khò lửa/băm) chống té ngã khi sàn ướt.",
      "Tích hợp cảm biến gió (Anemometer) tự động giảm chiều cao cột nước khi gió mạnh >20 km/h."
    ],
    "boq": "1 cụm vòi phun chuẩn: 1 bộ hộp Inox 304 + vòi phun + đèn LED DMX 24V IP68 + van điện từ 24V."
  },
  {
    "id": "ct-mn-04",
    "code": "CT-MN-04",
    "category": "water",
    "title": "Tường thác nước tràn mặt đá chẻ (Water Wall Cascade)",
    "titleEn": "Textured Stone Cascade Water Wall Detail",
    "drawingType": "water-wall",
    "scale": "1:15",
    "standards": [
      "TCVN 5574:2018"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Chung cư / Mái tầng hầm",
      "Cảnh quan nước"
    ],
    "keySpecs": {
      "Lưu lượng thiết kế": "1.5 – 2.5 m³/h cho mỗi 1 m dài bề rộng mặt thác",
      "Hồ đón chân thác": "Rộng ≥ 0.4×H_thác (tối thiểu 800 mm), sâu ≥ 350 mm giảm bắn tia",
      "Máng tràn đỉnh": "Hộp phân phối Inox 304 có tấm chỉnh cân bằng lưu lượng & vách tiêu năng",
      "Vật liệu mặt thác": "Đá chẻ tự nhiên / Đá bóc lồi tạo gợn sóng lấp lánh"
    },
    "summary": "Chi tiết tường nước tràn điểm nhấn tại cổng dự án, sảnh biệt thự và sân trong — tạo âm thanh thư giãn đồng thời che tiếng ồn giao thông.",
    "layers": [
      {
        "no": 1,
        "name": "Máng phân phối nước đỉnh Inox 304",
        "spec": "Hộp tiêu năng âm trong đỉnh tường, môi tràn nhô 15mm cân phẳng laser",
        "thickness": "150×150 mm"
      },
      {
        "no": 2,
        "name": "Đá chẻ / Đá ốp bề mặt thác nước",
        "spec": "Ốp bằng keo dán đá ngoài trời C2TES1 phủ kín 100% mặt sau chống thấm ngược",
        "thickness": "25–35 mm"
      },
      {
        "no": 3,
        "name": "Lớp chống thấm 2 thành phần toàn mặt tường",
        "spec": "Chống thấm đàn hồi 2 lớp phủ từ đỉnh máng xuống liên tục vào lòng hồ đón",
        "thickness": "3 mm"
      },
      {
        "no": 4,
        "name": "Tường BTCT W8 dày 200 mm & Ống cấp đứng",
        "spec": "Ống cấp nước uPVC Class 3 Ø60 đi âm trong tường hoặc hộp kỹ thuật sau lưng có van chỉnh lưu lượng",
        "thickness": "200 mm"
      },
      {
        "no": 5,
        "name": "Hồ đón chân thác & Đèn rọi âm nước IP68",
        "spec": "Sâu 350–450mm có lớp đá cuội phá bọt giảm văng nước; đèn rọi chân thác 24V 3000K",
        "thickness": "H = 400 mm"
      }
    ],
    "qaChecklist": [
      "Lắp đặt van khóa cân chỉnh lưu lượng trên ống cấp để tinh chỉnh độ dày màng nước và âm thanh thực tế.",
      "Tường cao >2.5 m cần tăng bề rộng hồ đón hoặc lắp lưới chắn gió/giảm tốc để tránh nước bắn ướt lối đi.",
      "Vệ sinh rêu tảo định kỳ và bố trí hệ lọc tuần hoàn + châm Clo/UV nhẹ giữ nước trong."
    ],
    "boq": "1 md tường thác H=2.2m: Máng tràn Inox 304: 1 md · Đá chẻ ốp: 2.3 m² · Bơm tuần hoàn ~2.5 m³/h cột áp 5m."
  },
  {
    "id": "ct-cs-01",
    "code": "CT-CS-01",
    "category": "lighting",
    "title": "Móng cột đèn công viên, Đèn nấm lối đi & Tiếp địa an toàn",
    "titleEn": "Bollard / Park Light Pole Foundation & Grounding Detail",
    "drawingType": "light-pole",
    "scale": "1:10",
    "standards": [
      "TCVN 7447",
      "TCVN 9358:2012"
    ],
    "applications": [
      "Công viên / Đô thị",
      "Đường dạo / Quảng trường",
      "Biệt thự / Resort"
    ],
    "keySpecs": {
      "Móng đèn nấm (Bollard H≤1m)": "BTCT M200: 350×350×500 mm · 4 bu lông neo M10–M12",
      "Móng cột đèn (H = 3.5–4.5m)": "BTCT M250: 600×600×900 mm · 4 bu lông neo M16 chữ J",
      "Độ sâu chôn cáp ngầm": "Tối thiểu 500 mm (vỉa hè/bãi cỏ) · 800 mm (qua đường xe)",
      "Điện trở nối đất an toàn": "R_tiếp địa ≤ 4 Ω (cọc đồng Ø16 dài 2.4m)"
    },
    "summary": "Chi tiết móng bê tông, bu lông neo, ống luồn cáp ngầm có băng cảnh báo và nối đất bảo vệ cho toàn bộ hệ thống cột đèn lối đi & công viên.",
    "layers": [
      {
        "no": 1,
        "name": "Thân đèn nấm (IP65) / Cột đèn sân vườn",
        "spec": "Nhôm đúc sơn tĩnh điện ngoài trời, LED 3000K chống chói (cut-off), mặt bích bắt 4 bu lông Inox",
        "thickness": "H = 0.6–4.0m"
      },
      {
        "no": 2,
        "name": "Móng BTCT & Khung bu lông neo chữ J",
        "spec": "BTCT M200–M250 đặt âm dưới mặt đất/cỏ 30mm hoặc bằng mặt đá lát; bu lông mạ kẽm/inox",
        "thickness": "500–900 mm"
      },
      {
        "no": 3,
        "name": "Ống uốn cong luồn cáp & Băng cảnh báo cáp điện",
        "spec": "Ống HDPE gân xoắn Ø32/40 uốn cong vào tâm móng; rải băng cảnh báo cáp vàng cách ống 200mm phía trên",
        "thickness": "Sâu ≥500 mm"
      },
      {
        "no": 4,
        "name": "Cáp điện ngầm CXV/DSTA & Dây tiếp địa",
        "spec": "Cáp đồng bọc giáp băng thép (hoặc luồn ống HDPE) + dây tiếp địa Cu/PVC xanh vàng nối vỏ cột",
        "thickness": "Theo phụ tải"
      }
    ],
    "qaChecklist": [
      "Cửa bảng điện bên trong thân cột phải có cầu chì / MCB riêng cho từng đèn và đặt cao hơn mặt đất ≥300 mm chống ngập.",
      "Tất cả mối nối cáp ngầm bắt buộc nằm trong hộp nối đổ nhựa/gel chống nước IP68, không quấn băng keo thường dưới đất.",
      "Đo kiểm điện trở tiếp địa (≤4 Ω) và điện trở cách điện cáp trước khi đóng điện nghiệm thu."
    ],
    "boq": "1 móng bollard: BTCT M200 ~0.06 m³ · Bộ bu lông neo M12: 1 bộ · Ống HDPE Ø32 + cát đệm + băng cảnh báo theo tuyến."
  },
  {
    "id": "ct-cs-02",
    "code": "CT-CS-02",
    "category": "lighting",
    "title": "Chi tiết lắp đặt đèn âm đất rọi tán cây (Inground Uplight IP67)",
    "titleEn": "Recessed Inground Tree Uplight with Drainage Bed",
    "drawingType": "inground-light",
    "scale": "1:5",
    "standards": [
      "IEC 60598-2-13",
      "IP67 / IK08"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Công viên / Đô thị",
      "Đường dạo / Quảng trường"
    ],
    "keySpecs": {
      "Cấp bảo vệ & Chịu va đập": "Tối thiểu IP67 (ngâm nước tạm) & IK08–IK10 (chịu giẫm đạp)",
      "Hố sỏi thoát nước đáy đèn": "Đá 1x2 / sỏi dày tối thiểu 200–300 mm dưới hộp âm",
      "Khoảng cách tới gốc cây": "500 – 800 mm (góc chiếu hẹp 15°–24° cho cau dừa, 36°–45° cho tán rộng)",
      "Nhiệt độ màu & Chống chói": "2700K–3000K + lưới tổ ong (Honeycomb Louver) chống chói mắt"
    },
    "summary": "Cách lắp đặt đúng kỹ thuật đèn âm đất chiếu hắt thân và tán cây giúp đèn KHÔNG bị đọng hơi nước, cháy nguồn hay ngập chập sau 1 mùa mưa.",
    "layers": [
      {
        "no": 1,
        "name": "Mặt đèn Inox 316 & Kính cường lực + Lưới chống chói",
        "spec": "Đặt bằng mặt đá lát hoặc cao hơn mặt cỏ 10mm để nước mưa không đọng trên mặt kính",
        "thickness": "D = 120–180 mm"
      },
      {
        "no": 2,
        "name": "Vỏ nhựa âm (Recessed Housing) & Hộp nối IP68",
        "spec": "Cáp nguồn có gioăng siết kín (Cable Gland) nối qua hộp Gel IP68 chống mao dẫn nước vào đèn",
        "thickness": "H = 150 mm"
      },
      {
        "no": 3,
        "name": "Vòng bê tông giữ định vị (nếu lắp trên nền cỏ)",
        "spec": "Vành bê tông M150 dày 80mm giữ đèn không bị nghiêng lún khi giẫm đạp",
        "thickness": "80 mm"
      },
      {
        "no": 4,
        "name": "Hố sỏi thoát nước đáy bọc vải địa",
        "spec": "Sỏi/đá 1x2 dày 250mm phía dưới đáy vỏ đèn đảm bảo đèn không bao giờ ngâm lâu trong nước đọng",
        "thickness": "250 mm"
      }
    ],
    "qaChecklist": [
      "Lỗi hỏng đèn âm đất phổ biến nhất là KHÔNG có lớp sỏi thoát nước 250mm bên dưới vỏ đèn — bắt buộc nghiệm thu lớp sỏi này.",
      "Sử dụng điện áp 24V DC ở khu vực công cộng, sân vườn trẻ em vui chơi và gần hồ nước.",
      "Chừa vòng cáp dự phòng 300–400 mm dưới đáy để dễ nhấc đèn lên bảo trì sau này."
    ],
    "boq": "1 điểm đèn rọi cây: Đèn âm đất LED 9–18W 3000K IP67 · Hộp nối Gel IP68: 1 cái · Đá 1x2: 0.04 m³ · Vải địa: 0.4 m²."
  },
  {
    "id": "ct-cs-03",
    "code": "CT-CS-03",
    "category": "lighting",
    "title": "Chi tiết LED thanh hắt gầm ghế & Khe kiến trúc (24V IP67)",
    "titleEn": "Concealed Under-Bench & Shadow-Gap Linear LED Detail",
    "drawingType": "led-strip",
    "scale": "1:2",
    "standards": [
      "TCVN 7447",
      "IP67 — 24V DC"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Đường dạo / Quảng trường",
      "Chung cư / Mái tầng hầm"
    ],
    "keySpecs": {
      "Nguồn điện an toàn": "24V DC (bộ nguồn Driver IP67 đặt trong hộp kỹ thuật khô ráo, cách ≤15 m)",
      "Dải đèn LED": "LED đúc silicon đặc chống ố vàng IP67, 8–12W/m, CRI ≥ 85, 3000K",
      "Thanh định hình": "Nhôm Anode tản nhiệt + nắp tán sáng PC chống lộ hạt LED",
      "Góc giấu sáng": "Thụt lùi tối thiểu 40–50 mm khỏi mép ghế tránh chói trực diện"
    },
    "summary": "Chi tiết lắp đèn LED hắt giấu sáng dưới ghế ngồi bê tông, mép bồn hoa và bậc cấp tạo hiệu ứng 'lơ lửng' sang trọng cho không gian cảnh quan về đêm.",
    "layers": [
      {
        "no": 1,
        "name": "Mũi ghế / Mặt đá nhô tạo khe che sáng",
        "spec": "Đá mặt ghế/bậc nhô 50–70mm tạo khe âm tối thiểu 40mm che khuất hoàn toàn nguồn sáng trực tiếp",
        "thickness": "40–60 mm"
      },
      {
        "no": 2,
        "name": "Thanh nhôm định hình tản nhiệt + Nắp khuếch tán",
        "spec": "Nhôm Anode bắt vít Inox/keo chuyên dụng trên mặt dưới mũi ghế (tăng tuổi thọ chip LED gấp 3 lần)",
        "thickness": "17×12 mm"
      },
      {
        "no": 3,
        "name": "Dải LED dây silicon IP67 24V DC",
        "spec": "Bịt kín 2 đầu bằng nắp chụp silicon keo trung tính, không cắt nối hở ngoài trời",
        "thickness": "12×5 mm"
      },
      {
        "no": 4,
        "name": "Ống luồn dây dẫn & Tủ nguồn Driver 24V",
        "spec": "Dây cấp tiết diện ≥2×1.5mm² giảm sụt áp; mỗi đoạn LED liên tục không quá 5m (cấp nguồn 2 đầu nếu dài hơn)",
        "thickness": "24V DC"
      }
    ],
    "qaChecklist": [
      "Không dán trực tiếp dây LED trần lên bê tông/đá (sẽ bong keo và nhanh chết chip do không tản nhiệt) — bắt buộc dùng thanh nhôm.",
      "Tính công suất nguồn Driver dư tối thiểu 25%–30% so với tổng công suất dải LED.",
      "Đặt Driver ở nơi thoáng, dễ tiếp cận bảo trì (không chôn kín trong khối bê tông ghế)."
    ],
    "boq": "1 md LED hắt gầm: Dải LED IP67 24V 10W/m: 1 md · Thanh nhôm + nắp tán sáng: 1 md · Driver 24V IP67 chia theo cụm."
  },
  {
    "id": "ct-ti-01",
    "code": "CT-TI-01",
    "category": "furniture",
    "title": "Chi tiết ghế cảnh quan Bê tông kết hợp mặt ngồi gỗ nhựa WPC",
    "titleEn": "Architectural Concrete Bench with WPC Slats & Under-Lighting",
    "drawingType": "bench-detail",
    "scale": "1:10",
    "standards": [
      "TCVN 5574:2018"
    ],
    "applications": [
      "Công viên / Đô thị",
      "Đường dạo / Quảng trường",
      "Biệt thự / Resort"
    ],
    "keySpecs": {
      "Chiều cao mặt ngồi": "430 – 450 mm (chuẩn nhân trắc thoải mái nhất)",
      "Bề rộng mặt ngồi": "450 – 500 mm (ghế 1 mặt) · 900 – 1000 mm (ghế 2 mặt)",
      "Nan gỗ ngồi": "Gỗ nhựa đặc WPC hoặc gỗ Teak 60×35 mm, khe hở 8–10 mm thoát nước",
      "Khe chân đế hắt sáng": "Giật lùi chân ghế 80–100 mm, cao 60 mm giấu thanh LED 24V"
    },
    "summary": "Mẫu ghế ngồi tích hợp thành bồn cây hoặc ghế đứng độc lập siêu bền: thân bê tông đá mài Terrazzo vững chãi kết hợp nan gỗ ấm áp không nóng rát mùa hè.",
    "layers": [
      {
        "no": 1,
        "name": "Nan gỗ nhựa đặc WPC / Gỗ Teak tự nhiên",
        "spec": "Tiết diện 60×35mm bo cạnh R3 chống sắc, khe hở 8mm thoát nước nhanh không đọng bẩn",
        "thickness": "35 mm"
      },
      {
        "no": 2,
        "name": "Khung thép đỡ Inox 304 bắt vít giấu mặt dưới",
        "spec": "Thép hộp/bản mã Inox 304 dày 4mm neo bulong nở xuống thân ghế, bắt vít ngược từ dưới lên nan gỗ",
        "thickness": "25 mm"
      },
      {
        "no": 3,
        "name": "Thân ghế BTCT / Xây gạch hoàn thiện Terrazzo",
        "spec": "Hoàn thiện đá mài Terrazzo hoặc ốp đá Granite bo tròn góc, phủ sealer chống bám bẩn & rêu",
        "thickness": "H = 380 mm"
      },
      {
        "no": 4,
        "name": "Chân đế thụt lùi & Rãnh đèn LED hắt chân",
        "spec": "Thụt lùi 80mm tạo khoảng đặt mũi giày khi đứng lên và lắp LED thanh 24V IP67",
        "thickness": "60 mm"
      },
      {
        "no": 5,
        "name": "Móng ghế liên kết nền bê tông sân",
        "spec": "Móng BTCT M200 dày 150–200mm chống lún lệch",
        "thickness": "150 mm"
      }
    ],
    "qaChecklist": [
      "Mọi cạnh gỗ và cạnh đá tiếp xúc người ngồi phải được bo tròn tối thiểu R3–R5.",
      "Sử dụng vít Inox 304 bắt ngược từ khung đỡ lên mặt dưới thanh gỗ để bề mặt ngồi không lộ đầu vít.",
      "Độ cao hoàn thiện mặt ngồi chuẩn 440–450 mm tính từ cao độ đá lát sân."
    ],
    "boq": "1 md ghế rộng 480mm: Nan WPC 60×35: ~7 md · Khung Inox 304: ~2.5 kg · Thân BT/Terrazzo: ~0.18 m³."
  },
  {
    "id": "ct-ti-02",
    "code": "CT-TI-02",
    "category": "furniture",
    "title": "Chi tiết giàn hoa Pergola khung thép giả gỗ / Gỗ nhựa",
    "titleEn": "Steel-Core Pergola Structure & Footing Detail",
    "drawingType": "pergola-detail",
    "scale": "1:20",
    "standards": [
      "TCVN 5575:2012",
      "TCVN 2737:2023 (Tải trọng gió)"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Công viên / Đô thị",
      "Chung cư / Mái tầng hầm"
    ],
    "keySpecs": {
      "Chiều cao thông thủy": "2,700 – 3,200 mm",
      "Cột & Dầm lõi thép": "Cột 150×150×3.0 mm · Dầm chính 100×200×3.0 mm (bọc WPC hoặc sơn vân gỗ)",
      "Lam che nắng": "Lam 50×100 mm bước a120–150 mm (xoay hướng chắn nắng Tây)",
      "Móng cột BTCT": "600×600×800 mm + Bản mã 250×250×10 mm + 4 bu lông neo M16"
    },
    "summary": "Kết cấu giàn Pergola che nắng và trồng dây leo chịu bão tốt: lõi thép hộp mạ kẽm bền vững, liên kết bản mã giấu chân cột dưới lớp đá lát cực kỳ gọn đẹp.",
    "layers": [
      {
        "no": 1,
        "name": "Hệ lam che nắng & Kính cường lực (tùy chọn)",
        "spec": "Lam hộp nhôm vân gỗ / WPC lõi thép 50×100mm bước a150mm; nếu che mưa đặt kính cường lực 10mm dốc 3%",
        "thickness": "100 mm"
      },
      {
        "no": 2,
        "name": "Hệ dầm chính & Liên kết giấu mối hàn",
        "spec": "Thép hộp mạ kẽm 100×200×3mm sơn epoxy 2 lớp hoặc bọc thanh WPC, hàn kín chống nước lọt lõi thép",
        "thickness": "200 mm"
      },
      {
        "no": 3,
        "name": "Cột đứng thép hộp mạ kẽm 150×150",
        "spec": "Chôn bản mã âm dưới mặt đá lát 40–50mm để lát đá kín chân cột thẩm mỹ",
        "thickness": "150×150 mm"
      },
      {
        "no": 4,
        "name": "Bản mã chân cột & 4 Bu lông neo M16",
        "spec": "Bản mã thép dày 10–12mm + 4 gân tăng cứng, 4 bu lông neo M16 dài 450mm",
        "thickness": "12 mm"
      },
      {
        "no": 5,
        "name": "Móng đơn BTCT M250",
        "spec": "600×600×800mm (hoặc lớn hơn theo địa chất & khẩu độ nhịp), đặt trên bê tông lót M100 dày 100mm",
        "thickness": "800 mm"
      }
    ],
    "qaChecklist": [
      "Hàn bịt kín hoàn toàn tất cả các đầu ống thép hộp và sơn lót giàu kẽm vị trí mối hàn tránh rỉ sét từ bên trong.",
      "Nếu đặt trên mái tầng hầm (Podium), bắt buộc liên kết bản mã bằng hóa chất cấy thép Hilti/Ramset và xử lý chống thấm cổ chân cột.",
      "Tính kiểm tra chuyển vị gió bão theo TCVN 2737:2023 cho khu vực ven biển."
    ],
    "boq": "1 giàn 3×4m (4 cột): Móng BTCT ~1.15 m³ · Thép hộp cột+dầm ~320 kg · Lam che nắng ~80 md."
  },
  {
    "id": "ct-ti-03",
    "code": "CT-TI-03",
    "category": "furniture",
    "title": "Tường rào cảnh quan kết hợp Bồn cây & Nan thoáng gió",
    "titleEn": "Landscape Perimeter Fence with Integrated Planter & Louvers",
    "drawingType": "fence-detail",
    "scale": "1:15",
    "standards": [
      "TCVN 5574:2018",
      "QCVN 01:2021/BXD"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Công viên / Đô thị"
    ],
    "keySpecs": {
      "Tổng chiều cao rào": "1,800 – 2,200 mm (độ rỗng phần trên ≥60% theo quy chuẩn đô thị)",
      "Chân tường xây đặc": "Cao 600 – 800 mm, dày 220 mm ốp đá tự nhiên chống bắn bẩn",
      "Khung nan phía trên": "Nan thép hộp/nhôm định hình 30×60 mm sơn tĩnh điện ngoài trời, khe 80–100 mm",
      "Bồn cây chân rào": "Rộng 400–500 mm, có lỗ thoát nước Ø42 cách nhau 1.5 m"
    },
    "summary": "Cấu tạo hàng rào biệt thự và khu đô thị hiện đại: vừa đảm bảo an ninh, vừa thông thoáng vi khí hậu và mềm hóa ranh giới bằng dải cây bụi chân tường.",
    "layers": [
      {
        "no": 1,
        "name": "Hệ nan thoáng nhôm / Thép mạ kẽm sơn tĩnh điện",
        "spec": "Nan đứng hoặc ngang 30×60mm liên kết vào trụ BTCT bước 2.5–3.0m, có chụp đầu chống đọng nước",
        "thickness": "H = 1200 mm"
      },
      {
        "no": 2,
        "name": "Mũ tường đá Granite cắt nước",
        "spec": "Đá dày 30mm nhô 20mm hai bên, xẻ rãnh giọt nước mặt dưới chống loang ố mặt tường",
        "thickness": "30 mm"
      },
      {
        "no": 3,
        "name": "Tường xây gạch đặc & Bồn hoa tích hợp",
        "spec": "Tường dày 220mm ốp đá rối/đá khò; bồn cây phía trước chống thấm mặt tiếp giáp tường + ống thoát đáy",
        "thickness": "H = 700 mm"
      },
      {
        "no": 4,
        "name": "Đà kiềng & Móng tường rào BTCT",
        "spec": "Đà kiềng 220×300mm M250 liên kết các móng đơn/móng băng sâu ≥800mm, có khe lún mỗi 15–20m",
        "thickness": "300 mm"
      }
    ],
    "qaChecklist": [
      "Mũ tường đá bắt buộc có rãnh cắt nước (Drip Groove 5×5 mm) phía dưới hai mép nhô để tránh vệt nước đen chảy dọc mặt tường.",
      "Tường rào dài >15 m phải bố trí khe lún / khe co giãn 20 mm tách rời kết cấu tránh nứt xé tường.",
      "Quét chống thấm mặt trong bồn hoa tiếp giáp tường rào để không bị loang kiềm (efflorescence) sang mặt ngoài."
    ],
    "boq": "1 md tường rào H=2.0m: Móng+đà kiềng BTCT ~0.22 m³ · Tường gạch 220: 0.7 m² · Khung nan nhôm/thép: 1.2 m²."
  },
  {
    "id": "ct-cx-06",
    "code": "CT-CX-06",
    "category": "planting",
    "title": "Bồn cây xây nổi trên sân lát & Hệ thoát nước đáy bồn",
    "titleEn": "Raised Masonry Planter Box with Sub-Drainage Detail",
    "drawingType": "raised-planter",
    "scale": "1:10",
    "standards": [
      "TCVN 9257:2012",
      "TCVN 5574:2018"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Đường dạo / Quảng trường",
      "Chung cư / Mái tầng hầm"
    ],
    "keySpecs": {
      "Chiều cao thành bồn": "450 – 750 mm (có thể kết hợp gờ ngồi 450 mm)",
      "Thành bồn xây": "Gạch đặc 110–220 mm hoặc BTCT M200 dày 150 mm",
      "Chống thấm mặt trong": "2 lớp chống thấm xi măng-polymer ngăn loang muối kiềm",
      "Thoát nước đáy bồn": "Sỏi/đá 1x2 dày 120 mm + ống PVC Ø42–60 thoát đáy a2.0 m"
    },
    "summary": "Chi tiết bồn hoa xây nổi chống thấm ngược mặt ngoài, bảo đảm thoát nước đáy không đọng úng và giữ mặt đá ốp thành bồn luôn sạch đẹp không ố trắng.",
    "layers": [
      {
        "no": 1,
        "name": "Đá mũ thành bồn vát giọt nước & Đá ốp ngoài",
        "spec": "Đá Granite dày 25–30mm xẻ rãnh cắt nước mặt dưới, ốp thân bồn bằng keo C2TES1",
        "thickness": "30 mm"
      },
      {
        "no": 2,
        "name": "Lớp chống thấm mặt trong bồn & Màng bảo vệ",
        "spec": "Quét 2 lớp chống thấm gốc xi măng đàn hồi phủ kín lòng bồn trước khi đổ sỏi",
        "thickness": "2.5 mm"
      },
      {
        "no": 3,
        "name": "Đất trồng dinh dưỡng & Lớp phủ Mulch/Sỏi",
        "spec": "Đất màu nhẹ tơi xốp thấp hơn mép đá thành bồn 50mm tránh tràn đất khi tưới",
        "thickness": "350–550 mm"
      },
      {
        "no": 4,
        "name": "Vải địa kỹ thuật & Lớp sỏi thoát nước đáy",
        "spec": "Vải địa ART12 ngăn đất trôi + sỏi/đá 1x2 dày 120mm ở đáy bồn",
        "thickness": "120 mm"
      },
      {
        "no": 5,
        "name": "Ống thoát nước đáy bồn PVC Ø42–60",
        "spec": "Đặt sát đáy bồn dẫn ra rãnh thu nước sân hoặc đấu nối trực tiếp vào hố ga",
        "thickness": "Ø42–60 mm"
      }
    ],
    "qaChecklist": [
      "Bắt buộc quét chống thấm mặt trong bồn để tránh hiện tượng loang muối kiềm trắng ra mặt đá ốp bên ngoài.",
      "Lỗ thoát nước đặt sát cao độ đáy bồn (trên bản đáy BTCT) và có bọc lưới/vải địa tránh đất chui gây tắc.",
      "Cao độ mặt đất trồng đặt thấp hơn đỉnh thành bồn 50 mm."
    ],
    "boq": "1 md bồn rộng 600×H500mm: Gạch/BT thành bồn ~0.12 m³ · Chống thấm: ~1.1 m² · Đá mũ/ốp: ~0.8 m² · Đất trồng: ~0.22 m³."
  },
  {
    "id": "ct-cx-07",
    "code": "CT-CX-07",
    "category": "planting",
    "title": "Hố trồng cây họ Cau Dừa & Hệ chống giằng chuyên dụng",
    "titleEn": "Palm / Coconut Tree Planting Pit & Bracing Detail",
    "drawingType": "tree-pit",
    "scale": "1:20",
    "standards": [
      "TCVN 9257:2012"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Đường phố",
      "Công viên / Đô thị"
    ],
    "keySpecs": {
      "Kích thước hố": "D_bầu + 400 mm (thường 1000×1000×900 mm cho rễ chùm gọn)",
      "Thành phần đất trồng": "50% đất cát pha + 30% xơ dừa/tro trấu + 20% phân hữu cơ (thoát nước nhanh)",
      "Chống giằng thân": "Khung vòng gỗ/thép bọc cao su (KHÔNG đóng đinh trực tiếp vào thân cau)",
      "Độ sâu hạ bầu": "Bằng mặt bầu cũ (tuyệt đối không lấp sâu cổ rễ cau)"
    },
    "summary": "Kỹ thuật trồng và cố định cây họ Cau Dừa (Cau vua, Chà là, Cọ Mỹ, Dừa cảnh) ngoài nắng gió lớn hoặc vùng ven biển mà không làm tổn thương mạch dẫn thân.",
    "layers": [
      {
        "no": 1,
        "name": "Đai ôm thân bọc cao su & 3–4 Cọc chống chéo",
        "spec": "Dùng đai thép/gỗ lót cao su EPDM dày 10mm siết quanh thân, tuyệt đối không đóng đinh lên thân cau",
        "thickness": "H = 2.5–3.5m"
      },
      {
        "no": 2,
        "name": "Lớp cát sạch / sỏi phủ cổ rễ thoáng khí",
        "spec": "Giữ mặt cổ rễ khô thoáng, tránh úng thối bẹ gốc mùa mưa",
        "thickness": "50 mm"
      },
      {
        "no": 3,
        "name": "Bầu rễ chùm & Giá thể cát pha thoát nước nhanh",
        "spec": "Cau dừa không chịu ngập úng kéo dài — hỗn hợp đất phải giàu cát tơi xốp",
        "thickness": "700–800 mm"
      },
      {
        "no": 4,
        "name": "Vải địa & Lớp đá dăm thoát nước đáy hố",
        "spec": "Đá 1x2 dày 150mm tạo tầng tiêu nước nhanh ở đáy hố trồng",
        "thickness": "150 mm"
      }
    ],
    "qaChecklist": [
      "TUYỆT ĐỐI KHÔNG đóng đinh vào thân cau dừa để giữ cọc (cau không tự liền sẹo gỗ như cây lá rộng, dễ mục thân gãy đổ).",
      "Kiểm tra độ thoát nước đáy hố cực kỳ kỹ với Chà là Trung Đông và Cọ Mỹ.",
      "Bó gọn tàu lá ngoài khi vận chuyển/mới trồng để giảm thoát hơi nước trong 3 tuần đầu."
    ],
    "boq": "1 hố cau dừa 1.0×1.0×0.9m: Hỗn hợp đất cát pha ~0.65 m³ · Đá 1x2 ~0.15 m³ · Bộ đai chống giằng 3–4 chân."
  },
  {
    "id": "ct-sd-06",
    "code": "CT-SD-06",
    "category": "paving",
    "title": "Lối đi đá bước dặm trên thảm cỏ / Nền sỏi (Stepping Stones)",
    "titleEn": "Stepping Stones Path on Turf / Gravel Bed Detail",
    "drawingType": "stepping-stones",
    "scale": "1:10",
    "standards": [
      "TCVN 9257:2012"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Công viên / Đô thị"
    ],
    "keySpecs": {
      "Kích thước tấm đá": "400×600 mm hoặc 500×800 mm, dày 40–50 mm (Granite / Bazan khò mặt)",
      "Bước tâm đá (Step Pitch)": "600 – 650 mm (tim đến tim, đúng sải chân đi bộ tự nhiên)",
      "Cao độ mặt đá": "Bằng mặt gốc cỏ (hoặc nhô hơn nền đất 15 mm để máy cắt cỏ đi qua an toàn)",
      "Đệm dưới viên đá": "Vữa xi măng M75 dày 30 mm + đá dăm 1x2 dày 70 mm chống bập bênh"
    },
    "summary": "Chi tiết đặt đá bước dặm sân vườn vừa êm chân không bị lún nghiêng sau mưa, vừa thuận tiện đẩy máy cắt cỏ ngang qua mà không sứt lưỡi.",
    "layers": [
      {
        "no": 1,
        "name": "Tấm đá bước dặm tự nhiên dày 40–50 mm",
        "spec": "Đá Bazan/Granite khò lửa chống trượt hoặc đá phiến tự nhiên cắt cạnh chắc chắn",
        "thickness": "45 mm"
      },
      {
        "no": 2,
        "name": "Lớp vữa xi măng M75 định vị chống lật",
        "spec": "Vữa khô/dẻo dày 30mm giúp viên đá bám chắc mặt đệm, không rung lắc khi giẫm lên mép đá",
        "thickness": "30 mm"
      },
      {
        "no": 3,
        "name": "Đệm cấp phối đá dăm / cát vàng đầm chặt",
        "spec": "Đá dăm/cát dày 70mm dưới từng vị trí đặt đá để thoát nước và chống lún",
        "thickness": "70 mm"
      },
      {
        "no": 4,
        "name": "Thảm cỏ / Lớp sỏi cuội chèn giữa các viên",
        "spec": "Đất trồng cỏ dày 150mm hoặc sỏi cuội trắng/đen dày 50mm trên vải địa chống cỏ dại",
        "thickness": "150 mm"
      }
    ],
    "qaChecklist": [
      "Bước khoảng cách tim-đến-tim chuẩn 600–650 mm (khe hở giữa 2 viên 150–250 mm) để bước tự nhiên không bị sải gượng.",
      "Mặt đá phải đặt phẳng với mặt đất trồng cỏ (mép cỏ thấp hơn mặt đá ≤15 mm) để xe cắt cỏ đi qua dễ dàng.",
      "Nếu dùng đá bước dặm trên nền sỏi, bắt buộc trải vải địa kỹ thuật bên dưới lớp sỏi."
    ],
    "boq": "10 md lối đi (16 viên 600×400×45): Đá tự nhiên 16 tấm · Vữa M75: 0.12 m³ · Đá dăm đệm: 0.25 m³."
  },
  {
    "id": "ct-sd-07",
    "code": "CT-SD-07",
    "category": "paving",
    "title": "Đường dạo bê tông sỏi rửa / Bê tông lộ đá (Exposed Aggregate)",
    "titleEn": "Exposed Aggregate Concrete Pathway Detail",
    "drawingType": "paving-pedestrian",
    "scale": "1:10",
    "standards": [
      "TCVN 4453:1995",
      "TCVN 4447:2012"
    ],
    "applications": [
      "Công viên / Đô thị",
      "Biệt thự / Resort",
      "Đường dạo / Quảng trường"
    ],
    "keySpecs": {
      "Mác bê tông cốt liệu lộ": "M250–M300 trộn sỏi sông/đá màu 5–12 mm tỷ lệ đồng đều",
      "Chiều dày bản bê tông": "100 – 120 mm (đường đi bộ) · 150 mm có lưới thép (xe nhẹ)",
      "Khe co giãn cắt ron": "Cắt khe 5×30 mm mỗi 2.5–3.0 m (hoặc nẹp đồng/nhựa chia ô chống nứt)",
      "Phủ bảo vệ bề mặt": "2 lớp Acrylic/Silane Sealer chống rêu mốc và giữ màu đá tươi"
    },
    "summary": "Kết cấu sân đường bê tông sỏi rửa tự nhiên chống trượt cực cao (R12), tạo hình đường cong uốn lượn tự do mà không cần cắt ghép nhiều đá lẻ.",
    "layers": [
      {
        "no": 1,
        "name": "Lớp mặt sỏi rửa lộ cốt liệu & Phủ Sealer",
        "spec": "Phun chất làm chậm đông kết bề mặt + rửa nước áp lực nhẹ lộ 30%–40% hạt sỏi đều, phủ Sealer chống rêu",
        "thickness": "10–15 mm"
      },
      {
        "no": 2,
        "name": "Bản bê tông sỏi rửa M250–M300",
        "spec": "Đổ liền khối dày 100–120mm, đặt nẹp chia ô hoặc cắt khe co giãn mỗi 2.5–3.0m",
        "thickness": "110 mm"
      },
      {
        "no": 3,
        "name": "Lớp nilon lót chống mất nước & Cấp phối đá dăm",
        "spec": "Cấp phối đá dăm dày 100mm đầm chặt K95 trên nền đất đầm K90",
        "thickness": "100 mm"
      }
    ],
    "qaChecklist": [
      "Chọn cỡ hạt sỏi đồng đều (6–10 mm cho sân vườn êm chân, tránh sỏi quá sắc cạnh gây đau chân trần).",
      "Cắt khe co giãn trong vòng 12–24 giờ sau đổ để chống nứt chân chim ngẫu nhiên.",
      "Bảo dưỡng ẩm bê tông tối thiểu 7 ngày trước khi lăn lớp Sealer hoàn thiện."
    ],
    "boq": "1 m² sỏi rửa dày 110mm: Bê tông sỏi rửa M250: 0.11 m³ · Đá dăm đệm: 0.12 m³ · Sealer chống rêu: ~0.25 lít."
  },
  {
    "id": "ct-tn-05",
    "code": "CT-TN-05",
    "category": "drainage",
    "title": "Mương thấm sinh thái / Vườn mưa (Bioswale & Rain Garden)",
    "titleEn": "Landscape Bioswale / Rain Garden Cross-Section",
    "drawingType": "bioswale",
    "scale": "1:20",
    "standards": [
      "TCVN 7957:2008",
      "WSUD / Sponge City Guidelines"
    ],
    "applications": [
      "Công viên / Đô thị",
      "Đường phố",
      "Biệt thự / Resort"
    ],
    "keySpecs": {
      "Độ sâu lòng trũng giữ nước": "150 – 250 mm (thời gian rút nước tối đa ≤ 24–48 giờ tránh muỗi)",
      "Độ dốc mái bờ": "1:3 đến 1:4 (êm thoải, an toàn và ổn định chống sạt)",
      "Lớp đất lọc sinh học (Bioretention)": "50% cát thô + 30% đất thịt nhẹ + 20% phân ủ, dày 400–600 mm",
      "Ống thu tràn & Thoát đáy": "Ống đục lỗ Ø110 đáy sỏi + hố thu tràn cao hơn mặt đất 150 mm"
    },
    "summary": "Giải pháp hạ tầng xanh (Sponge City) thu gom, lọc sạch cặn dầu/rác và làm chậm dòng chảy nước mưa bề mặt từ đường dạo & bãi xe trước khi xả ra cống đô thị.",
    "layers": [
      {
        "no": 1,
        "name": "Thực vật chịu ngập – chịu hạn luân phiên",
        "spec": "Trồng Thủy trúc, Cỏ nến, Chuối mỏ két, Dương xỉ, Diên vĩ dọc lòng và mái mương",
        "thickness": "Tầng cây"
      },
      {
        "no": 2,
        "name": "Lớp sỏi cuội / Vỏ thông giữ ẩm & Chống xói",
        "spec": "Sỏi cuội 20–40mm dày 60mm (tại miệng nước vào đặt đá hộc tiêu năng chống xói)",
        "thickness": "60 mm"
      },
      {
        "no": 3,
        "name": "Lớp đất lọc sinh học (Engineered Filter Media)",
        "spec": "Cát thô rửa sạch trộn đất thịt nhẹ và hữu cơ, độ thấm ≥100 mm/giờ",
        "thickness": "450 mm"
      },
      {
        "no": 4,
        "name": "Vải địa / Lớp sỏi chuyển tiếp & Ống thu đáy",
        "spec": "Đá 1x2 dày 200mm + ống HDPE đục lỗ Ø110 nối về hố ga tràn (Overflow Catch Basin)",
        "thickness": "200 mm"
      }
    ],
    "qaChecklist": [
      "Bắt buộc bố trí đá hộc tiêu năng tại các điểm cắt bó vỉa cho nước mặt chảy từ đường vào vườn mưa.",
      "Đỉnh hố ga xả tràn (Overflow Weir) đặt cao hơn mặt đất lòng vườn mưa 150 mm để giữ mực nước thấm tối ưu.",
      "Kiểm tra tốc độ rút nước thực tế không để nước đọng quá 48 giờ."
    ],
    "boq": "1 md mương rộng 1.5m: Đất lọc sinh học: ~0.65 m³ · Đá 1x2: 0.30 m³ · Ống đục lỗ Ø110: 1 md · Cây thủy sinh/bờ: 6–9 bụi/m²."
  },
  {
    "id": "ct-mn-05",
    "code": "CT-MN-05",
    "category": "water",
    "title": "Bờ tràn mặt hồ bơi & Máng thu nước tràn (Pool Overflow Gutter)",
    "titleEn": "Overflow Swimming Pool Coping & Gutter Detail",
    "drawingType": "infinity-pond",
    "scale": "1:10",
    "standards": [
      "TCVN 5574:2018",
      "DIN 19643"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Chung cư / Mái tầng hầm",
      "Cảnh quan nước"
    ],
    "keySpecs": {
      "Bề rộng máng tràn": "250 – 300 mm, sâu 250–350 mm có ống thu về bể cân bằng",
      "Tấm ghi nắp máng tràn": "Nhựa ABS chống tia UV hoặc đá Granite xẻ rãnh (khe ≤8 mm)",
      "Đá bo viền hồ (Coping)": "Chống trượt R11, bo tròn mũi R10 an toàn khi bám thành hồ",
      "Chống thấm": "Hệ chống thấm 2 thành phần chuyên dụng hồ bơi chịu áp lực ngược & hóa chất Clo"
    },
    "summary": "Chi tiết bờ tràn mặt hồ bơi khách sạn & biệt thự giúp mặt nước phẳng ngang sàn deck, thu lọc váng bẩn bề mặt liên tục và an toàn cho người bơi.",
    "layers": [
      {
        "no": 1,
        "name": "Đá bo viền chống trượt & Tấm ghi máng tràn",
        "spec": "Đá Granite khò mặt bo cạnh an toàn + tấm ghi ABS/đá xẻ rãnh bằng phẳng với mặt sàn",
        "thickness": "30 mm"
      },
      {
        "no": 2,
        "name": "Máng thu tràn BTCT chống thấm & Ống về bể cân bằng",
        "spec": "Máng rộng 250mm, đặt phễu thu Ø90–114 mỗi 3–4 m dẫn về bể cân bằng (Balance Tank)",
        "thickness": "250×300 mm"
      },
      {
        "no": 3,
        "name": "Gạch Mosaic / Đá tự nhiên ốp lòng hồ bơi",
        "spec": "Ốp bằng keo dán gạch hồ bơi chịu hóa chất + chít mạch Epoxy chống thấm rêu",
        "thickness": "12 mm"
      },
      {
        "no": 4,
        "name": "Lớp chống thấm 2 lớp & Kết cấu BTCT W8",
        "spec": "BTCT M300 W8 dày 200–250mm, xử lý băng cản nước tại mọi mạch ngừng",
        "thickness": "220 mm"
      }
    ],
    "qaChecklist": [
      "Mép tràn toàn chu vi hồ bơi phải cân bằng laser sai số ≤1 mm để nước tràn đều 4 cạnh.",
      "Tính dung tích bể cân bằng (Balance Tank) tối thiểu bằng 6%–10% diện tích mặt hồ × độ dâng sóng.",
      "Mũi đá viền hồ bơi bắt buộc bo tròn hoặc vát cạnh an toàn, độ nhám đạt tối thiểu R11."
    ],
    "boq": "1 md thành hồ bơi tràn: BTCT W8 ~0.45 m³ · Chống thấm: ~2.8 m² · Đá viền + ghi máng tràn: 1 md."
  },
  {
    "id": "ct-cs-04",
    "code": "CT-CS-04",
    "category": "lighting",
    "title": "Chi tiết lắp đặt đèn rọi âm nước hồ cảnh quan (IP68 — 12V/24V)",
    "titleEn": "Submersible Underwater Fountain / Pond Light Detail (IP68)",
    "drawingType": "inground-light",
    "scale": "1:5",
    "standards": [
      "TCVN 7447-7-702",
      "IP68 — 12V/24V DC"
    ],
    "applications": [
      "Cảnh quan nước",
      "Biệt thự / Resort",
      "Công viên / Đô thị"
    ],
    "keySpecs": {
      "Điện áp an toàn tuyệt đối": "12V AC/DC hoặc 24V DC (TUYỆT ĐỐI KHÔNG dùng 220V trong hồ nước)",
      "Cấp bảo vệ & Vật liệu": "IP68 ngâm sâu ≥1.5m · Vỏ Inox 316 chống ăn mòn hóa chất & muối",
      "Chống thấm cổ cáp xuyên thành": "Ống luồn xuyên thành đặt cao hơn mực nước hoặc có nút cao su siết kín (Gland)",
      "Vị trí hộp nối & Biến áp": "Đặt ngoài hồ, cao hơn mực nước tràn tối thiểu 300 mm"
    },
    "summary": "Chi tiết đấu nối và xuyên thành chống rò nước cho đèn chiếu sáng lòng hồ cảnh quan, thác nước và sàn phun — bảo đảm an toàn điện tuyệt đối 100%.",
    "layers": [
      {
        "no": 1,
        "name": "Đèn LED âm nước vỏ Inox 316 IP68 (12V/24V)",
        "spec": "Chân đế bắt vít Inox hoặc vỏ âm gắn thành hồ, chừa vòng dây 500mm dưới nước để nhấc lên thay bóng",
        "thickness": "6–18W"
      },
      {
        "no": 2,
        "name": "Ống xuyên thành & Gioăng siết chống thấm cổ cáp",
        "spec": "Ống chờ PVC đặt trước khi đổ bê tông, bịt kín 2 đầu bằng keo Epoxy/gioăng cao su nén + thanh trương nở",
        "thickness": "Ø27–34 mm"
      },
      {
        "no": 3,
        "name": "Hộp nối IP68 & Bộ đổi nguồn cách ly 220V/24V",
        "spec": "Đặt tại hộp kỹ thuật khô ráo trên bờ, trang bị Aptomat chống giật RCCB 10–30mA",
        "thickness": "24V DC"
      }
    ],
    "qaChecklist": [
      "TUYỆT ĐỐI KHÔNG đặt nguồn điện 220V hoặc hộp nối chìm trong nước hay trong thành hồ ẩm ướt.",
      "Chỉ bật sáng đèn âm nước khi đèn đã ngập hoàn toàn trong nước (đèn tản nhiệt bằng nước, bật khô dễ cháy chip LED).",
      "Với hồ cá Koi, ưu tiên góc chiếu hẹp hướng lên thác/cây thủy sinh, tránh chiếu thẳng làm stress cá."
    ],
    "boq": "1 điểm đèn hồ: Đèn LED IP68 Inox 316 12W 24V: 1 bộ · Ống chờ xuyên thành + gioăng kín: 1 bộ · Nguồn cách ly 24V chia theo cụm."
  },
  {
    "id": "ct-ti-04",
    "code": "CT-TI-04",
    "category": "furniture",
    "title": "Tường chắn đất cảnh quan BTCT & Hệ lỗ thoát nước ngầm",
    "titleEn": "Landscape Retaining Wall with Weep Holes & Sub-Drainage",
    "drawingType": "retaining-wall",
    "scale": "1:20",
    "standards": [
      "TCVN 5574:2018",
      "TCVN 4447:2012"
    ],
    "applications": [
      "Biệt thự / Resort",
      "Công viên / Đô thị",
      "Hạ tầng kỹ thuật"
    ],
    "keySpecs": {
      "Chiều cao tường chắn điển hình": "600 – 1,800 mm (trên 1.8 m cần thiết kế kết cấu cọc/bản đáy rộng riêng)",
      "Bề rộng chân móng chữ L/T": "B_móng ≈ (0.5 – 0.65) × H_tường",
      "Lỗ thoát nước thân tường (Weep Holes)": "Ống PVC Ø60–75 đặt dốc 5% ra ngoài, bước ngang 1.5–2.0 m",
      "Tầng lọc sau lưng tường": "Đá dăm 1x2 dày 300 mm bọc vải địa + ống thu đáy Ø110 chống áp lực thủy tĩnh"
    },
    "summary": "Cấu tạo tường chắn giật cấp đồi cỏ, taluy công viên và sân vườn dốc — triệt tiêu áp lực nước ngầm sau lưng tường để tường không bị phồng nứt hay đổ sập mùa mưa.",
    "layers": [
      {
        "no": 1,
        "name": "Mũ tường đá cắt nước & Đá ốp mặt ngoài",
        "spec": "Ốp đá chẻ/đá Granite mặt ngoài; mặt sau lưng tường quét 2 lớp chống thấm bitum/xi măng",
        "thickness": "30 mm"
      },
      {
        "no": 2,
        "name": "Thân & Bản móng chữ L BTCT M250",
        "spec": "Dày 200–250mm, thép chịu lực chính đặt phía đất đắp (mặt chịu kéo), bê tông lót M100 dày 100mm",
        "thickness": "220 mm"
      },
      {
        "no": 3,
        "name": "Lỗ thoát nước thân tường (Weep Holes) Ø60",
        "spec": "Đặt cách mặt sân trước 150–200mm, bọc lưới/vải địa đầu trong để thoát áp lực nước ngầm",
        "thickness": "a1500 mm"
      },
      {
        "no": 4,
        "name": "Lớp đá dăm lọc 1x2 sau lưng tường & Ống thu đáy",
        "spec": "Rộng 300mm chạy suốt chiều cao đắp đất, bọc vải địa ART12 và đặt ống đục lỗ Ø110 ở đáy",
        "thickness": "300 mm"
      }
    ],
    "qaChecklist": [
      "Lớp đá dăm + vải địa sau lưng tường là BẮT BUỘC — 80% sự cố nứt đổ tường chắn cảnh quan là do nước mưa tích tụ gây áp lực thủy tĩnh.",
      "Đất đắp sau lưng tường phải đầm từng lớp 200 mm bằng đầm cóc (không dùng xe lu nặng sát lưng tường mới đổ).",
      "Bố trí khe lún / khe co giãn 20 mm mỗi 12–15 m chiều dài tường chắn."
    ],
    "boq": "1 md tường chắn H=1.2m: BTCT M250 ~0.42 m³ · Đá 1x2 lọc sau lưng: ~0.32 m³ · Vải địa ART12: ~2.0 m² · Ống Ø110: 1 md."
  }
];
