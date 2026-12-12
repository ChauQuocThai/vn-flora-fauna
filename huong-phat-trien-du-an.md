# Hướng phát triển dự án: Cổng tra cứu Động Thực Vật Việt Nam

Định hướng xây dựng nền tảng tra cứu đa dạng sinh học Việt Nam (lấy cảm hứng từ NParks Flora & Fauna Web), kết hợp dữ liệu khoa học chuẩn hoá với trải nghiệm tìm kiếm và nhận dạng hiện đại.

---

## 1. Mục tiêu & Đối tượng
- **Mục tiêu:** Trở thành cổng tra cứu tiếng Việt (hỗ trợ song ngữ Anh) đáng tin cậy về thực vật và động vật tại Việt Nam.
- **Đối tượng chính:** Học sinh – sinh viên, người làm vườn/cảnh quan đô thị, kiểm lâm, hướng dẫn viên du lịch sinh thái và người yêu thiên nhiên.

---

## 2. Các giai đoạn phát triển

### Giai đoạn 1: Nền tảng & Dữ liệu lõi (MVP)
- Hoàn thiện cấu trúc dữ liệu chuẩn cho từng loài (tên Việt/khoa học, phân loại, nhận dạng, sinh cảnh, vùng phân bố, tình trạng bảo tồn theo Sách Đỏ VN & IUCN).
- Xây dựng bộ 3 trang cốt lõi: Trang chủ, Tra cứu & lọc loài, Trang chi tiết loài.
- Hỗ trợ song ngữ Việt – Anh và tìm kiếm không dấu.
- Nhập trước bộ dữ liệu mẫu chất lượng cao (~100–200 loài tiêu biểu, bản địa, đặc hữu, nguy cấp và xâm hại).

### Giai đoạn 2: Tìm kiếm nâng cao & Học liệu
- **Tìm kiếm nâng cao đa điều kiện** (theo đặc điểm lá, hoa, môi trường sống, công dụng, vùng sinh thái).
- **Kho tài nguyên số:** Tài liệu hướng dẫn thực địa (Field Guides) theo Vườn quốc gia, bảng phân biệt các loài dễ nhầm lẫn, nhận dạng theo đặc điểm nổi bật.
- **Nội dung định kỳ:** Cây/Động vật của tháng theo mùa, chuyên mục "Bạn có biết?".
- Hệ thống CMS/Admin để cộng tác viên và chuyên gia biên tập, kiểm duyệt bài.

### Giai đoạn 3: Tương tác & Dữ liệu mở
- **Tích hợp dữ liệu mở:** Kết nối ảnh có bản quyền mở (CC) và dữ liệu phân bố từ GBIF, iNaturalist, Wikimedia Commons.
- **Bản đồ phân bố** theo 8 vùng sinh thái và các Vườn quốc gia / Khu bảo tồn (ẩn tọa độ chính xác đối với loài quý hiếm để chống săn bắt/khai thác).
- **Công cụ gợi ý cây trồng:** Chọn cây phù hợp theo vùng khí hậu, ánh sáng, không gian (ban công, sân vườn, đường phố, ven biển).
- **So sánh loài trực tiếp** trên web và xuất hồ sơ loài ra PDF.

### Giai đoạn 4: AI & Cộng đồng
- **Nhận dạng loài bằng hình ảnh (AI)** từ ảnh chụp lá, hoa hoặc động vật.
- **Khoá định loại tương tác:** Trả lời chuỗi câu hỏi trắc nghiệm để tìm ra loài.
- **Đóng góp cộng đồng (Citizen Science):** Người dùng gửi ảnh ghi nhận ngoài tự nhiên để chuyên gia xác minh.
- **Trợ lý hỏi đáp (RAG)** tra cứu nhanh dựa trên kho dữ liệu loài đã kiểm chứng.

---

## 3. Nguyên tắc vận hành
- **Bản quyền & Nguồn tin:** Tự biên soạn nội dung, chỉ dùng ảnh có giấy phép hợp lệ (CC) và ghi nguồn đầy đủ.
- **Bảo vệ loài nguy cấp:** Không công khai vị trí chi tiết của các loài có nguy cơ bị săn bắt, buôn bán (lan quý, gỗ quý, tê tê, sao la...).
- **Thẩm định chuyên môn:** Hợp tác với các viện nghiên cứu, Vườn quốc gia, trường đại học để rà soát dữ liệu định kỳ.
