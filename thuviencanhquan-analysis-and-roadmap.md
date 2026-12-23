# Phân tích `thuviencanhquan.vn` & Lộ trình Phát triển trên Kiến trúc `vn-flora-fauna`

> Tài liệu đối chiếu trực tiếp từ **Thư Viện Cảnh Quan** (`https://thuviencanhquan.vn/`), kết hợp định hướng đã triển khai trên bản mẫu Netlify (`https://luc-diep-cay-xanh.netlify.app/`) và tuân thủ hoàn toàn kiến trúc kỹ thuật của repo **`vn-flora-fauna`** (Next.js 16 App Router + `cacheComponents` + React 19 + TypeScript + Tailwind CSS 4 + song ngữ `[lang]` `vi`/`en` + Firebase/Firestore).

---

## 1. Kiến trúc dữ liệu & Quy mô hiện tại của `thuviencanhquan.vn`

Qua khảo sát trực tiếp các endpoint công khai (`GET /api/stats/homepage`, `/api/catalog/*`, `/api/plants/id/{id}`, `/api/water-features`), hệ sinh thái của `thuviencanhquan.vn` gồm **7 phân hệ thư viện chuyên ngành** với tổng cộng **13.788 mục dữ liệu** (cập nhật 12/2026):

| # | Phân hệ thư viện | Endpoint công khai | Số lượng | Facets lọc chính |
|---|---|---|---:|---|
| 1 | **Thư viện Cây xanh (Plants)** | `/api/catalog/plants?limit=50&facets=1` & `/api/plants/id/{id}` | **996** | Quốc gia/thị trường (`source_country`), Phân loại tầng tán (`main_category`, `sub_category`), Màu hoa (`flower_color`), Ánh sáng (`light_condition`), Tốc độ sinh trưởng (`growth_rate`), Chiều cao (`height` theo mm) |
| 2 | **Thư viện Vật liệu (Materials)** | `/api/catalog/material?limit=50&facets=1` | **4.138** | Nhóm vật liệu (`category`, `subcategory`), Thương hiệu (`brand`), Bề mặt (`finish`), Ứng dụng (`application`), Chống trượt (`slip`), Ngoài trời/Hồ bơi (`suitable`), Quốc gia |
| 3 | **Thư viện Thoát nước (Drainage)** | `/api/catalog/drainage?limit=50&facets=1` | **1.693** | Chủng loại, Thương hiệu, Vật liệu thân (`body_material`), Cấp chịu tải (`load_class`), Song chắn rác (`grating_type`), Lưu lượng (`flow_rate`), Áp suất (`pressure_bar`), Đường kính (`dn`) |
| 4 | **Thư viện Chiếu sáng (Lighting)** | `/api/catalog/lighting?limit=50&facets=1` | **2.233** | Chủng loại, Thương hiệu, Chỉ số chống nước (`ip_rating`), Nhiệt độ màu (`color_temp`), Góc chiếu (`beam_angle`), Công suất (`wattage`), Quốc gia |
| 5 | **Thư viện Tiện ích & Nội thất ngoài trời (Furniture)** | `/api/catalog/furniture?limit=50&facets=1` | **4.579** | Chủng loại, Thương hiệu, Vật liệu (`material`), Nhóm người dùng (`user_group`), Vị trí (`placement`), Khu chức năng (`zone`), Phong cách (`style`), Mood |
| 6 | **Thư viện Cảnh quan nước (Water Features)** | `/api/water-features` | **131** | Nhóm thiết bị vòi phun, hồ nước, màng lọc, hiệu ứng nước |
| 7 | **Tài nguyên số (Digital Assets / CAD & 3D)** | `/api/catalog/digital` | **18** | Block 2D CAD, model 3D (D5 Render / SketchUp / Revit) |

> **Lưu ý kỹ thuật khi tham chiếu tài nguyên từ `thuviencanhquan.vn`:**
> - Toàn bộ ảnh trả về header `cross-origin-resource-policy: same-origin` nên không thể hotlink chéo domain trực tiếp. Trong Next.js (`vn-flora-fauna`), giải pháp chuẩn là dùng `rewrites()` trong `next.config.ts` để proxy cùng origin `/tvcq-img/:path* -> https://thuviencanhquan.vn/:path*` (tương đương `[[redirects]]` trên Netlify).
> - Endpoint catalog áp dụng rate-limit (~280 req/phút) và yêu cầu `limit >= 50`.
> - **Bản quyền sản phẩm thương mại:** Tương tự khuyến nghị trong `florafaunaweb-analysis.md`, dữ liệu crawl phục vụ tham chiếu nội bộ & dựng khung nhanh. Khi thương mại hóa hoặc mở public lâu dài, cần thay dần bằng ảnh tự chụp / ảnh cấp phép CC (Wikimedia Commons, iNaturalist) và lưu trữ trên Cloud Storage riêng (Firebase Storage / Cloudflare R2).

