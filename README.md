# Hướng dẫn cài đặt: Bảng Ca Làm Việc Thiết Bị + OneDrive

Ứng dụng là 1 file `index.html`. Dữ liệu lưu trong file `BangCaThietBi/du-lieu-ca-thiet-bi.json` trên OneDrive của người tạo. Người được chia sẻ đăng nhập bằng tài khoản Microsoft của họ và cùng xem / nhập ca trên file đó.

Chỉ người quản trị làm 3 bước dưới đây, **một lần**.

## Bước 1. Đưa trang lên một địa chỉ https

Đăng nhập Microsoft không chạy khi mở file trực tiếp từ máy (`file://`). Chọn một cách miễn phí:

- **Netlify Drop** (nhanh nhất): vào https://app.netlify.com/drop, kéo thả thư mục chứa `index.html`. Bạn nhận được địa chỉ dạng `https://ten-gi-do.netlify.app/`.
- **GitHub Pages**: tạo repo, tải `index.html` lên, bật Settings → Pages.

Ghi lại địa chỉ chính xác, ví dụ `https://ten-gi-do.netlify.app/`.

## Bước 2. Đăng ký app trên Microsoft Entra (miễn phí)

1. Vào https://entra.microsoft.com → **App registrations** → **New registration**.
   (Tài khoản Microsoft cá nhân: có thể cần tạo tài khoản Azure miễn phí trước.)
2. Name: `Bang Ca Thiet Bi`.
3. Supported account types: **Accounts in any organizational directory and personal Microsoft accounts**.
4. Redirect URI: chọn **Single-page application (SPA)**, nhập địa chỉ ở Bước 1 (ví dụ `https://ten-gi-do.netlify.app/`).
   Nếu có lúc mở bằng `.../index.html` thì thêm cả địa chỉ đó (mục Authentication → Add URI).
5. Bấm Register, rồi copy **Application (client) ID**.
6. Mục **API permissions** → Add a permission → Microsoft Graph → Delegated → thêm **Files.ReadWrite.All** (User.Read có sẵn).
   Với tài khoản công ty, nếu bị báo "cần quản trị viên phê duyệt" thì nhờ IT bấm **Grant admin consent**.

## Bước 3. Gắn Client ID

Cách khuyên dùng: mở `index.html` bằng Notepad, tìm dòng

```js
const DEFAULT_CLIENT_ID = '';
```

dán Client ID vào giữa hai dấu nháy, lưu và tải lại file lên (Bước 1). Như vậy người dùng khác không phải nhập gì.

Cách khác: mở trang → nút ⚙️ → dán Client ID → Lưu. (Link chia sẻ tạo ra sẽ tự mang theo Client ID.)

## Sử dụng hằng ngày

- **Người tạo**: bấm **☁️ Kết nối OneDrive** → đăng nhập. Lần đầu app tạo file dữ liệu trên OneDrive từ dữ liệu đang có trên trình duyệt.
- **Chia sẻ**: bấm **👥 Chia sẻ** → nhập email → chọn *Được sửa* hoặc *Chỉ xem* → Gửi lời mời. Microsoft gửi email kèm **Link ứng dụng**; bạn cũng có thể copy link này gửi qua Zalo. Danh sách người có quyền và nút **Gỡ quyền** nằm cùng chỗ.
- **Người được chia sẻ**: mở Link ứng dụng → **Kết nối OneDrive** → đăng nhập bằng đúng email được mời. Hoặc vào ⚙️ và dán link.
- Tự đồng bộ mỗi 20 giây và khi quay lại tab. Hai người sửa cùng lúc thì thay đổi được gộp theo từng ô ca / từng xe; nếu cùng sửa một ô thì người lưu sau thắng.
- Mất mạng vẫn nhập được, dữ liệu giữ trên máy và đẩy lên khi có mạng lại.
- **📁 File của tôi**: quay về file dữ liệu trên OneDrive của chính mình.

## Lưu ý

- Người được mời phải có tài khoản Microsoft (công ty hoặc cá nhân Outlook/Hotmail). Chia sẻ giữa OneDrive công ty và tài khoản cá nhân có thể bị IT công ty chặn.
- Nút "Dữ liệu mẫu" sẽ ghi dữ liệu mẫu vào file chung, chỉ dùng khi thử nghiệm.
