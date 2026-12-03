# Báo cáo kiểm thử V8.3

## Đã kiểm tra

- `node --check` cho toàn bộ JS: đạt.
- Đường dẫn script, stylesheet, ảnh cục bộ trong HTML; ID HTML trùng; 18 nhóm ảnh sản phẩm và 25 đường dẫn: đạt. Có 4 ảnh sản phẩm lưu cục bộ; 21 đường dẫn còn lại là URL ngoài chưa kiểm chứng khả năng truy cập.
- Chromium: nạp trực tiếp HTML, CSS và JS, dùng localStorage/sessionStorage giả lập trong bộ nhớ; không tải ảnh ngoài, không dùng IndexedDB thật. Không phát sinh pageerror trong luồng đã thử.
- Trang chủ mới: 8 thẻ sản phẩm ở trang 1, 18 sản phẩm trong dữ liệu.
- So sánh 2 sản phẩm Dark Mode: popup rộng 1080px, vùng bảng 1032px, display block. So sánh 3 sản phẩm Light Mode: 4 cột (1 thuộc tính + 3 sản phẩm).
- Mobile 390px: chiều rộng trang 390px, bảng cuộn ngang trong vùng 334px.
- DON10 trên giá Flash Sale Iron Man 1.790.000đ: giảm 100.000đ, tổng 1.690.000đ.
- Danh sách 34 tỉnh/thành; tạo đơn COD giả lập ở Hà Nội, lưu city và hiển thị địa chỉ đầy đủ trên màn hình thành công.
- Admin: nạp dữ liệu vừa tạo vào bộ nhớ giả lập, mở 12 mục quản trị; thấy đơn mới, hủy đơn và xác nhận tồn kho sản phẩm trở lại 5.
- Chọn chấm banner thứ 2: hiển thị đúng tiêu đề Gunpla sau chuyển động.

## Giới hạn

Chính sách môi trường trả `ERR_BLOCKED_BY_ADMINISTRATOR` khi truy cập URL cục bộ và URL kiểm thử. Chưa kiểm thử trực tiếp qua HTTP/GitHub Pages; chưa xác nhận ảnh URL ngoài, IndexedDB, phiên đăng nhập thực tế, upload file, in, sao lưu/khôi phục hay tất cả thao tác admin. Phiên Admin trong kiểm thử được khởi tạo giả lập, không phải kiểm thử đăng nhập qua điều hướng trang. Kiểm tra lại trên máy người dùng theo CHECKLIST.md. Website là đồ án front-end, không nhận đơn/thanh toán thật. Không công bố file sao lưu có thông tin cá nhân.

## V8.4
Kiểm tra cú pháp và kiểm tra dữ liệu Naruto, thứ tự mặc định, chuyển bản cục bộ trùng ID. Chưa kiểm thử giao diện hay tải ảnh ngoài cho bản này.

## V8.5 — Danh sách sản phẩm
- Node: tất cả file JS qua `node --check`.
- Chromium: nạp trực tiếp CSS và hàm renderProducts thật, dữ liệu mặc định, LocalStorage mô phỏng, chặn tài nguyên ngoài. Ở 1440/900/390/320px lần lượt có 4/3/2/2 cột; vùng ảnh đo được 270×270/250×250/160×160/128×128px; object-fit contain; không tràn ngang ở vùng danh sách. 8 thẻ và 8 nút giỏ hàng, Naruto đầu danh sách, không có pageerror trong kiểm thử này.
- Chưa kiểm thử lại đầy đủ hành vi thanh toán, Admin, banner hoặc URL ảnh ngoài; kết quả V8.3 là kiểm thử của phiên bản trước. Kiểm tra thật trên Live Server và GitHub Pages trước khi nộp.

## V8.6 — Kiểm thử thay đổi

- Chromium, HTML/CSS/JS nạp trực tiếp, localStorage mô phỏng, IndexedDB bỏ qua trong phép thử, ảnh ngoài thay bằng placeholder: Flash Sale là phần tử ngay sau hero; mở Naruto bằng thẻ sản phẩm, đổi ảnh thu nhỏ, chuyển tab, chọn 2 sản phẩm, thêm giỏ hàng, mở thanh toán, yêu thích, chuyển sản phẩm liên quan, Back, khôi phục route mô phỏng và quay về danh mục: đạt.
- Desktop 1440px hai cột, mobile 390px và 320px một cột, không tràn ngang: đạt. Không ghi nhận pageerror trong luồng trên.
- Điều hướng qua HTTP/HTTPS thật bị chặn ERR_BLOCKED_BY_ADMINISTRATOR trong môi trường thử. Chưa xác nhận tải ảnh thật, IndexedDB, reload qua HTTP, toàn bộ Admin hay deploy GitHub Pages.