---

## 2. Phân tích 8 nhóm tính năng cốt lõi của `thuviencanhquan.vn`

1. **Trang chủ kiểu Editorial & Dashboard Thống kê sống (Live Counters):**
   - Hero toàn màn hình với 7 bộ đếm số lượng bấm trực tiếp vào từng thư viện.
   - Băng chuyền (carousel) 7 phân hệ + khối tổng quan 3 cột giúp KTS vào thẳng phân hệ cần tra cứu trong 1 click.
2. **Thư viện Cây xanh chuyên sâu cho KTS (Plant Library `/plants`):**
   - **Bộ lọc Facet động bên trái (Accordion 6 nhóm + số đếm thực tế):**
     - Phân loại tầng tán 9 nhóm: *Bóng mát (218), Cây tầm trung / Tiểu mộc (65), Bụi cao (135), Bụi thấp (241), Phủ nền (53), Dây leo (78), Thủy sinh (30), Nội thất (35), Xương rồng & Mọng nước (61)*.
     - Màu hoa (12 nhóm màu chuẩn hóa song ngữ), Điều kiện ánh sáng (4 mức), Tốc độ sinh trưởng (3 mức), Dải chiều cao theo `mm` (0–300, 300–1000, 1000–2000, 2000–5000, >5000), Quốc gia/Thị trường (`VN`, `US`, `AE`, `SA`, `KW`).
   - **Đa chế độ hiển thị & Phân trang:** Chuyển đổi nhanh Grid / List gọn 3 cột / CAD 2D Preview, phân trang 60 mục/trang để đảm bảo tốc độ mượt với gần 1.000 loài.
3. **Trang Chi tiết Loài 50/50 & Thư viện Ảnh phân góc (Multi-Angle Tagged Gallery):**
   - **Ảnh gắn thẻ góc chụp:** `whole_plant` (Tổng thể cây), `flower` (Hoa), `leaf` (Lá), `landscape` (Ứng dụng cảnh quan), `supply_size` (Quy cách bầu/cung ứng), `fruit_seed` (Quả/hạt), `root` (Rễ) kèm **Lightbox phóng to 60%–300%**.
   - **Thông số kỹ thuật KTS:** Mã ký hiệu (`code` 3 ký tự như `MVA`, `MCA`, `CRQ`), chiều cao & đường kính tán (`mm`/`m`), ánh sáng, nhu cầu nước, đất trồng, **4 thanh mức độ chịu đựng môi trường** (chịu hạn, chịu mặn, chịu gió, chịu ô nhiễm đô thị), tên model 3D (`d5Name` cho D5 Render).
4. **Kho Bộ Phối Cây (`/phoi-cay` — Planting Combos):**
   - Tập hợp các tổ hợp phối cây theo tầng tán (Bóng mát + Tầm trung + Bụi cao + Bụi thấp + Phủ nền) theo chủ đề không gian: *Nhiệt đới resort, Ven biển chịu mặn, Sân vườn nhà phố, Mái tầng hầm / Roof garden, Công viên đô thị*.
5. **Công cụ Phối cây / Thiết kế Bảng cây dự án (`/palette-designer`):**
   - Cho phép KTS gom cây từ thư viện vào **Bảng cây công trình (Project Plant Palette)**, gán mã ký hiệu, số lượng, chiều cao quy cách, xem tỷ lệ phân tầng tán và **xuất bảng danh mục cây sang CSV/Excel hoặc In hồ sơ PDF**.
6. **Hệ thống Tài nguyên CAD / 3D & Chi tiết Kỹ thuật Điển hình (Mở rộng từ `luc-diep-cay-xanh.netlify.app`):**
   - Đây là điểm vượt trội cần bổ sung mạnh hơn `thuviencanhquan.vn` (hiện mới có 18 block digital):
     - **Ký hiệu 2D CAD mặt bằng & mặt đứng** sinh tự động chuẩn layer `L-PLNT-*`, xuất trực tiếp **`.DXF` (AutoCAD R12)** & **`.SVG`** cho từng loài cây.
     - **Thư viện 32 Chi tiết Cấu tạo Kỹ thuật Cảnh quan Điển hình** (6 nhóm: *Trồng cây & Bồn cây, Sân đường & Lát đá, Thoát nước cảnh quan, Cảnh quan nước & Hồ, Chiếu sáng cảnh quan, Tiện ích & Kết cấu*) kèm bản vẽ mặt cắt CAD tương tác (nền Tối AutoCAD / Sáng in ấn), tiêu chuẩn TCVN/QCVN, checklist nghiệm thu QA/QC, định mức BOQ tham khảo và tải `.DXF`/`.SVG`.
