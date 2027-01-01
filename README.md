# Lumina Uni — bản web chạy thử 0.1.0

Bản dựng mới dựa trên thiết kế Lumina Uni (Figma `Ia2dJTkjyAskU0BSY3zImM`) và Use Case cập nhật UC4.2.1. Đây là ứng dụng tĩnh HTML/CSS/JavaScript, có xử lý nghiệp vụ và lưu trạng thái cục bộ. Không phải sản phẩm production và không chứa mã nguồn web cũ.

## Chạy thử

Yêu cầu Node.js 22 (hoặc phiên bản Node.js hỗ trợ Web Crypto) và Python 3. Không cần cài thư viện npm.

```bash
npm test
npm run build
python3 -m http.server 8000 --directory dist
```

Mở `http://localhost:8000`. Bản build trong thư mục `dist/` có thể được đưa trực tiếp lên dịch vụ lưu trữ tĩnh. Mở qua localhost hoặc HTTPS để Web Crypto hoạt động. Không nhập dữ liệu thật; dữ liệu demo lưu trong localStorage của trình duyệt, phiên trong sessionStorage.

### Tài khoản kiểm thử khởi tạo

Mật khẩu mẫu tất cả các tài khoản bên dưới: `Lumina@123` (nếu chưa đổi).

| Vai trò | Email demo |
|---|---|
| Sinh viên Khang | `khang.lm@lumina.edu.vn` |
| Giảng viên Linh | `linh.np@lumina.edu.vn` |
| Giảng viên Mạnh | `manh.vd@lumina.edu.vn` |
| Giảng viên tiếng Anh | `gv.anh@lumina.edu.vn` |
| Admin Đức | `duc.hm@lumina.edu.vn` |

Có nút điền thông tin demo ở màn đăng nhập. Đăng xuất và chuyển vai trò trong **cùng trình duyệt, cùng origin** để kiểm tra dữ liệu liên thông. Tài khoản được cấp mới/reset có mật khẩu tạm và buộc đổi lần đầu. Để khôi phục toàn bộ dữ liệu mẫu, xóa site data của origin chạy demo; thao tác này xóa cả dữ liệu đã tạo trong demo.

## T07: triển khai GitHub Pages

Repository: https://github.com/ductai206user/lumina-uni

Đây là bản demo tĩnh, không nhập dữ liệu hoặc mật khẩu thật. Trạng thái triển khai xác nhận tại tab Actions và Settings → Pages, không suy luận từ URL dự kiến.

1. Settings → Pages → Build and deployment → Source: GitHub Actions.
2. Chạy workflow **Verify and deploy Lumina Uni** (workflow_dispatch) hoặc push lên main. CI chạy kiểm thử Node, build và phát hành thư mục dist.
3. Workflow **Browser acceptance checks** chạy bộ E2E riêng trên Chromium; xem kết quả và ảnh ở Actions. Trước khi kết quả E2E được xác nhận, đây chỉ là bản chạy thử.
4. Kiểm tra URL thực tế do GitHub Pages trả về và đăng nhập demo. Nếu dùng Deploy from a branch thay thế, chọn main / (root); mã nguồn tĩnh sử dụng đường dẫn tương đối.

## Cấu trúc

- `src/data.mjs`: 30 học phần, 24 trạm ở 8 học phần HK1/HK3, 30 câu đánh giá, 46 câu trạm; các học phần khác là tham chiếu chưa có học liệu.
- `src/model.mjs`: xử lý tài khoản, lưu phiên, học tập, thưởng, hỏi đáp, phân quyền, phiên bản, quản trị. Hash mật khẩu mẫu bằng PBKDF2/Web Crypto. Bảo vệ nghiệp vụ ở phía client chỉ phục vụ mô phỏng, không phải bảo mật máy chủ.
- `src/app.mjs`, `styles.css`: giao diện theo vai trò và xử lý hành động.
- `tests/model.test.mjs`: 33 kiểm thử nghiệp vụ.
- `tests/render.test.mjs`: 12 kiểm thử tích hợp kết xuất giao diện với mô hình DOM tối giản, không phải trình duyệt thật.
- `tests/browser_test.py`: bộ kiểm thử trình duyệt dự kiến. Chạy `python tests/browser_test.py` sau khi build, cần Python Playwright và Chromium; có thể chỉ định đường dẫn trình duyệt qua biến môi trường `CHROMIUM`.
- `qa/`: báo cáo tiến độ, log kiểm thử, danh sách giới hạn.

## Giới hạn cần xử lý trước production / nghiệm thu hoàn toàn

- GitHub Pages không cung cấp backend. Phân quyền, phiên đăng nhập và dữ liệu trong browser có thể bị người dùng sửa; không dùng cho thông tin sinh viên thật. Cần backend, DB, xác thực server, kiểm tra quyền server, lưu trữ tệp, nhật ký bất biến và kiểm thử bảo mật. Dữ liệu không đồng bộ qua máy hoặc origin khác.
- OTP/MFA là mã thử nghiệm hiển thị trong demo, chưa gửi email. Không có khóa API hay kết nối AI thật. Chức năng AI dùng ngân hàng câu hỏi dự phòng, tra cứu văn bản đã lưu và luật khuyến nghị; chưa đọc nội dung PDF/DOCX bằng AI. Các đề đánh giá HK1/HK3 sử dụng ngân hàng đánh giá dự phòng độc lập, không tự tái sinh khi Admin chỉnh phiên bản câu hỏi trạm.
- Kho tri thức chỉ kiểm tra định dạng, kích thước, MIME và dữ liệu đính kèm ở mức demo, chưa quét virus hoặc phân tích toàn bộ cấu trúc tệp. Không có xem trước tệp trong kho tri thức; PDF/ảnh ở chat có giao diện xem, DOCX tải xuống. Browser storage có giới hạn tổng dung lượng.
- Danh mục học phần chưa có nguồn chỉ có trạng thái tham chiếu. Dữ liệu học tập đầy đủ cho KHDL HK1/HK3, chưa xây dựng học liệu các ngành/học kỳ còn lại. Không có LMS, điểm chính thức.
- Không có ảnh mascot gốc và font gốc trong gói do không tải được asset từ Figma. Web dùng wordmark và font fallback, không khẳng định pixel-perfect.
- Kiểm thử tự động đạt nhưng Chromium bị chính sách môi trường chặn điều hướng localhost và file://; chưa nghiệm thu trình duyệt, responsive thực tế, xem tệp và GitHub Pages. Bộ E2E mới được chuẩn bị, chưa hoàn tất chạy.
- Bản mới không khẳng định đã bao phủ đầy đủ mọi nhánh Use Case; xem `qa/BAO_CAO_T04_T07.md` để biết phần đã kiểm chứng và còn thiếu.