## V8.7 — Đặt hàng ngay
- Node --check tất cả JS: đạt.
- Chromium nạp trực tiếp HTML/CSS/JS với localStorage mô phỏng: hủy mua ngay giữ giỏ; đặt 2 Naruto khi giỏ có Iron Man chỉ tạo đơn Naruto, DON10 giảm 100.000đ, tồn kho còn 1, giỏ Iron Man giữ nguyên; thanh toán giỏ sau đó thành công và xóa sản phẩm đã mua. Nút mua ngay bị vô hiệu hóa với Goku hết hàng, vẫn có đặt trước. Màn hình 390/320px không tràn ngang. Không có pageerror trong luồng thử.
- Chưa kiểm thử lại IndexedDB, ảnh ngoài, Admin đầy đủ hoặc trên GitHub Pages thật.

## V8.8 — Kamen Rider và đồng nhất Flash Sale ban đầu
- Node --check: tất cả JS đạt.
- Node VM, chạy products.js, images.js, submission.js, v8-core.js và hàm loadAdminData thực tế; giả lập LocalStorage và thời điểm 03/12/2026 13:30 UTC+7: cả kho mới và dữ liệu sao lưu người dùng đều có 20 sản phẩm, SHF-008 đứng đầu duy nhất, đủ 3 URL ảnh, giá 2.000.000đ; 3 Flash Sale cùng mức giá (Naruto 1.349.997đ, Iron Man 1.790.000đ, Gundam 369.000đ).
- Tồn kho Iron Man cục bộ 4 được giữ, dữ liệu đơn và khách cục bộ không thay đổi; tắt sale sau migration không bị bật lại khi chạy lần nữa; lịch tự cấu hình khác được giữ. Tại 01/01/2027 sale hết hạn đúng.
- Chưa thử trình duyệt thực, ảnh ngoài, IndexedDB hoặc GitHub Pages. Chỉ tích hợp sản phẩm mới, không chép dữ liệu đơn hàng/khách hàng từ bản sao lưu vào source.

## V8.9 — Đánh giá đơn hàng
- Node --check: tất cả JS đạt.
- Chromium nạp trực tiếp HTML/CSS/JS, LocalStorage mô phỏng, IndexedDB bỏ qua, dữ liệu kiểm thử giả lập: đơn hoàn thành hai mặt hàng có hai nút đánh giá; đơn đang giao không có nút; đơn tài khoản khác không xuất hiện. Gửi 4 sao, nội dung có thẻ HTML được hiển thị dưới dạng text, lượt đánh giá Iron Man tăng từ 24 lên 25; không tăng lặp khi nạp lại dữ liệu; từ chối gửi trùng, đơn đang giao và đơn của tài khoản khác. Tab đánh giá hiển thị nhãn Đã mua hàng. Hủy form, màn hình 390px/320px không tràn ngang. Không có pageerror.
- Chưa thử reload bằng HTTP, IndexedDB, lưu trữ trình duyệt thật, ảnh bên ngoài, toàn bộ Admin hoặc GitHub Pages thật.

## V8.9.1 — Gia hạn Flash Sale
- Node.js VM (giờ Asia/Ho_Chi_Minh, giả lập 03/12/2026 13:40): dữ liệu mới, bản sao lưu trước V8.8 và dữ liệu mô phỏng V8.9 đều có 20 sản phẩm, 3 Flash Sale cùng hạn 31/03/2027 23:59, giữ nguyên giá khuyến mãi.
- Đơn hàng, đánh giá thử và tồn kho cũ được giữ; chỉnh lịch sau khi migration không bị ghi đè khi tải lại; khuyến mãi đã tắt sau V8.8 không bị bật lại.
- Cú pháp toàn bộ JS: đạt. Chưa kiểm thử lại trên trình duyệt thật hay GitHub Pages.

## V8.9.2 — Tìm kiếm không tự cuộn
- Tái hiện lỗi bản V8.9.1: tại scrollY=600/1100/1800, nhập Naruto và xóa làm vị trí cuộn giảm.
- Chromium với HTML/CSS/JS nạp trực tiếp, LocalStorage mô phỏng, IndexedDB bỏ qua, ảnh ngoài thay placeholder, tạm dừng banner: ở 1440x900, 390x844, 320x740; scrollY=600 và 1800; nhập Naruto (1 kết quả), kéo chuột chọn chữ, Ctrl+A/Backspace (8 thẻ trang đầu), tìm SHF-008 (1 kết quả), Enter cuộn đến khu sản phẩm, giải phóng chiều cao tạm: đạt. Sai lệch vị trí trong lúc nhập/xóa/kéo chọn <=2px.
- Chưa kiểm thử trực tiếp Microsoft Edge, bộ gõ tiếng Việt thực tế, IndexedDB hay GitHub Pages. Không sửa dữ liệu sản phẩm, đơn hàng hoặc Admin.
