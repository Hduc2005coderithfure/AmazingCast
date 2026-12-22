# AmazingCast — Đặc tả sản phẩm & kỹ thuật (`SPEC.md`)

> Trạng thái: **`APPROVED` (mức sườn/demo) — PO duyệt toàn bộ ngày 2026-12-22 (`T-005`, `D-018`).**
> Chưa bắt đầu code tính năng cho tới khi các mục `[CẦN CHỐT]` được xác nhận (hoặc chốt theo mặc định tạm) và trạng thái chuyển sang `APPROVED`.

---

## 1. Phạm vi & thông tin thương hiệu

### Thông tin chính thức (tham khảo từ Fanpage `facebook.com/AmazingCast/`)
- **Định vị:** Agency quảng cáo / `CASTING AGENCY` — cung ứng diễn viên, người mẫu, body double cho **TVC, Viral, KV, Social Ads, MV, Short film, Phim điện ảnh**.
- **Tên pháp lý:** `CÔNG TY TNHH DỊCH VỤ GIẢI TRÍ AMAZING CAST` *(cũng thấy ghi `Cty TMDV AmazingCast` ở thông báo bản quyền — cần xác nhận lại tên chuẩn trên footer/chính sách)*.
- **Địa chỉ:** `184/36 Đặng Văn Ngữ, Phường 13, Quận Phú Nhuận, TP. Hồ Chí Minh` *(từ 18/04/2025)*.
- **Liên hệ công khai:** SĐT `081 780 7707` · Email `hoangvanhien1990@gmail.com` · Website `amazingcast.vn` · Fanpage chính thức `https://www.facebook.com/AmazingCast/`.
- **Nhãn hàng / dự án tiêu biểu:** Chinsu, Nam Ngư, Omachi, Pepsi, Nescafé, 7UP, Wake Up 247, Lay's, Siukay, Bánh Cuộn Solite, Hapacol, MILO Việt Nam, Samsung Galaxy S9... *(credit "Casting By AmazingCast")*.
- **Lưu ý uy tín:** Fanpage có cảnh báo chống giả mạo → website nên có khối xác nhận kênh chính thức ở footer/liên hệ.

### Định hướng hình ảnh & phong cách (`D-010`)
- **Màu chủ đạo:** **Xanh navy** làm trục nhận diện thương hiệu.
- **Phong cách:** **Hoàn toàn mới lạ, hiện đại và khác biệt** (không lặp lại kiểu tờ rơi cũ hay giao diện agency truyền thống). Có thể hướng tới bố cục editorial / điện ảnh sắc nét, typography cá tính, chuyển động tinh tế, làm nổi bật ảnh diễn viên và video TVC. Màu nhấn phụ & hệ màu chi tiết chốt ở bản thiết kế GĐ1/GĐ2.

### Trong phạm vi (MVP)
- **Trang công khai & tài khoản người dùng (Khách hàng B2B + Diễn viên):**
  - **Trang chủ + Showcase** dự án/chiến dịch tiêu biểu (kèm dải nhãn hàng đối tác, gắn thể loại `TVC` / `Viral` / `KV` / `Social` / `MV` / `Short film` / `Phim điện ảnh`).
  - **Danh sách diễn viên / KOL** với bộ lọc thực tế (đã xác nhận `D-015`) & tìm kiếm tiếng Việt không dấu.
  - **Modal / trang chi tiết hồ sơ** (ảnh, thông số, kỹ năng đặc biệt, video showreel nhúng link).
  - **Shortlist** (lưu tạm cho khách vãng lai; đồng bộ theo tài khoản khi khách hàng `client` đăng nhập).
  - **Casting Calls / Tin tuyển vai** (`D-009` — hiển thị job `MAIN` / `SUPPORT` / `BODY DOUBLE`, ngày Fitting/Shooting, độ tuổi, yêu cầu đặc biệt, ảnh tham khảo; **bấm đăng ký gửi form ngay trên web, yêu cầu đăng nhập** `D-014`).
  - **Form yêu cầu casting / tư vấn Ads** (có chống spam & gửi thông báo về Admin + Zalo) + khối xác nhận kênh chính thức chống giả mạo.
  - **Đăng nhập / Đăng ký tài khoản** (Supabase Auth) & khu vực cá nhân (`/account`) để xem đơn ứng tuyển / yêu cầu đã gửi.
