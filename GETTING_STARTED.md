# Hướng Dẫn Bắt Đầu - Hệ Thống Quản Lý Thư Viện

## Cài Đặt

### 1. Yêu Cầu Hệ Thống
- Node.js 18+
- npm hoặc yarn

### 2. Cài Đặt Dependencies
\`\`\`bash
npm install
# hoặc
yarn install
\`\`\`

### 3. Chạy Development Server
\`\`\`bash
npm run dev
# hoặc
yarn dev
\`\`\`

Truy cập http://localhost:3000 trong trình duyệt.

## Tài Khoản Demo

### Admin (Quản trị viên)
- **Email**: admin@library.com
- **Mật khẩu**: admin123
- **Quyền hạn**: 
  - Quản lý sách
  - Quản lý thể loại
  - Quản lý nhân viên
  - Quản lý người đọc
  - Xem thống kê

### Librarian (Nhân viên thư viện)
- **Email**: librarian@library.com
- **Mật khẩu**: lib123
- **Quyền hạn**:
  - Tạo phiếu mượn
  - Quản lý trả sách
  - Tạo thẻ độc giả
  - Xem danh sách sách

### Reader (Độc giả)
- **Email**: reader@library.com
- **Mật khẩu**: reader123
- **Quyền hạn**:
  - Tìm kiếm sách
  - Xem chi tiết sách
  - Quản lý phiếu mượn của mình
  - Xem hồ sơ cá nhân

## Cấu Trúc Dự Án

\`\`\`
library-management/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Trang đăng nhập
│   ├── admin/             # Giao diện Admin
│   ├── librarian/         # Giao diện Nhân viên
│   ├── reader/            # Cổng Độc giả
│   ├── api/               # API routes
│   └── globals.css        # CSS toàn cầu
├── components/             # React components
│   ├── admin/             # Admin components
│   ├── librarian/         # Librarian components
│   ├── reader/            # Reader components
│   └── shared/            # Shared components
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities
│   ├── types.ts           # TypeScript types
│   ├── auth.ts            # Auth logic
│   ├── mock-data.ts       # Mock data
│   └── storage.ts         # Local storage
└── public/                 # Static files
\`\`\`

## Các Tính Năng Chính

### Cho Độc Giả
- 🔍 Tìm kiếm sách theo tiêu đề, tác giả, ISBN
- 📚 Lọc sách theo thể loại
- 📋 Quản lý phiếu mượn cá nhân
- 👤 Xem hồ sơ và thẻ độc giả
- ⏰ Theo dõi ngày hết hạn

### Cho Nhân Viên
- 📝 Tạo phiếu mượn cho độc giả
- 🎫 Cấp và quản lý thẻ độc giả
- ↩️ Xử lý trả sách
- ⚠️ Cảnh báo phiếu mượn quá hạn
- 📊 Bảng điều khiển nhân viên

### Cho Admin
- 👥 Quản lý nhân viên
- 📚 Quản lý sách (CRUD)
- 🏷️ Quản lý thể loại
- 👤 Quản lý người đọc
- 📈 Xem thống kê

## Phần Mềm Công Nghệ

- **Framework**: Next.js 16
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **State Management**: React Hooks + localStorage
- **Type Safety**: TypeScript
- **Component Library**: shadcn/ui

## Hướng Dẫn Sử Dụng

### Cho Độc Giả

1. **Đăng nhập**
   - Sử dụng tài khoản reader@library.com / reader123
   - Bạn sẽ được chuyển hướng đến cổng độc giả

2. **Tìm kiếm sách**
   - Nhập từ khóa vào thanh tìm kiếm
   - Hoặc lọc theo thể loại
   - Nhấp "Xem chi tiết" để xem thông tin đầy đủ

3. **Mượn sách**
   - Nhấp "Mượn sách" trong chi tiết sách
   - Liên hệ nhân viên thư viện để hoàn thành

4. **Quản lý phiếu mượn**
   - Vào "Phiếu mượn của tôi" để xem danh sách
   - Theo dõi ngày hết hạn

### Cho Nhân Viên

1. **Tạo phiếu mượn**
   - Vào "Phiếu mượn"
   - Nhấp "+ Tạo phiếu mượn"
   - Chọn độc giả và sách
   - Nhấp "Tạo phiếu mượn"

2. **Cấp thẻ độc giả**
   - Vào "Thẻ độc giả"
   - Nhấp "+ Tạo thẻ mới"
   - Chọn độc giả và nhập số thẻ

3. **Xử lý trả sách**
   - Vào "Trả sách"
   - Xác nhận các sách được trả
   - Nhấp "Xác nhận đã trả"

### Cho Admin

1. **Thêm sách**
   - Vào "Quản lý sách"
   - Nhấp "+ Thêm sách"
   - Nhập đầy đủ thông tin
   - Nhấp "Thêm"

2. **Quản lý nhân viên**
   - Vào "Quản lý nhân viên"
   - Nhấp "+ Thêm nhân viên"
   - Nhập thông tin nhân viên
   - Cấp quyền và lưu

3. **Quản lý thể loại**
   - Vào "Quản lý thể loại"
   - Nhấp "+ Thêm thể loại"
   - Nhập tên và mô tả
   - Nhấp "Thêm"

## Tạo Build Production

\`\`\`bash
npm run build
npm run start
\`\`\`

## Khắc Phục Sự Cố

### Trang không tải
- Xóa cache trình duyệt (Ctrl+Shift+Delete)
- Khởi động lại dev server

### Lỗi xác thực
- Kiểm tra tài khoản demo
- Xóa localStorage (F12 > Storage > Clear All)

### Giao diện lỗi
- Đảm bảo CSS được tải đúng
- Rebuild dự án: \`npm run build\`

## Phát Triển Thêm

Để mở rộng hệ thống:

1. **Thêm cơ sở dữ liệu thực**
   - Tích hợp Supabase, MongoDB, hoặc PostgreSQL
   - Cập nhật API routes

2. **Xác thực thực sự**
   - Sử dụng NextAuth.js
   - Triển khai JWT tokens

3. **Email notifications**
   - Tích hợp SendGrid hoặc Mailgun
   - Gửi thông báo mượn/trả

4. **Báo cáo**
   - Xuất báo cáo PDF
   - Phân tích thống kê chi tiết

5. **Sao lưu dữ liệu**
   - Triển khai backup tự động
   - Bảo mật dữ liệu

## Hỗ Trợ

Nếu gặp vấn đề, vui lòng:
1. Kiểm tra README.md
2. Xem trang Help (/help)
3. Liên hệ admin
\`\`\`
