# Phân tích NParks Flora & Fauna Web và kế hoạch làm website tương tự

> Nguồn: https://www.nparks.gov.sg/florafaunaweb (crawl ngày 12/12/2026).
> Robots.txt cho phép mọi user-agent, nên việc crawl là hợp lệ.
> Tài liệu chỉ phân tích **ý tưởng và cấu trúc** để làm sản phẩm tương tự. **Không** sao chép nội dung, ảnh hay dữ liệu: những thứ này thuộc bản quyền National Parks Board (Singapore).

---

## 1. Ý tưởng cốt lõi

**Một cổng tra cứu (one-stop portal) về thực vật và động vật của một quốc gia hoặc khu vực.**

- **Mục tiêu:** cung cấp thông tin khoa học có kiểm chứng về cây trồng và động vật hoang dã. Trang phục vụ người yêu thiên nhiên, người làm vườn, sinh viên và ngành cảnh quan.
- **Nguồn dữ liệu:** sách *1001 Garden Plants in Singapore*, *Singapore Red Data Book*, các bài báo khoa học và sách hướng dẫn thực địa. Dữ liệu được cập nhật liên tục, có ảnh mới.
- **Giá trị khác biệt:**
  1. Mỗi loài là một **hồ sơ có cấu trúc** gồm hàng chục thuộc tính chuẩn hoá. Nhờ vậy trang lọc được theo tiêu chí như "cây ven biển, chịu hạn, thu hút chim".
  2. Có **biểu tượng nhanh**: nắng, nước, thu hút ong hoặc chim, loài bản địa…
  3. Có **tài liệu giáo dục** đi kèm: field guide, so sánh loài dễ nhầm, đặc điểm nhận dạng.
  4. Có nội dung **"sống"**: loài mới thêm, Cây của tháng, Động vật của tháng, mục "Bạn có biết?".

---

## 2. Sơ đồ website (sitemap)

```mermaid
flowchart TD
  H[Trang chủ] --> S[Xem tất cả loài / Tìm kiếm]
  H --> W[Giới thiệu]
  H --> U[Hướng dẫn: Tìm kiếm nâng cao]
  H --> R[Tài nguyên]
  H --> N[Tin tức]
  R --> R1[Field Guides - PDF]
  R --> R2[So sánh cây dễ nhầm - PDF]
  R --> R3[Spot Characters - đặc điểm nhận dạng]
  R --> R4[Sách 1001 Garden Plants - PDF]
  S --> F["Trang loài Flora /flora/{a}/{b}/{id}"]
  S --> A["Trang loài Fauna /fauna/{a}/{b}/{id}"]
```

| URL | Nội dung |
|---|---|
| `/florafaunaweb` | Trang chủ |
| `/species-search` | Danh sách loài, bộ lọc, tìm kiếm nâng cao, xuất PDF |
| `/flora/2/4/2431` | Trang chi tiết thực vật. URL theo dạng `/{chữ số 1}/{chữ số 2}/{ID}` để chia thư mục |
| `/fauna/1/9/194` | Trang chi tiết động vật |
| `/who-we-are` | Giới thiệu |
| `/how-to-use/how-to-use-advanced-search` | Hướng dẫn tìm kiếm nâng cao |
| `/resource/field-guides` | Sách hướng dẫn thực địa (PDF, có phân trang) |
| `/resource/plant-comparison` | So sánh các loài trông giống nhau (PDF, khoảng 6 trang danh sách trở lên) |
| `/resource/spot-characters` | Đặc điểm nhận dạng, ví dụ "lá mọc vòng", "hoa mọc trên thân" |
| `/resource/1001-garden-plants-in-singapore` | Bộ sách 3 tập, hơn 2.700 loài (PDF) |
| `/resource/news-listing` | Tin tức |

---

## 3. Các trang chính

### 3.1 Trang chủ
- Ô tìm kiếm lớn, chọn được phạm vi **Tất cả / Thực vật / Động vật**, có gợi ý tự động (autocomplete).
- Nút mở **Tìm kiếm nâng cao** dạng modal.
- Carousel **What's New**: các loài vừa thêm, gồm ảnh và tên khoa học in nghiêng.
- **Bộ đếm**: tổng số loài thực vật và giống trồng, tổng số loài động vật.
- **Plant of the Month** và **Animal of the Month**: đoạn mô tả ngắn và nút "Learn more".
- **Did you know?**: các thẻ kể chuyện ngắn về loài, có thể dẫn tới trang so sánh.
- Banner tin tức, link mạng xã hội.