- **Trang quản trị (phân quyền `admin` / `staff`, `D-016`):**
  - Duyệt / ẩn / chỉnh sửa hồ sơ diễn viên & KOL.
  - Quản lý Showcase.
  - Quản lý **Casting Calls / Tin tuyển vai** & danh sách **đơn ứng tuyển** từ diễn viên.
  - Xem & cập nhật trạng thái yêu cầu casting / tư vấn Ads.
  - Quản lý tài khoản & phân quyền người dùng *(chỉ `admin`)*.
  - Ghi lịch sử thao tác quản trị (audit log — *chỉ `admin` xem*).

### Ngoài phạm vi (tạm thời chưa làm)
- **Không thu thập và không lưu CCCD** của diễn viên (đã chốt ở `D-005`).
- Tính năng AI / `pgvector` (chỉ để sẵn thư mục `backend/app/ai/`).
- Thanh toán trực tuyến trên website.

---

## 2. Phân quyền RBAC (mức sườn — `D-016`)

| Vai trò | Mã role | Quyền chính | Không được phép |
|---|---|---|---|
| **Quản trị viên** | `admin` | Toàn quyền hệ thống: quản lý user/gán role, xóa dữ liệu quan trọng, xem `audit_logs`, cấu hình & duyệt toàn bộ nội dung | — |
| **Nhân viên** | `staff` | Quản lý/duyệt hồ sơ diễn viên, Showcase, Casting Calls; xem & xử lý đơn ứng tuyển và yêu cầu casting/Ads | Không đổi role người dùng, không xóa dữ liệu hệ thống/audit log |
| **Khách hàng (B2B)** | `client` | Xem nội dung công khai, lưu Shortlist đồng bộ trên server, gửi & theo dõi yêu cầu casting/book của **chính mình** | Không xem yêu cầu của khách khác; không vào trang quản trị |
| **Diễn viên / Ứng viên** | `talent` | Xem nội dung công khai, **nộp form ứng tuyển Casting Calls**, quản lý thông tin cá nhân & xem trạng thái đơn của **chính mình** | Không xem đơn người khác; không vào trang quản trị; không tự duyệt hồ sơ công khai |

> **Nguyên tắc cơ bản:**
> - Tự đăng ký chỉ được gán quyền thấp nhất (`talent` hoặc `client`); chỉ `admin` mới đổi role sang `staff`/`admin`.
> - Role luôn đọc ở server (`users.role` hoặc `app_metadata`), không tin `user_metadata`; dữ liệu cá nhân kiểm tra đúng chủ sở hữu.

### Ma trận RBAC chi tiết theo tài nguyên / endpoint
> *Đề xuất của Claude (`T-004`), chờ PO duyệt ở `T-005`.*
> Nguồn: `backend/app/schemas/` (T-004) + stub T-103. Prefix chung: `/api/v1`.
> Ký hiệu: ✓ được phép · ✗ cấm (403; khách vãng lai 401) · **của mình** = chỉ bản ghi có `user_id` = user trong JWT (khác chủ → 404 để chống IDOR).
> Role luôn đọc từ `users.role` / `app_metadata`, không đọc `user_metadata`.

| Nhóm chức năng | Khách vãng lai | talent | client | staff | admin |
|---|---|---|---|---|---|
| Xem diễn viên công khai (list/chi tiết, chỉ `published`) | ✓ | ✓ | ✓ | ✓ | ✓ |
| Xem Showcase / Casting Calls công khai | ✓ | ✓ | ✓ | ✓ | ✓ |
| Đăng ký tài khoản (chỉ ra `talent`/`client`) | ✓ | ✗ | ✗ | ✗ | ✗ |
| Xem/sửa hồ sơ tài khoản (`/me`) | ✗ | của mình | của mình | của mình | của mình |
| Gửi form `/contact` (inquiry) | ✓ *(honeypot + rate limit)* | ✓ | ✓ | ✓ | ✓ |
| Xem lịch sử inquiry | ✗ | của mình | của mình | ✓ tất cả | ✓ tất cả |
| Shortlist đồng bộ server | ✗ *(lưu trình duyệt)* | ✗ | của mình | ✗ | ✗ |
| Nộp đơn ứng tuyển Casting Call | ✗ (401) | ✓ | ✗ | ✗ | ✗ |
| Xem đơn ứng tuyển | ✗ | của mình | ✗ | ✓ tất cả | ✓ tất cả |
| Upload ảnh (`presign`/`confirm`) | ✗ | ✓ *(ảnh đơn/hồ sơ của mình)* | ✗ | ✓ | ✓ |
| Admin: CRUD/duyệt/ẩn hồ sơ diễn viên (thấy PII) | ✗ | ✗ | ✗ | ✓ | ✓ |
| Admin: CRUD Showcase, Casting Calls | ✗ | ✗ | ✗ | ✓ | ✓ |
| Admin: đổi trạng thái đơn ứng tuyển / inquiry | ✗ | ✗ | ✗ | ✓ | ✓ |
| Admin: xóa cứng dữ liệu quan trọng | ✗ | ✗ | ✗ | ✗ | ✓ |
| Admin: quản lý user & đổi role | ✗ | ✗ | ✗ | ✗ | ✓ |
| Admin: xem `audit_logs` | ✗ | ✗ | ✗ | ✗ | ✓ |

