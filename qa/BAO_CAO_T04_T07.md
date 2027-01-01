# Báo cáo tiến độ T04–T07 — Lumina Uni

Bản bàn giao: 0.1.0. Ngày 01/01/2027. Phạm vi: thiết kế Figma đang sử dụng và web chạy thử mới.

## Tiến độ và kết quả

| Nhiệm vụ | Công việc | Kết quả có bằng chứng | Chưa hoàn thành |
|---|---|---|---|
| T04 | Sửa 5 lỗi nghiệm thu Figma | 206/206 ca mô phỏng mới (126 ca trạm, 80 ca phân quyền/đề xuất/tiếp tục) | Chưa nghiệm thu Present thực tế; 21 trạm theo mẫu chung được kiểm thử sâu, không khẳng định mọi luồng DA205/AI thích ứng đã nghiệm thu. |
| T05 | Dựng lại web từ dữ liệu thiết kế | Mã nguồn mới; 3 vai trò, 30 học phần, 24 trạm, 76 câu hỏi; các chức năng cục bộ | Chưa có backend, AI/OTP/email thật, kiểm thử đầy đủ từng UC, asset gốc. |
| T06 | Kiểm thử tự động và build | 33/33 nghiệp vụ + 12/12 tích hợp kết xuất, tổng 45/45; build thành công | Playwright bị chặn khi điều hướng; 0 ca E2E được hoàn tất, chưa xác nhận responsive trực quan. |
| T07 | Chuẩn bị triển khai | Workflow GitHub Actions build/test/deploy đã viết; có mã nguồn và dist | Repository đã được chủ tài khoản tạo; trạng thái push, Actions và Pages cần xác minh trên GitHub. |

## T04 — sửa lỗi trong Figma

File: https://www.figma.com/design/Ia2dJTkjyAskU0BSY3zImM/?node-id=138-1206

- T04-01: 21 trạm theo mẫu chung, kiểm tra phiên sinh viên và khóa tài khoản trên các thao tác bắt đầu/làm bài/nộp bài. Không nhận thưởng nếu không có quyền.
- T04-02: cho phép lượt đang dở tiếp tục sau tạm ngưng thông thường, có nút tiếp tục trạm ở hai màn báo thiếu học liệu. Chặn tạo lượt mới. Kiểm tra 21 trạm mẫu chung; không khẳng định nghiệm thu đủ mọi trường hợp DA205/AI.
- T04-03: 11 nút khóa/mở khóa kiểm tra phiên Admin.
- T04-04: gửi đề xuất kiểm tra phiên giảng viên, phạm vi phân công và khóa tài khoản.
- T04-05: duyệt/từ chối kiểm tra phiên Admin.
- 273 tương tác ở 63 frame học theo mẫu chung được cập nhật. T04-03–05 bổ sung 14 nút quản trị/đề xuất. Giữ nhánh thành công/thất bại dựa vào điều kiện trước thao tác.
- Kiểm thử mô phỏng hành động Figma: 126 ca nộp bài và trạm, 80 ca phân quyền, khóa/mở khóa, đề xuất, tiếp tục trạm. Không phải nghiệm thu Present.

## T05 — phạm vi bản web mới

| Nhóm UC | Phạm vi triển khai trong bản demo |
|---|---|
| 1–3, 11 | Đăng nhập, đăng xuất, đổi mật khẩu, buộc đổi lần đầu, OTP/MFA demo, thông báo, hồ sơ, mục tiêu. |
| 4–6, 9 | Đánh giá 15 câu HK1/HK3, lưu vị trí, kết quả theo học phần, gợi ý ưu tiên, tiến độ trạm, học tiếp, bỏ lượt, nguồn snapshot. |
| 7–8 | Luyện theo ngân hàng cục bộ, ngân hàng lỗi, sổ tay, gia sư tra cứu nguồn; AI trực tuyến chưa có. |
| 10, 13 | Hỏi đáp theo tài khoản/học phần/trạm, bản soạn, gửi/trả lời, trích dẫn, tệp, thông báo. |
| 12, 14–15 | Tổng quan phạm vi, kho tri thức theo trạm, lưu nháp, tải/gỡ PDF/DOCX, xuất bản/thu hồi, so sánh, lịch sử, đề xuất. |
| 16–20 | Tổng quan, khung, tài khoản, CSV, phân công, bộ đề theo phiên bản, chính sách, ngành, audit. |

Bảng là phạm vi các nhóm chức năng, không phải kết luận mọi UC con đã đạt. Không dùng mã nguồn cũ vì không còn bản truy cập; thiết kế được chuyển thành ứng dụng module HTML/CSS/JS, không khớp từng pixel (thiếu ảnh và font gốc). Chưa có kết nối dữ liệu trường, cơ sở dữ liệu máy chủ, email, AI thật. Dữ liệu chỉ có giá trị kiểm thử trong cùng trình duyệt.

## T06 — kiểm thử có thể tái lập

`npm test`: xem `automated-tests.txt` (45 pass, 0 fail). Test nghiệp vụ dùng Model thật và MemoryStorage. Kiểm thử giao diện sử dụng bộ kết xuất ứng dụng thật với DOM tối giản; không đo bố cục, không click qua Chromium.

`npm run build`: tạo bản tĩnh `dist/`. `tests/browser_test.py`: kịch bản E2E gồm login cả ba vai trò, HK1/HK3, câu chọn/điền/xếp thứ tự, tạm dừng, ôn lại, cố vấn, chat, thông báo, kho tri thức, đề xuất, cấp tài khoản, tạm ngưng học liệu, mobile 390px, khóa tài khoản. Thực tế trình duyệt bị `ERR_BLOCKED_BY_ADMINISTRATOR` ngay bước mở localhost (và cả file://), nên chưa có ca E2E hoàn tất. Xem `browser-blocked.txt`.

## T07 — điều kiện để phát hành

Repository đã được chủ tài khoản tạo tại https://github.com/ductai206user/lumina-uni. Mã nguồn được chuẩn bị để commit vào nhánh main. Kiểm thử Node được chạy lại trước khi bàn giao: 45/45 đạt, build thành công. Việc bật Pages cần quyền cấu hình repository; theo dõi Actions và Settings → Pages để xác nhận bản phát hành, không coi URL dự kiến là URL đã hoạt động. Bộ E2E có workflow riêng để chạy trên Chromium của GitHub Actions. Không thay đổi các repository không liên quan. Chi tiết trong README.

## Nghiệm thu tiếp theo

1. Chạy Figma Present thủ công trên trình duyệt có quyền: các ca T04, DA205/AI và toàn bộ checklist Use Case.
2. Chạy bản build bằng Chromium thực tế: `python tests/browser_test.py`, sửa mọi ca thất bại, kiểm tra ảnh desktop/mobile và thao tác tệp.
3. Xác minh commit, cấu hình Pages và chạy workflow. Kiểm tra HTTP/HTTPS của Pages, đăng nhập demo và ít nhất một lượt học ở bản đã deploy.
4. Nếu cần bản production, bổ sung backend và các dịch vụ thật; nghiệm thu theo từng UC con và kiểm thử bảo mật trước khi dùng dữ liệu thật.