### 3.2 Danh sách loài và tìm kiếm (`/species-search`)
- Dạng lưới hoặc danh sách, mỗi trang tải 20 mục, có phân trang.
- **Sắp xếp** theo tên khoa học hoặc tên thường gọi.
- **Bộ lọc nhanh (tags):** Thu hút đa dạng sinh học, Ăn được, Có mùi thơm, Bản địa, Ven biển và biển, Nước ngọt, Trên cạn.
- **Tìm kiếm nâng cao** (nhiều điều kiện, khuyến nghị tối đa 3):
  1. Chọn nhóm Động vật hoặc Thực vật.
  2. Chọn danh mục, ví dụ "Plant Care", "Foliar"…
  3. Chọn trường, ví dụ "Light Preference".
  4. Chọn giá trị, ví dụ "Full Sun".
  5. Bấm "+ Add" để thêm điều kiện, rồi bấm Search.
- **Xuất báo cáo PDF** gửi qua email.
- API nội bộ quan sát được trong HTML: `GetSpecies`, `GetSpeciesFilter`, `GetSpeciesSuggestions`, `FFWReport/SendEmail`.

### 3.3 Trang chi tiết thực vật (ví dụ *Scaevola taccada*)
Phần đầu trang có tên khoa học, tác giả, họ, synonyms, tên thường gọi và **dãy icon đặc tính**, ví dụ: Full Sun, Moderate Water, Bee-Attracting, Bird-Attracting, Native, Coastal, Roadside, Ornamental Leaves, Drought Tolerant, Shrub, Tree.

Các mục bên dưới dạng tab hoặc accordion, có menu "Explore more topics":

| Nhóm | Trường dữ liệu |
|---|---|
| **Name** | Family, Genus, Species epithet, Authority, Name status, Synonyms, Common names, Comments |
| **Classifications & Characteristics** | Plant division, Growth form, Lifespan, Mode of nutrition, Plant shape, Max height |
| **Biogeography** | Native distribution, Native habitat, Climate zone, Local conservation status |
| **Description & Ethnobotany** | Growth form, Foliage, Flowers, Fruit, Habitat, Associated fauna, Cultivation, Ethnobotanical uses (thuốc, ăn được…) |
| **Landscaping** | Mô tả cảnh quan, Desirable features, Landscape uses |
| **Fauna, Pollination & Dispersal** | Động vật liên quan, cách thụ phấn, cách phát tán hạt |
| **Plant Care & Propagation** | Light, Water, Growth rate, Rootzone tolerance, Propagation method |
| **Foliar** | Retention, Colour, Texture, Type, Arrangement, Attachment, Shape, Venation, Margin, Apex, LAI (Leaf Area Index) |
| **Floral** | Sexuality, Colour, Grouping, Location, Symmetry |
| **Fruit, Seed & Spore** | Colour, Classification, Type |
| **Image Repository** | Thư viện ảnh (lightbox) |
| **Others** | Master ID, Species ID, Disclaimer y tế, ngày cập nhật |

### 3.4 Trang chi tiết động vật (ví dụ *Cypraea tigris*)
- Name: Taxonomic Group 1 và 2, Family, Genus, Species, Author, Common names, Species summary.
- Ecology, Habitat & Location: Ecological notes, Habitats, Distribution.
- Conservation: Trends & threats, Scientific interest, Conservation notes.
- Status: Red Data Book (ví dụ "Endangered (EN) [2008]").
- Photos, References (trích dẫn tài liệu).
- **You may also like**: các loài cùng chi.

### 3.5 Trang tài nguyên
Mỗi trang là danh sách bài, mỗi bài gồm tiêu đề, ngày, mô tả ngắn và link tải PDF kèm dung lượng. Có phân trang.

---

## 4. Mô hình dữ liệu đề xuất

```mermaid
erDiagram
  SPECIES ||--o{ SPECIES_ATTRIBUTE : has
  ATTRIBUTE ||--o{ SPECIES_ATTRIBUTE : "value of"
  ATTRIBUTE_GROUP ||--o{ ATTRIBUTE : contains
  SPECIES ||--o{ IMAGE : has
  SPECIES ||--o{ COMMON_NAME : has
  SPECIES ||--o{ SYNONYM : has
  SPECIES }o--|| FAMILY : "belongs to"
  SPECIES ||--o{ SPECIES_TAG : tagged
  TAG ||--o{ SPECIES_TAG : ""
  SPECIES ||--o{ REFERENCE : cites
  RESOURCE }o--o{ SPECIES : mentions

  SPECIES {
    int id
    string kingdom "flora|fauna"
    string scientific_name
    string authority
    string slug
    text summary
    string conservation_status
    datetime updated_at
  }
  ATTRIBUTE {
    int id
    string key "light_preference"
    string label
    string type "enum|multi|text|number"
    bool filterable
  }
  SPECIES_ATTRIBUTE {
    int species_id
    int attribute_id
    string value
  }
  RESOURCE {
    int id
    string type "field_guide|comparison|spot_character|news"
    string title
    date published
    string pdf_url
  }
```

