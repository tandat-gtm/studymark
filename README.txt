STUDYMARK OFFLINE - HƯỚNG DẪN

Bản này lưu các thư viện PDF.js, PDF-lib và Mammoth vào bộ nhớ cache của trình duyệt để dùng lại khi mất mạng.

QUAN TRỌNG:
- Không thể kích hoạt Service Worker khi mở index.html trực tiếp bằng file://.
- Cần đưa cả thư mục này lên một máy chủ HTTPS (ví dụ GitHub Pages).
- Mở trang lần đầu khi có Internet, chờ trình duyệt tải thư viện và đăng ký Service Worker.
- Tải lại trang khi vẫn có Internet. Sau khi cache hoàn tất, mở lại trang từ cùng địa chỉ HTTPS có thể dùng offline.
- Không xóa dữ liệu trang web/cache của trình duyệt, nếu không thư viện offline sẽ bị xóa.
- Đây là chế độ offline sau lần tải thư viện đầu tiên, không phải bộ thư viện nhúng sẵn trong file ZIP.

TÍNH NĂNG HIỆN TẠI:
- PDF: xem, vẽ/tô sáng, gạch chân, ghi chú và xuất PDF.
- DOCX: mở nội dung, định dạng chữ cơ bản, ghi chú; nút xuất dùng hộp thoại in/lưu PDF, chưa xuất ngược DOCX.
