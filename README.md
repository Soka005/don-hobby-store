# D.O.N HOBBY STORE — V8.9.2 Submission Edition

Đồ án website bán mô hình, sử dụng HTML5, CSS3 và JavaScript thuần. Không cần framework, backend hoặc cài đặt npm.

## Chạy và triển khai

1. Giải nén, mở thư mục chứa `index.html` bằng VS Code.
2. Chạy Live Server. Không nên mở trực tiếp bằng file:// vì IndexedDB và lưu trữ giữa các trang có thể khác nhau.
3. Tạo repository GitHub công khai, tải toàn bộ nội dung thư mục (không tải ZIP). Trong Settings → Pages chọn Deploy from a branch → main → /(root) → Save.
4. Mở URL GitHub Pages ở cửa sổ ẩn danh để kiểm tra.

## Quản trị demo

Mở `admin-login.html` hoặc liên kết quản trị cuối trang. Tên đăng nhập `admin`, mật khẩu `Don@2026`. Đây là thông tin demo công khai, không phải xác thực an toàn.

## Trình diễn

- Tìm kiếm, lọc, xem chi tiết, yêu thích, so sánh và đặt hàng COD mô phỏng.
- Flash Sale mẫu (kết thúc 31/03/2027 lúc 23:59, giờ địa phương), voucher DON10 và WELCOME5.
- Pre-order mẫu Son Goku; không thu cọc thật.
- Admin: sản phẩm, tồn kho, đơn hàng, nhập kho, danh mục, thương hiệu, khách hàng, banner, voucher, báo cáo, sao lưu và khôi phục.
- Có dữ liệu đơn hàng, khách hàng, phiếu nhập và giá vốn giả lập, khởi tạo trên trình duyệt mới. Không ghi đè khóa dữ liệu đã tồn tại.
- Ảnh tải từ Admin dùng IndexedDB; dữ liệu thay đổi chỉ lưu cục bộ, không đồng bộ giữa thiết bị. Sao lưu JSON để chuyển dữ liệu. Không nhập thông tin cá nhân thật.

## Hình ảnh

Xem IMAGE-SOURCES.md. Một số ảnh sản phẩm dùng URL nguồn bên ngoài vì môi trường đóng gói không tải được ảnh. Các URL ảnh bị lỗi hiển thị placeholder; có thể bổ sung ảnh có quyền sử dụng vào assets/images/<MÃ>/ và cập nhật js/images.js trước khi nộp. Không dùng ảnh AI cho sản phẩm. Logo giữ nguyên V8. Không bảo đảm URL bên ngoài luôn hoạt động.

## Kiểm thử

Chạy `node --check` cho từng file JS; kiểm tra đường dẫn tài nguyên HTML và tính toàn vẹn ZIP. Kiểm thử trình duyệt cần thực hiện sau khi chạy Live Server/GitHub Pages. Xem CHECKLIST.md.


## V8.2
Ảnh từ bản sao lưu đã được tích hợp vào js/images.js; 4 ảnh tải từ máy được lưu thành WebP trong assets/images/SHF-001. Các URL ảnh khác phụ thuộc máy chủ nguồn. Không upload file sao lưu cá nhân lên GitHub. Thông tin liên hệ do chủ dự án cung cấp; khu vực TP.HCM, chưa có địa chỉ cửa hàng xác nhận. Website tĩnh phục vụ đồ án, dữ liệu đơn hàng mẫu và thanh toán mô phỏng, chưa nhận đơn thực tế.

## V8.3 — sửa lỗi trước khi nộp
- Bảng so sánh toàn chiều rộng, cuộn ngang trên mobile; cải thiện màu Light/Dark cho checkout và bảng so sánh.
- Voucher có nút chọn mã đang bật; tổng tiền thể hiện tạm tính, vận chuyển và giảm giá; DON10 tối đa 100.000đ.
- Chọn 34 tỉnh/thành theo Nghị quyết 202/2025/QH15; nhập phường/xã/đặc khu, quận/huyện cũ tùy chọn. Địa chỉ đầy đủ được lưu vào đơn hàng, hiển thị ở lịch sử và phiếu in. Không phụ thuộc API địa chỉ.
- Slider trượt ngang đồng thời, 6,5 giây; chấm điều hướng, nút tạm dừng nhỏ, hỗ trợ vuốt và giảm chuyển động.
- Đơn và tồn kho có rollback khi không lưu được; ảnh lỗi thử ảnh khác của cùng sản phẩm trước khi dùng placeholder.
- Không đưa file sao lưu riêng tư lên repository. Các thay đổi Admin vẫn chỉ có hiệu lực tại trình duyệt; muốn công khai ảnh mới phải cập nhật source.
- Kiểm thử thực hiện bằng Chromium với HTML/CSS/JS nạp trực tiếp và bộ nhớ mô phỏng (URL cục bộ bị chính sách môi trường chặn); không thay thế kiểm thử GitHub Pages, IndexedDB và URL ảnh thật. Xem TEST-REPORT.md và CHECKLIST.md.

## V8.4 — Naruto
- SHF-006 được tích hợp trực tiếp, giữ ID, giá bán, giá nhập, tồn kho, 3 URL ảnh và thời gian Flash Sale từ bản sao lưu. Giá cũ không hợp lệ được bỏ; sửa nhầm tên Dragon Ball.
- Sản phẩm thêm mới xuất hiện đầu danh sách mặc định. Giữ dữ liệu riêng của trình duyệt; không nhập đơn hàng hay khách hàng cá nhân từ file sao lưu.
- Flash Sale Naruto kết thúc theo lịch đã nhập; URL ảnh ngoài chưa được kiểm chứng trực tiếp.