> [!TIP]
> Nên dùng mô hình **thuộc tính động** (EAV), hoặc cột `JSONB` với danh sách thuộc tính định nghĩa sẵn. Khi đó Advanced Search tự sinh được UI theo bộ ba "Danh mục → Trường → Giá trị", và thêm thuộc tính mới không cần sửa code.

---

## 5. Kiến trúc kỹ thuật đề xuất

| Lớp | Lựa chọn |
|---|---|
| Frontend | Next.js (App Router), SSG/ISR cho trang loài để SEO tốt, Tailwind |
| CMS và Admin | Payload CMS / Strapi / Directus, hoặc admin tự viết, để nhà khoa học nhập liệu |
| Database | PostgreSQL (Neon/Supabase), bật `pg_trgm` cho tìm kiếm mờ |
| Tìm kiếm | Meilisearch / Typesense / Algolia, dùng faceted filter cho tags và thuộc tính |
| Ảnh và PDF | Vercel Blob / Cloudinary / S3 kèm CDN |
| Xuất PDF | Tạo phía server bằng `@react-pdf/renderer` hoặc Playwright, gửi email qua Resend |
| Đa ngôn ngữ | `next-intl` (VI/EN), tên khoa học giữ nguyên |
| Hosting | Vercel |

---

## 6. Ý tưởng làm khác hoặc tốt hơn

1. **Nhận dạng bằng ảnh (AI):** chụp lá hoặc hoa để gợi ý loài.
2. **Khoá định loại tương tác:** trả lời từng câu hỏi (lá đơn hay kép? mép lá?…) để thu hẹp kết quả. Cách này kế thừa ý tưởng "Spot Characters".
3. **Bản đồ phân bố:** dùng dữ liệu iNaturalist hoặc GBIF, hoặc ghi nhận từ cộng đồng.
4. **So sánh loài trực tiếp trên web**, thay vì chỉ có PDF.
5. **Công cụ chọn cây cho vườn:** nhập điều kiện (nắng, ban công, ven biển) để nhận danh sách cây phù hợp.
6. **Bộ sưu tập cá nhân** và danh sách yêu thích.
7. **Trợ lý chat (RAG)** trả lời câu hỏi dựa trên cơ sở dữ liệu loài.
8. Bản địa hoá cho Việt Nam: xem mục 8.

---

## 7. Nguồn dữ liệu hợp pháp để khởi tạo

- **GBIF** (gbif.org): dữ liệu phân bố và phân loại, phần lớn theo giấy phép CC0/CC-BY.
- **iNaturalist**: ảnh giấy phép CC, ghi nhận quan sát.
- **POWO / World Flora Online**: danh pháp thực vật.
- **IUCN Red List API**: tình trạng bảo tồn (cần đăng ký).
- **Wikimedia Commons / Wikidata**: ảnh và tên gọi đa ngôn ngữ.
- Hợp tác với viện nghiên cứu, vườn quốc gia hoặc trường đại học để có dữ liệu chuyên môn.

> [!WARNING]
> Không nên crawl hàng loạt rồi đăng lại nội dung, ảnh hay PDF của NParks. Chỉ nên lấy **cấu trúc và ý tưởng**, còn dữ liệu lấy từ các nguồn mở ở trên hoặc tự biên soạn.

---

## 8. Phiên bản cho Việt Nam

### 8.1 Định vị
**"Hệ Động Thực Vật Việt Nam"**: cổng tra cứu bằng tiếng Việt về loài bản địa và cây trồng phổ biến ở Việt Nam. Trang phục vụ học sinh, sinh viên, người làm vườn, ngành cảnh quan đô thị, kiểm lâm và du lịch sinh thái.