Ghi chú: mọi thao tác ghi trong `/admin/...` đều ghi `audit_logs`. Admin không tự hạ/đổi role của chính mình (tránh khóa hệ thống).

---

## 3. Luồng màn hình chính

| Khu vực | Route | Role được vào | Mô tả & SSR/SEO | Trạng thái (`Loading` / `Empty` / `Error`) |
|---|---|---|---|---|
| Public | `/` | Công khai | Trang chủ, Showcase nổi bật, dải logo nhãn hàng, Casting Calls mới, CTA *(SSR/ISR)* | **Loading:** Skeleton Showcase & Casting Calls · **Empty:** Hiện dòng "Đang cập nhật" + CTA liên hệ · **Error:** Báo lỗi tải + nút Thử lại |
| Public | `/talents` | Công khai | Danh sách diễn viên/KOL, bộ lọc & tìm kiếm không dấu, phân trang *(SSR/ISR + query params)* | **Loading:** Lưới skeleton card · **Empty:** "Không có diễn viên phù hợp" + nút Xóa bộ lọc · **Error:** Banner lỗi tải danh sách + nút Thử lại |
| Public | `/talents/[slug]` *(hoặc modal)* | Công khai | Hồ sơ chi tiết (không chứa thông tin liên hệ cá nhân), nút thêm Shortlist *(SSR/ISR + OpenGraph)* | **Loading:** Skeleton ảnh, thông số & video · **Empty:** 404 "Hồ sơ không tồn tại hoặc đã ẩn" + link về `/talents` · **Error:** Báo không tải được hồ sơ + nút Thử lại |
| Public | `/showcase` | Công khai | Danh sách chiến dịch/dự án đã thực hiện, lọc theo thể loại TVC/MV/KV... *(SSR/ISR)* | **Loading:** Lưới skeleton thẻ dự án · **Empty:** "Chưa có dự án thuộc thể loại này" + nút Xem tất cả · **Error:** Báo lỗi tải Showcase + nút Thử lại |
| Public | `/casting-calls` | Công khai | Danh sách Tin tuyển vai đang mở/đã đóng, lọc trạng thái & loại vai *(SSR/ISR)* | **Loading:** Skeleton danh sách tin · **Empty:** "Chưa có tin tuyển vai phù hợp" + nút Xóa lọc · **Error:** Báo lỗi tải danh sách + nút Thử lại |
| Public / Auth | `/casting-calls/[slug]` | Xem: Công khai · Gửi đơn: đã đăng nhập (`D-014`) | Chi tiết tin tuyển vai (`MAIN`/`SUPPORT`/`BODY DOUBLE`, ngày Fitting/Shooting, ảnh tham khảo) + form ứng tuyển *(SSR/ISR + OpenGraph)* | **Loading:** Skeleton chi tiết; nút gửi hiện spinner · **Empty:** 404 nếu không có tin; nếu tin đã đóng thì khóa form · **Error:** Lỗi tải tin + Thử lại; lỗi gửi đơn hiện dưới form |
| Public / Client | `/shortlist` | Công khai (lưu tạm trình duyệt) · `client` đồng bộ server | Danh sách diễn viên đã chọn + gửi yêu cầu book kèm *(Client)* | **Loading:** Skeleton danh sách khi đồng bộ · **Empty:** "Shortlist đang trống" + CTA sang `/talents` · **Error:** Báo lỗi đồng bộ + nút Thử lại (giữ dữ liệu cục bộ) |
| Public | `/contact` *(hoặc drawer/modal)* | Công khai *(mặc định tạm không bắt đăng nhập)* | Form casting / tư vấn Ads (honeypot + rate limit) + địa chỉ & kênh chính thức chống giả mạo *(Client + SSR shell)* | **Loading:** Khóa nút gửi, hiện "Đang gửi..." · **Empty:** Form tĩnh (ẩn mục shortlist nếu chưa chọn ai) · **Error:** Hiện lỗi validate/gửi form, giữ nội dung đã nhập |
| Auth | `/login` | Khách chưa đăng nhập *(đã đăng nhập chuyển về `/account`)* | Đăng nhập tài khoản người dùng (`client`/`talent`) qua Supabase Auth *(`noindex`)* | **Loading:** Nút đăng nhập hiện đang xử lý · **Empty:** Không áp dụng (form tĩnh) · **Error:** Báo sai thông tin hoặc lỗi mạng |
| Auth | `/register` | Khách chưa đăng nhập *(đã đăng nhập chuyển về `/account`)* | Đăng ký tài khoản mới, chỉ cho chọn `talent` hoặc `client` *(`noindex`)* | **Loading:** Khóa nút đăng ký, hiện đang tạo · **Empty:** Không áp dụng (form tĩnh) · **Error:** Báo lỗi validate (email trùng, mật khẩu yếu...) |
| User | `/account` | Đã đăng nhập (`talent`, `client`, `staff`, `admin`) | Hồ sơ cá nhân, lịch sử đơn ứng tuyển (`talent`) / yêu cầu book (`client`) của chính mình *(`noindex`)* | **Loading:** Skeleton hồ sơ & bảng lịch sử · **Empty:** "Chưa có đơn ứng tuyển / yêu cầu nào" + CTA khám phá · **Error:** Báo lỗi tải + Thử lại (401 chuyển `/login`) |
| Admin | `/admin/login` | Khách chưa đăng nhập *(đã là `admin`/`staff` chuyển vào `/admin`)* | Đăng nhập cổng quản trị nội bộ *(`noindex`)* | **Loading:** Nút đăng nhập hiện đang xác thực · **Empty:** Không áp dụng (form tĩnh) · **Error:** Báo sai thông tin hoặc không đủ quyền |
| Admin | `/admin` | `admin`, `staff` | Tổng quan nhanh: yêu cầu mới, đơn ứng tuyển mới, hồ sơ chờ duyệt, tin đang mở *(`noindex`)* | **Loading:** Skeleton thẻ số liệu & danh sách mới · **Empty:** Hiển thị số `0`, "Chưa có hoạt động mới" · **Error:** Banner lỗi tải tổng quan + nút Thử lại |
| Admin | `/admin/talents` | `admin`, `staff` | Danh sách, tạo/sửa, duyệt/ẩn hồ sơ diễn viên *(`noindex`)* | **Loading:** Skeleton bảng hồ sơ · **Empty:** "Chưa có hồ sơ nào" + nút Tạo mới · **Error:** Báo lỗi tải/cập nhật + nút Thử lại |
| Admin | `/admin/showcase` | `admin`, `staff` | Quản lý dự án Showcase (tạo/sửa/xóa, gắn link video) *(`noindex`)* | **Loading:** Skeleton bảng Showcase · **Empty:** "Chưa có dự án Showcase" + nút Thêm dự án · **Error:** Báo lỗi tải/lưu + nút Thử lại |
| Admin | `/admin/casting-calls` | `admin`, `staff` | Tạo/sửa/đóng/mở tin tuyển vai + xem & lọc đơn ứng tuyển *(`noindex`)* | **Loading:** Skeleton bảng tin & đơn ứng tuyển · **Empty:** "Chưa có tin tuyển vai" / "Chưa có đơn ứng tuyển" · **Error:** Báo lỗi tải/đổi trạng thái + nút Thử lại |
| Admin | `/admin/inquiries` | `admin`, `staff` | Quản lý yêu cầu casting / tư vấn Ads, trạng thái xử lý & trạng thái báo Zalo *(`noindex`)* | **Loading:** Skeleton bảng yêu cầu · **Empty:** "Chưa có yêu cầu nào" · **Error:** Báo lỗi tải/cập nhật trạng thái + nút Thử lại |
| Admin | `/admin/users` | Chỉ `admin` | Quản lý tài khoản & đổi vai trò người dùng *(`noindex`)* | **Loading:** Skeleton bảng tài khoản · **Empty:** "Không tìm thấy tài khoản phù hợp" · **Error:** Báo lỗi tải/đổi role (giữ nguyên role cũ) |
| Admin | `/admin/audit-logs` | Chỉ `admin` | Xem lịch sử thao tác quản trị *(`noindex`)* | **Loading:** Skeleton bảng nhật ký · **Empty:** "Chưa có bản ghi nhật ký nào" · **Error:** Báo lỗi tải nhật ký + nút Thử lại |

