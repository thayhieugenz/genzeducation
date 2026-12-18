# GenZ Education – Main Portal v0.3.0

## Mục tiêu phiên bản
Điều chỉnh lại thanh điều hướng theo đúng cấu trúc không gian đã thống nhất:
- Trang chủ
- Blog GenZ
- Học viện GenZ
- Đấu trường GenZ
- Thư phòng GenZ
- Thầy Hiếu GenZ

Mỗi không gian có thanh điều hướng phụ riêng. Các mục Tìm kiếm, Thông báo, Tài khoản và Cài đặt được bố trí ở khu vực tiện ích.

## Cấu trúc
- `index.html`: cấu trúc trang và các không gian.
- `css/variables.css`: bảng màu, kiểu chữ, token giao diện.
- `css/global.css`: quy tắc nền tảng và khả năng truy cập.
- `css/components.css`: nút, thẻ, bảng nội dung, biểu mẫu.
- `css/layout.css`: bố cục cổng trung tâm và các trang.
- `css/responsive.css`: tương thích màn hình.
- `js/core/app.js`: điều hướng, menu, tiện ích và tương tác giao diện.
- `assets/images/`: tài nguyên hình ảnh.

## Cách chạy
Mở `index.html` bằng trình duyệt. Không cần cài thư viện bên ngoài.

## Lưu ý về trạng thái
Đây là bản giao diện frontend. Đăng nhập, GenZ ID, phân quyền, dữ liệu Blog, lớp học, đề thi, học liệu, thông báo thật và đồng bộ Supabase/Google Drive chưa được kết nối trong phiên bản này. Các mục được trình bày như lối vào chức năng, không giả lập giao dịch dữ liệu thành công.

## Quy chuẩn mã nguồn
Mỗi file có CODE INDEX và chú thích khu vực đánh số. Khi bổ sung/chỉnh sửa, giữ mã số ổn định và cập nhật mục lục chú thích tương ứng.


## Cập nhật v0.3.1 – nhận diện thương hiệu và PWA
- Favicon, shortcut icon, Apple Touch Icon và biểu tượng PWA cùng tham chiếu `logo.png`.
- Đặt tệp `logo.png` tại cùng cấp với `index.html` (thư mục gốc dự án).
- Đã bổ sung `manifest.webmanifest` và `sw.js` để hỗ trợ cài đặt PWA và bộ khung ngoại tuyến.
- Dòng chân trang: “Dự án dạy học số được thiết kế bởi #thayHieuGenZ”.
- PWA cần được phục vụ qua HTTPS (hoặc localhost). Tệp `logo.png` phải được bổ sung trước khi triển khai để biểu tượng hiển thị và cache thành công.


## v0.3.2 – Nhận diện thương hiệu, font và icon
- Logo header, footer và khu vực hero cùng lấy từ `logo.png` đặt cạnh `index.html`.
- Khi thay logo, tăng chuỗi phiên bản `?v=...` trong `index.html` và `manifest.webmanifest` để trình duyệt tải ảnh mới.
- Bộ icon SVG nét đơn giản được nhúng trực tiếp, không phụ thuộc thư viện icon hoặc font icon bên ngoài.
- Font hệ thống có fallback hỗ trợ tiếng Việt; bảng màu xanh dương – cam và gradient thương hiệu.
- Service worker đổi cache version; thiếu `logo.png` không còn làm thất bại quá trình cài service worker.
**Lưu ý:** gói hiện tại vẫn chưa có tệp logo thật vì chưa nhận được file `logo.png`. Hãy đặt logo chính thức cạnh `index.html`.