### 8.2 Trường dữ liệu bổ sung hoặc thay thế
| Trường | Giá trị ví dụ |
|---|---|
| Tên tiếng Việt và tên địa phương | Muống biển, Phong ba, Cây hếp |
| Tên dân tộc (nếu có) | Tên tiếng Tày, Thái, Ê Đê… |
| Tình trạng bảo tồn | **Sách Đỏ Việt Nam** (bản mới nhất) (EX, EW, CR, EN, VU…), **IUCN**, **Nghị định 84/2021/NĐ-CP** (nhóm IA/IB, IIA/IIB), **CITES** |
| Vùng phân bố | Tây Bắc, Đông Bắc, ĐB sông Hồng, Bắc Trung Bộ, Nam Trung Bộ, Tây Nguyên, Đông Nam Bộ, ĐB sông Cửu Long, Biển đảo |
| Khu bảo tồn / VQG có loài | Cúc Phương, Cát Tiên, Bạch Mã, Phong Nha – Kẻ Bàng, Côn Đảo… |
| Sinh cảnh | Rừng thường xanh, rừng khộp, rừng ngập mặn, núi đá vôi, đất ngập nước, rạn san hô |
| Khí hậu trồng phù hợp | Miền Bắc (có mùa đông lạnh), miền Trung (bão, cát), miền Nam (nóng quanh năm), Tây Nguyên (cao nguyên) |
| Công dụng truyền thống | Dược liệu (đối chiếu *Những cây thuốc và vị thuốc Việt Nam*, Đỗ Tất Lợi), ăn được, gỗ, cảnh |
| Chịu mặn / chịu ngập | Quan trọng cho ĐB sông Cửu Long và ven biển |
| Cây đô thị | Phù hợp trồng vỉa hè (theo danh mục cây xanh đô thị của các thành phố) |

### 8.3 Bộ lọc nhanh (tags) đề xuất
Loài bản địa · Đặc hữu Việt Nam · Có trong Sách Đỏ · Cây thuốc · Ăn được · Cây cảnh · Rừng ngập mặn · Ven biển · Núi đá vôi · Thu hút chim/ong/bướm · Cây đường phố · Loài ngoại lai xâm hại

### 8.4 Nội dung đặc thù Việt Nam
- **Cây/Con của tháng** gắn với mùa: hoa ban (tháng 3), phượng (tháng 5), hoa sữa (tháng 10), chim di cư (mùa đông).
- **Phân biệt loài dễ nhầm**: Sưa và Trắc, Lan kim tuyến và cây giả mạo, rắn độc và rắn lành.
- **Loài ngoại lai xâm hại**: Mai dương, Ốc bươu vàng, Bèo tây.
- **Hướng dẫn thực địa** cho từng Vườn quốc gia.
- **Cảnh báo**: không mua bán động vật hoang dã, kèm đường dây nóng 1800-1522 (ENV).

### 8.5 Nguồn dữ liệu cho Việt Nam
- **GBIF Vietnam** và **iNaturalist** (lọc theo Việt Nam): ghi nhận và ảnh CC.
- **Sách Đỏ Việt Nam**, *Cây cỏ Việt Nam* (Phạm Hoàng Hộ), *Danh lục các loài thực vật Việt Nam*: dùng làm tài liệu tham khảo để tự biên soạn, **không sao chép nguyên văn**.
- Hợp tác: Viện Sinh thái và Tài nguyên Sinh vật (IEBR), Bảo tàng Thiên nhiên Việt Nam, các VQG, khoa Sinh của các trường đại học, WWF/ENV/PanNature.

### 8.6 Lưu ý pháp lý
- Thông tin vị trí của loài nguy cấp (lan quý, gỗ quý, động vật bị săn bắt) **phải ẩn hoặc làm mờ** để tránh khai thác trái phép.
- Phần dược liệu cần disclaimer "không thay thế tư vấn y tế".
- Ghi rõ nguồn và giấy phép ảnh (CC-BY/CC-BY-NC).

---

## 9. Lộ trình MVP

| Giai đoạn | Phạm vi |
|---|---|
| **MVP (4–6 tuần)** | Trang chủ, danh sách loài kèm bộ lọc tags và tìm kiếm, trang chi tiết loài, admin nhập liệu, khoảng 100–200 loài mẫu |
| **V1** | Advanced Search nhiều điều kiện, thư viện ảnh, mục tài nguyên (PDF), Cây/Động vật của tháng, đa ngôn ngữ |
| **V2** | Xuất PDF qua email, so sánh loài, khoá định loại tương tác |
| **V3** | Nhận dạng ảnh bằng AI, bản đồ, ghi nhận từ cộng đồng, chatbot |