---

## 4. Hợp đồng dữ liệu, media & bảo mật (mức sườn)

### Phân tách dữ liệu công khai vs nội bộ
- **Public API** (`/api/v1/...`): chỉ trả hồ sơ `published`/`approved`; **không** trả SĐT, email cá nhân, địa chỉ nhà, ghi chú nội bộ; **không tồn tại** trường CCCD (`D-005`).
- **Admin API** (`/api/v1/admin/...`): bắt buộc JWT hợp lệ + đúng vai trò (`admin` hoặc `staff`; riêng quản lý user & `audit_logs` chỉ cho `admin`); ghi `audit_logs` cho thao tác quản trị.

### Quy định media: ảnh upload 2 bước, video nhúng link (`D-012`)
- **Video showreel & Showcase:** Nhúng link từ nền tảng được phép (YouTube, Vimeo, TikTok, Facebook Reels/Video). Backend kiểm tra domain/format URL, không render HTML/iframe tùy ý.
- **Ảnh (2 bước):**
  1. Client gọi `presign` (yêu cầu đăng nhập) → nhận presigned URL.
  2. Trình duyệt upload thẳng lên Supabase Storage.
  3. Client gọi `confirm` → FastAPI kiểm tra định dạng & dung lượng thật trước khi gắn vào hồ sơ/đơn ứng tuyển.