7. **So sánh đối chiếu 2 loài (`/compare` — Kế thừa thế mạnh từ `vn-flora-fauna`):**
   - Đặt 2 loài cạnh nhau để KTS so sánh nhanh kích thước, tầng tán, ánh sáng, nước, chịu hạn/mặn và đặc điểm nhận dạng.
8. **Quản trị nội dung & Cơ sở dữ liệu Live (`/admin` + Firestore — Kế thừa từ `vn-flora-fauna`):**
   - Lưu trữ tập trung trên Firebase Firestore, đăng nhập phân quyền Admin, cập nhật/thêm mới loài ngay trên giao diện web và đồng bộ cache qua Next.js `"use cache"`.

---

## 3. Ánh xạ Kiến trúc Hợp nhất (`vn-flora-fauna` × `thuviencanhquan.vn` × `luc-diep-cay-xanh`)

| Lớp kiến trúc | Có sẵn trong `vn-flora-fauna` | Nâng cấp tích hợp (Đã thực hiện & Lộ trình) |
|---|---|---|
| **Framework & Routing** | Next.js 16.5.1 App Router, `cacheComponents: true`, `proxy.ts` song ngữ `/vi`, `/en` | Giữ nguyên kiến trúc `[lang]`, bổ sung route `/[lang]/details` (Chi tiết CAD điển hình) và `/[lang]/palette` (Phối cây & Palette Designer), thêm `rewrites()` `/tvcq-img/:path*` trong `next.config.ts` |
| **Mô hình dữ liệu (`src/lib/types.ts`)** | `Species` (`L = {vi, en}`, `PlantTraits`, `RegionId`, `TagId`, `IucnStatus`) | Mở rộng tương thích ngược `Species` với `landscape?: LandscapeMeta` (mã cây `code`, chiều cao/tán `mm`, phân tầng 9 nhóm, màu hoa, chịu hạn/mặn/gió/ô nhiễm, `d5Name`, layer CAD) và `gallery?: GalleryImage[]` (ảnh phân góc có tag) |
| **Nguồn dữ liệu (`src/data/` + `species-store.ts`)** | ~120 loài mẫu tĩnh (`species.ts`) + Firestore REST live (`getLiveSpecies()`) | Hợp nhất thêm **996 loài cây từ `thuviencanhquan.vn`** (lọc trùng tự động theo `slug`/`scientificName`, tổng >1.050 loài), kèm **32 chi tiết kỹ thuật cảnh quan (`tech-details.ts`)** và bộ sinh CAD (`cad-symbols.ts`, `tech-drawings.ts`) |
| **Giao diện tra cứu (`SpeciesExplorer.tsx`)** | Lọc theo giới, vùng, IUCN, họ, `PlantTraits` | Nâng cấp thành bộ lọc KTS Cảnh quan: thêm lọc Phân loại tầng tán (9 nhóm), Màu hoa, Chiều cao (mm), Thị trường; chuyển đổi chế độ **Lưới / Danh sách / Ký hiệu CAD 2D**; phân trang **60 loài/trang**; nút **+ Palette** thêm nhanh vào bảng cây dự án |
| **Trang chi tiết (`species/[slug]/page.tsx`)** | 1 ảnh tĩnh + thông tin sinh học + `PlantTraits` | Nâng cấp thành **Multi-Angle Gallery có lọc thẻ góc chụp + Lightbox phóng to**, bảng thông số KTS, **4 thanh mức độ chịu đựng môi trường**, **Ký hiệu 2D CAD mặt bằng + tải `.DXF` / `.SVG`** và nút thêm vào Palette / So sánh |

---

## 4. Lộ trình Phát triển 4 Giai đoạn (Roadmap)

