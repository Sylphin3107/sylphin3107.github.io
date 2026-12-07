# Sylphin3107's Bio Links (GitHub Pages)

Bản clone tĩnh 1:1 từ trang bio `https://sylphin3107.uwu.ai/`, tối ưu sạch gọn để host miễn phí vĩnh viễn trên **GitHub Pages** (`https://<username>.github.io/`).

## Cấu trúc thư mục

```text
sylphin3107-bio/
├── index.html              # Nội dung chính (Avatar, Tên, Bio, Link Facebook & TikTok)
├── .nojekyll               # Tắt Jekyll build để GitHub Pages deploy nhanh hơn
└── assets/
    ├── css/
    │   └── style.css       # Giao diện 1:1 (responsive desktop & mobile)
    ├── js/
    │   └── main.js         # Hiệu ứng fade-in nền hồng, zoom-out avatar & fade-right stagger
    └── images/
        ├── avatar.jpg      # Ảnh đại diện
        ├── rain.svg        # Hiệu ứng mưa xéo màu hồng chạy nền liên tục
        └── mesh.svg        # Lưới tam giác mờ phần header card
```

## Hướng dẫn đẩy lên GitHub Pages (Miễn phí 100%)

### Cách 1: Host tại tên miền gốc `https://<username>.github.io` (Khuyên dùng)
1. Lên GitHub tạo repository mới đặt tên chính xác là **`<username>.github.io`** (ví dụ: `sylphin3107.github.io`), chọn **Public**.
2. Mở terminal trong thư mục này rồi chạy:
   ```bash
   git init
   git add .
   git commit -m "Deploy Sylphin3107 bio page"
   git branch -M main
   git remote add origin https://github.com/<username>/<username>.github.io.git
   git push -u origin main
   ```
3. Vào tab **Settings → Pages** trên GitHub:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` → nhấn **Save**.
4. Chờ 1–2 phút, truy cập `https://<username>.github.io/` là chạy ngay!

### Cách 2: Host trong 1 repo bất kỳ (ví dụ `https://<username>.github.io/bio/`)
- Làm giống Cách 1 nhưng đặt tên repo tùy ý (ví dụ `bio`). Vì toàn bộ đường dẫn trong `index.html` và `style.css` đều là đường dẫn tương đối (`assets/...`), web vẫn chạy chuẩn không cần sửa gì.

### Cách sửa nội dung sau này
- **Đổi avatar**: Thay file `assets/images/avatar.jpg`.
- **Đổi tên / câu bio / thêm nút mạng xã hội**: Mở `index.html` sửa `#text45`, `#text46`, hoặc thêm thẻ `<li>` trong `#icons07`.
- **Gắn tên miền riêng (nếu muốn)**: Tạo file `CNAME` ở thư mục gốc chứa tên miền (ví dụ `sylphin.vn`) và trỏ DNS về GitHub Pages.