- **Giới hạn upload ảnh:**
  - Định dạng cho phép: `jpeg`, `png`, `webp` *(đã khớp schema của Claude)*.
  - Dung lượng tối đa: **`5 MB/ảnh`** *(đã khớp schema của Claude)*.
  - Số ảnh tối đa mỗi hồ sơ diễn viên: **`10 ảnh/hồ sơ`** *(1 ảnh đại diện + tối đa 9 ảnh portfolio)* — đã chốt (`D-018`).
  - Số ảnh tối đa mỗi đơn ứng tuyển Casting Calls: **`5 ảnh/đơn ứng tuyển`** — đã chốt (`D-018`).

### Thông báo khi có yêu cầu casting mới (`D-013`)
- Luôn lưu vào DB và hiển thị trên `/admin/inquiries` trước tiên, sau đó gửi thông báo bất đồng bộ sang **Zalo** (webhook có chữ ký).
- Nếu webhook Zalo chưa cấu hình hoặc lỗi, không làm hỏng request của khách; lưu trạng thái gửi (`pending`/`sent`/`failed`) để Admin theo dõi.

### Tìm kiếm tiếng Việt & chống spam cơ bản
- Tìm kiếm dùng Postgres `unaccent` + `pg_trgm` (gõ không dấu ra có dấu).
- Form `/contact`: validate backend bằng Pydantic + honeypot + rate limit cơ bản.

### Hợp đồng endpoint chi tiết (field request/response, mã lỗi HTTP)
> *Đề xuất của Claude (`T-004`), chờ PO duyệt ở `T-005`.*
> Nguồn: `backend/app/schemas/` (T-004) + stub T-103. Prefix chung: `/api/v1`.
> Auth: `—` công khai · `user` = JWT hợp lệ bất kỳ role · `talent`/`client`/`staff+` (= staff hoặc admin) / `admin`.
> Mã lỗi chung: `401` thiếu/sai JWT · `403` sai role · `404` không có hoặc không phải của mình · `422` validate Pydantic · `429` vượt rate limit.