### Giai đoạn 1 — Nền tảng Thư viện Cây xanh & Chi tiết CAD (Đã hoàn thành trong bản nâng cấp này)
- Hợp nhất kiến trúc `vn-flora-fauna` (Next.js 16 + TypeScript + Tailwind 4 + `[lang]` + Firestore) với toàn bộ **996 loài cây** đã thu thập từ `thuviencanhquan.vn` và **32 chi tiết cấu tạo kỹ thuật điển hình**.
- Xây dựng hoàn chỉnh 5 phân hệ hoạt động ngay:
  1. **Trang chủ Cổng Thư viện Cảnh quan** (`/[lang]`) với thống kê trực tiếp, lối vào nhanh phân hệ và danh mục tầng tán.
  2. **Tra cứu Cây xanh nâng cao** (`/[lang]/species`) với bộ lọc KTS + phân trang 60/trang + chế độ xem Grid / List / CAD 2D.
  3. **Hồ sơ Chi tiết Loài** (`/[lang]/species/[slug]`) với Gallery ảnh phân góc (`whole_plant`, `flower`, `leaf`, `landscape`, `supply_size`), Lightbox phóng to, thanh chịu hạn/mặn/gió/ô nhiễm và **tải file `.DXF`/`.SVG` ký hiệu CAD 2D**.
  4. **Thư viện Chi tiết Kỹ thuật Điển hình** (`/[lang]/details`) với 32 chi tiết chuẩn TCVN, mặt cắt CAD tương tác Sáng/Tối, tải `.DXF`/`.SVG`, checklist QA/QC và BOQ.
  5. **Phối cây & Palette Designer** (`/[lang]/palette`) gồm các bộ phối cây mẫu theo chủ đề + bảng cây dự án cá nhân xuất CSV/Excel & In PDF.

### Giai đoạn 2 — Mở rộng 5 Phân hệ Vật tư Cảnh quan & Đồng bộ Database Cloud (Ngắn hạn — 2–4 tuần)
- **Đẩy toàn bộ dữ liệu lên Cloud DB** (Firebase Firestore kết hợp Algolia/Meilisearch hoặc Postgres/Supabase full-text search) thay vì nạp JSON tĩnh vào bộ nhớ, giải quyết rủi ro phình bundle khi vượt 2.000 mục.
- **Tích hợp tiếp 5 thư viện còn lại:** Vật liệu lát (4.138), Tiện ích ngoài trời (4.579), Chiếu sáng (2.233), Thoát nước (1.693), Cảnh quan nước (131) theo chung cấu trúc Route `/[lang]/catalog/[type]` với phân trang server-side và facet động.
- **Di chuyển hình ảnh về Storage riêng** (Cloudflare R2 / Firebase Storage) kèm ảnh cấp phép CC (Wikimedia/iNaturalist) để loại bỏ hoàn toàn phụ thuộc proxy bên thứ ba.

### Giai đoạn 3 — Liên kết trực tiếp Hồ sơ AutoCAD (`.DWG`/`.DXF`) & Danh mục Cây Dự án (Trung hạn — 1–2 tháng)
> *Đáp ứng trực tiếp yêu cầu tương lai của người dùng: nạp file AutoCAD triển khai dự án & danh mục cây xanh để web tự động liên kết, dẫn đúng vị trí và hiển thị đúng chi tiết.*
- **Bộ đọc (Parser) `.DXF` / AutoCAD Plant Schedule:**
  - Tải lên file `.DXF` (hoặc xuất bảng `DATAEXTRACTION` CSV/Excel từ AutoCAD).
  - Tự động đọc tên **Block Reference (`INSERT`)**, **Layer (`L-PLNT-*`, `L-DETL-*`)**, tọa độ `(X, Y)` và **Attribute (`CODE`, `HEIGHT`, `SPREAD`, `QTY`)**.
  - Khớp tự động mã cây (ví dụ `MVA`, `MCA`, `CX-BM-01`) với ID loài trong thư viện và mã chi tiết (`CT-CX-01`, `CT-SD-01`...) trong `/[lang]/details`.
- **Trình xem Mặt bằng Tương tác (Interactive CAD Plan Viewer):**
  - Hiển thị mặt bằng CAD vector ngay trên trình duyệt (pan/zoom mượt bằng SVG/Canvas).
  - Bấm vào bất kỳ ký hiệu cây hoặc callout chi tiết nào trên bản vẽ mặt bằng -> mở ngay **Drawer hồ sơ cây / chi tiết cấu tạo điển hình tương ứng**, tự động thống kê khối lượng (BOQ) toàn dự án.

### Giai đoạn 4 — Cộng tác Nhóm Thiết kế, Xuất Hồ sơ BIM/Revit & AI Gợi ý Phối cây (Dài hạn)
- **Tài khoản & Không gian Dự án (Project Workspace):** Lưu nhiều dự án trên Firestore, chia sẻ link duyệt bảng cây với Chủ đầu tư, nhận xét trực tiếp từng hạng mục.
- **Tích hợp BIM / Revit / D5 Render:** Gắn file `.rfa` (Revit Family), `.skp` (SketchUp), mã `d5Name` (D5 Render) vào từng loài và xuất bảng thống kê chuẩn Revit Schedule.
- **Trợ lý AI gợi ý danh mục cây theo điều kiện công trình:** Nhập vùng khí hậu, độ mặn ven biển, tải trọng sàn tầng hầm, ngân sách -> AI đề xuất bộ phối cây nhiều tầng kèm cảnh báo loài xâm hại / rễ phá vỡ hạ tầng.
