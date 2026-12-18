# Kết nối form với Google Sheets

Website hiện là trang tĩnh. Apps Script nhận form và ghi mỗi đăng ký thành một dòng trong Google Sheet riêng tư.

## Tạo bảng và endpoint

1. Đăng nhập tài khoản Google của trung tâm và mở [script.google.com](https://script.google.com/).
2. Tạo một dự án Apps Script, thay nội dung `Code.gs` mặc định bằng nội dung trong file `Code.gs` của thư mục này.
3. Chọn hàm `setupRegistrationSheet` rồi bấm **Run** một lần. Cấp quyền truy cập Google Sheets. Trong **Execution log**, mở URL của bảng vừa tạo và chia sẻ bảng riêng cho các chủ trung tâm cần xem.
4. Chọn **Deploy → New deployment → Web app**. Chọn **Execute as: Me** và quyền truy cập **Anyone** để khách có thể gửi form mà không cần đăng nhập Google. Bấm **Deploy** và sao chép URL Web app kết thúc bằng `/exec`.
5. URL triển khai hiện tại đã được cấu hình trong `js/main.js`. Nếu tạo deployment mới, thay giá trị `sheetsEndpoint` bằng URL mới kết thúc bằng `/exec`.

6. Đăng lại website. Gửi thử một đăng ký và xác nhận dòng mới xuất hiện trong bảng.

## Quyền riêng tư

Form chỉ thu tên phụ huynh, số điện thoại, độ tuổi của bé và nội dung tư vấn tùy chọn; phụ huynh phải đồng ý trước khi gửi. Bảng được tạo ở Drive của tài khoản triển khai; giữ chế độ chia sẻ hạn chế, chỉ cấp quyền cho người phụ trách tuyển sinh. Web app cho phép khách truy cập gửi dữ liệu nên giữ URL triển khai trong mã website và theo dõi bảng để phát hiện spam.