| GĐ1 stub | Method | Path | Auth | Request | Response | Lỗi chính |
|---|---|---|---|---|---|---|
| ✅ | GET | `/health` | — | — | `{status:"ok"}` (`Health` trong `app/api/health.py`) | — |
| ✅ | GET | `/talents` | — | query `TalentFilter` | `Page[TalentCard]` | 422 |
| ✅ | GET | `/talents/{slug}` | — | — | `TalentDetail` | 404 |
| | GET | `/showcase` | — | query `category`, `page`, `page_size` | `Page[Showcase]` | 422 |
| | GET | `/showcase/{slug}` | — | — | `Showcase` | 404 |
| | GET | `/casting-calls` | — | query `status`, `role_type`, `page`, `page_size` | `Page[CastingCall]` | 422 |
| | GET | `/casting-calls/{slug}` | — | — | `CastingCall` | 404 |
| | POST | `/auth/register` | — | `RegisterRequest` (bỏ qua `role`) | `Me` | 409 email trùng, 422, 429 |
| | GET | `/me` | user | — | `Me` | 401 |
| | POST | `/inquiries` | — (gắn user nếu có JWT) | `InquiryCreate` (`website` honeypot) | `Inquiry` *(201)* | 422, 429 |
| | GET | `/me/inquiries` | user | query `page` | `Page[Inquiry]` | 401 |
| | GET / PUT | `/me/shortlist` | client | `{talent_slugs: [...]}` *(cần thêm schema `Shortlist`)* | `list[TalentCard]` | 401, 403, 422 |
| | POST | `/casting-calls/{slug}/applications` | talent | `ApplicationCreate` | `Application` *(201)* | 401, 403, 404, 409 tin đã đóng/đã nộp, 422, 429 |
| | GET | `/me/applications` | talent | query `page` | `Page[Application]` | 401, 403 |
| | POST | `/uploads/presign` | talent, staff+ | `PresignRequest` | `PresignResponse` | 401, 403, 422, 429 |
| | POST | `/uploads/confirm` | talent, staff+ (chủ `upload_id`) | `ConfirmRequest` | `Image` | 401, 404, 422 MIME/size sai thực tế |
| | GET | `/admin/talents` | staff+ | query `TalentFilter` + `status` | `Page[TalentAdmin]` | 401, 403 |
| | POST | `/admin/talents` | staff+ | `TalentWrite` | `TalentAdmin` *(201)* | 401, 403, 422 |
| | GET / PATCH | `/admin/talents/{id}` | staff+ | `TalentWrite` | `TalentAdmin` | 401, 403, 404, 422 |
| | DELETE | `/admin/talents/{id}` | admin | — | 204 | 401, 403, 404 |
| | POST / PATCH / DELETE | `/admin/showcase[/{slug}]` | staff+ (DELETE: staff+ vì là nội dung, không phải dữ liệu hệ thống) | `Showcase` *(nên tách `ShowcaseWrite`)* | `Showcase` | 401, 403, 404, 422 |
| | POST / PATCH | `/admin/casting-calls[/{slug}]` | staff+ | `CastingCall` *(nên tách `CastingCallWrite`)* | `CastingCall` | 401, 403, 404, 422 |
| | GET | `/admin/applications` | staff+ | query `casting_call_slug`, `status`, `page` | `Page[Application]` | 401, 403 |
| | PATCH | `/admin/applications/{id}` | staff+ | `{status: ApplicationStatus}` *(cần schema nhỏ)* | `Application` | 401, 403, 404, 422 |
| | GET | `/admin/inquiries` | staff+ | query `status`, `page` | `Page[Inquiry]` | 401, 403 |
| | PATCH | `/admin/inquiries/{id}` | staff+ | `{status: InquiryStatus}` *(cần schema nhỏ)* | `Inquiry` | 401, 403, 404, 422 |
| | GET | `/admin/users` | admin | query `q`, `role`, `page` | `Page[Me]` | 401, 403 |
| | PATCH | `/admin/users/{id}` | admin | `UserAdminUpdate` | `Me` | 401, 403, 404, 422 |
| | GET | `/admin/audit-logs` | admin | query `action`, `page` | `Page[AuditLog]` | 401, 403 |

Giới hạn đã có trong schema: ảnh `jpeg/png/webp` ≤ 5 MB (`PresignRequest`); video chỉ https + domain YouTube/Vimeo/TikTok/Facebook (`VideoUrl`, `D-012`); `ApplicationCreate.photo_upload_ids` tối đa 5 (`D-018`).

---

## 5. Quy ước `data-testid` (hợp đồng giữa Antigravity & QA/E2E)

**Cú pháp:** `<khu-vực>-<đối-tượng>-<hành-động/vai-trò>` (viết thường, nối bằng dấu `-`).

