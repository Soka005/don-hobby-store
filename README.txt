D.O.N HOBBY STORE V7 — Red / Black
Mở index.html bằng Live Server (VS Code), vào cuối trang chọn Mở quản trị demo, hoặc mở admin.html cùng origin.
Admin: tổng quan, sản phẩm, tồn kho, đơn hàng, CSV. Hủy đơn hoàn tồn kho, đơn đã hủy/hoàn thành không đổi trạng thái.
Dữ liệu dùng localStorage tương thích V5 khi cùng origin. Không có backend hoặc bảo mật quản trị thực tế. Ảnh sản phẩm chưa được cung cấp; giữ placeholder.

V7: Đăng nhập Admin demo: admin / Don@2026. Phiên trong tab 2 giờ, có đăng xuất. Không phải xác thực an toàn; mật khẩu có trong JS.
Admin > Sản phẩm > Thêm/Sửa > Chọn ảnh từ máy tính. JPG/PNG/WebP, tối đa 6 ảnh, 15 MB/file đầu vào. Ảnh được chuyển JPEG (nền trắng), thu nhỏ tối đa 900px và lưu trong localStorage. Có xem trước, xóa và đặt ảnh đại diện. Nếu đầy bộ nhớ, giảm số ảnh hoặc sử dụng URL/ảnh trong assets. Ảnh chỉ có trên cùng trình duyệt/origin, không được tải lên máy chủ hay đưa vào source ZIP tự động.

V8 PROFESSIONAL EDITION
Chạy bằng Live Server (localhost), không cần cài framework. Admin: admin / Don@2026.
Dùng cùng địa chỉ và cổng với V7 để giữ dữ liệu cũ. V8 chuyển ảnh data URL sang IndexedDB; không xóa dữ liệu trình duyệt. Sao lưu JSON từ Admin trước khi chuyển máy. Không dùng để nhận đơn hoặc thanh toán thật.
- Sản phẩm: giá nhập, giá/giờ Flash Sale, đặt trước, tiền cọc dự kiến, ngày về và giới hạn suất. Flash Sale chỉ hiện khi cấu hình hợp lệ và đang diễn ra.
- Banner: thêm ít nhất hai ảnh/banner để thử slider; không có ảnh sản phẩm thật mặc định.
- Nhập kho: lưu phiếu và tính giá vốn bình quân nếu biết giá vốn cũ; nếu chưa biết giá vốn hàng đang tồn, báo cáo đánh dấu thiếu giá vốn.
- Voucher: tạo hoặc cập nhật theo mã, bật/tắt, xóa. DON10 mặc định.
- Thành viên: Bronze/Silver/Gold/Diamond theo tổng chi tiêu hàng hóa hoàn thành; điểm thống kê tính theo hạng hiện tại, chưa quy đổi hoặc tiêu điểm.
- Pre-order: ghi nhận yêu cầu riêng, Admin cập nhật trạng thái; chưa thu tiền cọc, chưa chuyển tự động thành đơn hàng.
- Báo cáo: nhóm theo ngày đặt đơn hoàn thành, tháng, năm; lợi nhuận gộp chỉ tính đơn có giá vốn, không gồm phí giao hàng/chi phí khác.
- In phiếu đơn hàng: phiếu demo không phải hóa đơn thuế.
- Sao lưu: JSON có dữ liệu và ảnh, chứa thông tin khách hàng; giữ riêng tư. Khôi phục thay thế dữ liệu cục bộ.
- Giới hạn: xác thực khách/Admin mô phỏng, không đồng bộ nhiều máy, chưa có backend. Kiểm tra cú pháp JS, kiểm tra tệp ZIP; kiểm thử trình duyệt bị chặn bởi môi trường (ERR_BLOCKED_BY_ADMINISTRATOR).