## V8.5 — Giao diện danh sách sản phẩm
- Ảnh vuông 1:1, object-fit: contain để không cắt mô hình; 4/3/2 cột theo kích thước màn hình.
- Thẻ gọn hơn, giữ nguyên nút mua, chi tiết, đặt trước, so sánh và yêu thích.
- Điều hướng banner giữ chấm ở giữa, nút tạm dừng dạng biểu tượng xuất hiện khi tương tác; có hỗ trợ bàn phím và cảm ứng.

## V8.6 — Chi tiết sản phẩm và Flash Sale

- Flash Sale ngay sau banner, trước liên kết nhanh và danh mục.
- Chi tiết sản phẩm dạng trang riêng trong cùng index.html, định tuyến bằng `#product/<id>`; có thể chia sẻ đường dẫn hoặc dùng nút Back của trình duyệt. Không cần cấu hình rewrite trên GitHub Pages.
- Ảnh chính vuông, ảnh thu nhỏ, thông tin, mô tả giữ xuống dòng, thông số, đánh giá, số lượng, giỏ hàng, yêu thích, đặt trước và sản phẩm liên quan. Không còn phóng to hay xem toàn màn hình.
- Kiểm tra trên trình duyệt mới trước khi nộp. Giá, tồn kho và các thay đổi của Admin chỉ lưu cục bộ; ảnh ngoài phụ thuộc máy chủ ảnh.

## V8.7 — Đặt hàng ngay
- Nút Đặt hàng ngay ở chi tiết sản phẩm mở quy trình thanh toán 3 bước cho đúng sản phẩm và số lượng đang chọn, không thay đổi giỏ hàng hiện có.
- Thêm vào giỏ hàng vẫn hoạt động riêng. Hết hàng không thể mua ngay; đặt trước giữ nguyên nếu được bật.
- Mã ưu đãi, phí vận chuyển, kiểm tra tồn kho và lưu đơn dùng chung quy trình thanh toán. Dữ liệu vẫn lưu cục bộ; không thu tiền thật.

## V8.8 — Kamen Rider và Flash Sale
- Tích hợp SHF-008 từ bản sao lưu vào danh mục mặc định (20 sản phẩm), giữ ID cũ, 3 URL ảnh, giá và tồn kho. Không chép đơn hàng hoặc tài khoản cá nhân từ bản sao lưu.
- Khởi tạo Flash Sale Iron Man và Gundam Aerial cùng thời hạn 03/12–17/12/2026 (giờ địa phương của trình duyệt). Naruto giữ lịch cũ.
- Với trình duyệt đã dùng bản cũ: bổ sung cấu hình Flash Sale còn trống đúng một lần; giữ lịch khác đã cấu hình, tồn kho và dữ liệu cá nhân. Admin có thể tắt/sửa Flash Sale sau đó.
- Sản phẩm đã tồn tại cục bộ cùng ID được chuyển sang dữ liệu chỉnh sửa, không nhân đôi.
- Đếm ngược hiển thị ngày, giờ, phút, giây. Sau khi hết hạn, Flash Sale tự kết thúc.
- GitHub Pages không đồng bộ dữ liệu Admin giữa các trình duyệt; cần cập nhật source và deploy lại nếu muốn công bố thêm sản phẩm.

## V8.9 — Đánh giá sau mua hàng

Trong Đơn hàng, đơn ở trạng thái Hoàn thành có nút Đánh giá sản phẩm cho từng mặt hàng. Chọn 1–5 sao, nhận xét tối đa 500 ký tự (không bắt buộc), rồi gửi. Mỗi sản phẩm trong một đơn chỉ đánh giá một lần. Đánh giá mới hiển thị trong tab Đánh giá của trang sản phẩm, cập nhật điểm trung bình và lượt đánh giá dựa trên điểm thống kê mẫu có sẵn. Nhãn Đã mua hàng chỉ xác nhận đơn hoàn thành trên trình duyệt hiện tại, không phải xác thực máy chủ. Dữ liệu lưu cùng đơn hàng trong LocalStorage và được sao lưu bằng tính năng JSON hiện có; không đồng bộ giữa trình duyệt hoặc thiết bị. Không đưa đơn hàng hoặc nhận xét cá nhân thật lên GitHub.

## V8.9.1 — Gia hạn Flash Sale
- Naruto, Iron Man Mark 85 và HG Gundam Aerial cùng kết thúc 31/03/2027 lúc 23:59 (giờ địa phương của trình duyệt).
- Dữ liệu đã lưu được cập nhật thời hạn một lần cho ba sản phẩm đang bật giá Flash Sale hợp lệ; giữ nguyên giá, tồn kho, ảnh, đơn hàng và đánh giá. Không bật lại khuyến mãi đã tắt sau khi chạy bản V8.8.
- Sau đó có thể sửa lịch bằng Admin bình thường. Thay đổi Admin chỉ lưu trên trình duyệt hiện tại.

## V8.9.2 — Ổn định ô tìm kiếm
- Bỏ scroll-padding-top toàn trang gây dịch chuyển khi chỉnh sửa ô tìm kiếm trên header sticky; giữ scroll-margin của các điểm điều hướng.
- Giữ vị trí cuộn khi gõ, bôi đen hoặc xóa; giữ chiều cao danh sách tạm thời khi cần trong lúc nhập, trả về kích thước tự nhiên khi rời ô tìm kiếm hoặc gửi form.
- Tìm kiếm trực tiếp vẫn lọc sau 200ms; hỗ trợ compositionend cho bộ gõ. Chỉ cuộn đến danh sách theo hành động tìm kiếm chủ động (Enter hoặc nút Tìm).
- Giữ nguyên dữ liệu, Flash Sale 31/03/2027, 20 sản phẩm, Admin và các chức năng V8.9.1.