| Khu vực / Luồng | `data-testid` tối thiểu | Ghi chú |
|---|---|---|
| Header & Footer | `header-shortlist-link`, `header-shortlist-counter`, `footer-official-channels`, `footer-official-phone`, `footer-official-fanpage-link`, `footer-anti-scam-notice` | Bộ đếm shortlist trên header + khối kênh chính thức chống giả mạo (`D-011`) |
| Trang chủ (`/`) | `home-hero-cta`, `home-showcase-section`, `home-brands-strip`, `home-casting-section` | |
| Showcase (`/showcase`) | `showcase-category-filter`, `showcase-card`, `showcase-list-empty`, `showcase-video-embed` | Lọc theo TVC/Viral/KV/MV... |
| Danh sách diễn viên (`/talents`) | `talent-search-input`, `talent-filter-toggle`, `talent-filter-gender`, `talent-filter-role-type`, `talent-filter-reset-btn`, `talent-card`, `talent-list-empty`, `talent-pagination-next` | Bộ lọc chi tiết đã xác nhận (`D-015`) |
| Chi tiết hồ sơ (`/talents/[slug]`) | `talent-detail-modal`, `talent-detail-shortlist-btn`, `talent-detail-close-btn` | Hoặc trang chi tiết |
| Casting Calls & Ứng tuyển (`/casting-calls`, `/casting-calls/[slug]`) | `casting-search-input`, `casting-status-filter`, `casting-role-type-filter`, `casting-filter-reset-btn`, `casting-list-card`, `casting-list-empty`, `casting-detail-apply-btn`, `casting-apply-login-prompt`, `casting-apply-form`, `casting-apply-upload-input`, `casting-apply-submit-btn`, `casting-apply-success-msg`, `casting-apply-error-msg` | Bắt buộc đăng nhập khi gửi form (`D-014`) |
| Shortlist (`/shortlist`) | `shortlist-counter`, `shortlist-item`, `shortlist-remove-btn`, `shortlist-empty`, `shortlist-submit-btn` | Bộ đếm trên header dùng `header-shortlist-counter` |
| Form casting / Ads (`/contact`) | `inquiry-form`, `inquiry-name-input`, `inquiry-contact-input`, `inquiry-message-input`, `inquiry-submit-btn`, `inquiry-success-msg`, `inquiry-error-msg` | |
| Đăng nhập (`/login`) | `auth-email-input`, `auth-password-input`, `auth-login-submit`, `auth-error-msg` | Dùng chung cho `client`/`talent` |
| Đăng ký (`/register`) | `register-fullname-input`, `register-email-input`, `register-password-input`, `register-role-select`, `register-submit-btn`, `register-error-msg` | Chỉ cho chọn `talent` hoặc `client` |
| Tài khoản cá nhân (`/account`) | `account-profile-form`, `account-applications-list`, `account-inquiries-list` | Chỉ hiển thị dữ liệu của chính user |
| Admin đăng nhập (`/admin/login`) | `admin-login-email`, `admin-login-password`, `admin-login-submit`, `admin-login-error` | Dành cho `admin` / `staff` |
| Admin quản lý (`/admin/talents`, `/admin/casting-calls`, `/admin/inquiries`) | `admin-talent-table`, `admin-talent-approve-btn`, `admin-casting-table`, `admin-application-table`, `admin-inquiry-table`, `admin-inquiry-status-select` | |
| Admin Showcase (`/admin/showcase`) | `admin-showcase-table`, `admin-showcase-create-btn`, `admin-showcase-form`, `admin-showcase-save-btn`, `admin-showcase-delete-btn`, `admin-showcase-empty` | `admin`, `staff` |
| Admin Users (`/admin/users`) | `admin-users-table`, `admin-users-search-input`, `admin-user-role-select`, `admin-user-save-btn`, `admin-users-empty` | Chỉ `admin` |
| Admin Audit Logs (`/admin/audit-logs`) | `admin-audit-table`, `admin-audit-action-filter`, `admin-audit-empty`, `admin-audit-pagination-next` | Chỉ `admin` |

---

## 6. Tiêu chí nghiệm thu

### Tiêu chí chung (áp dụng mọi task)
- [ ] Luồng chính chạy đúng trên staging.
- [ ] Có xử lý trạng thái loading, rỗng (empty) và lỗi (error).
- [ ] Hoạt động tốt trên cả màn hình điện thoại và máy tính.
- [ ] Dữ liệu đầu vào/ra khớp schema Pydantic & kiểu TS sinh tự động.
- [ ] Đủ `data-testid` theo mục 5 (nếu có UI).
- [ ] Không có lỗi console trình duyệt, lint & test tự động đều pass.

### GĐ1 — Luồng dọc nhỏ (`T-103`, `T-104`)
- **`T-103` (Backend stub + sinh TS):**
  - [ ] Các endpoint luồng dọc (`health`, danh sách diễn viên + lọc cơ bản, chi tiết diễn viên theo `slug`) trả stub đúng Pydantic schema, không lộ SĐT/email cá nhân và không có trường CCCD.
  - [ ] Đã sinh lại `openapi.json` và kiểu TS trong `frontend/lib/api/` khớp nhau; `pytest`, `ruff` và check đồng bộ TS pass.
- **`T-104` (Frontend khung xanh navy + luồng dọc nhỏ):**
  - [ ] Dựng Next.js App Router + TS theo phong cách xanh navy mới lạ (`D-010`), gọi API từ `T-103` bằng kiểu TS sinh tự động (không dùng `mockData.json`).
  - [ ] Chạy thông luồng `/talents` (tìm/lọc cơ bản) → `/talents/[slug]` (xem chi tiết); đủ loading/empty/error, responsive mobile & desktop, đủ `data-testid`, không lỗi console.

### GĐ2 — Phần khách xem (`T-201` → `T-205`)
- **`T-201` (DB + Alembic + RLS):**
  - [ ] Migration chạy sạch trên DB mới; bật `unaccent` và `pg_trgm`; khóa RLS deny-all trên Supabase (không đọc trực tiếp được qua Data API).
- **`T-202` (API thật + Tìm kiếm tiếng Việt + Showcase & Casting Calls):**
  - [ ] Thay stub bằng DB thật; lọc đúng giới tính/tuổi/chiều cao/cân nặng/loại vai/tag và tìm không dấu ra đúng kết quả có dấu; API Showcase & Casting Calls có phân trang; sinh lại kiểu TS và `pytest` pass.
- **`T-203` (Upload ảnh 2 bước + nhúng video):**
  - [ ] `presign` + `confirm` kiểm tra đúng định dạng thật (`jpeg/png/webp`) và dung lượng thật (`≤ 5 MB/ảnh`), từ chối file sai chuẩn; video chỉ nhận link thuộc domain cho phép (`D-012`); `pytest` pass.
- **`T-204` (Endpoint `/inquiries` + webhook Zalo):**
  - [ ] Validate Pydantic, có honeypot + rate limit cơ bản; luôn lưu DB trước rồi gọi webhook Zalo bất đồng bộ có chữ ký; lỗi Zalo không làm fail form và lưu đúng trạng thái gửi (`pending`/`sent`/`failed`).
- **`T-205` (UI khách xem hoàn chỉnh):**
  - [ ] Hoàn thiện `/`, `/showcase`, `/talents`, `/talents/[slug]`, `/casting-calls`, `/casting-calls/[slug]`, `/shortlist`, `/contact` cùng `header-shortlist-counter` và khối kênh chính thức chống giả mạo ở footer.
  - [ ] Đủ trạng thái loading/empty/error, responsive, SEO/SSR/ISR cơ bản, đủ `data-testid` mục 5 và không lỗi console.

---

## 7. Các điểm GĐ0 đã chốt (`D-018`)

> Đã chốt: không CCCD (`D-005`), Casting Calls trong MVP (`D-009`), xanh navy + phong cách mới lạ (`D-010`), video nhúng link (`D-012`), báo tin Admin + Zalo (`D-013`), ứng tuyển Casting Calls trên web & bắt buộc đăng nhập (`D-014`), bộ lọc diễn viên (`D-015`), RBAC nhiều vai trò (`D-016`), phân vai mới (`D-017`).

1. **Đã chốt — Form `/contact` (yêu cầu casting / tư vấn Ads):** Cho phép gửi **không cần đăng nhập** (kèm honeypot + rate limit cơ bản; nếu đã đăng nhập sẽ gắn vào lịch sử tài khoản) — PO duyệt.
2. **Đã chốt — Số lượng vai trò RBAC:** Chỉ dùng **4 role `admin`/`staff`/`client`/`talent`** (chưa thêm vai trò khác trong giai đoạn hiện tại) — PO duyệt.
3. **Đã chốt — Giới hạn số ảnh upload:** Đề xuất tối đa **10 ảnh/hồ sơ diễn viên** và tối đa **5 ảnh/đơn ứng tuyển** *(định dạng `jpeg/png/webp`, tối đa `5 MB/ảnh` đã khớp schema)* — PO duyệt.
4. **Đã chốt — Tên pháp lý trên footer:** `CÔNG TY TNHH DỊCH VỤ GIẢI TRÍ AMAZING CAST`. Gói hosting cụ thể (Render hay Railway, tránh cold start khi UAT) PO chọn khi làm `T-102`.
