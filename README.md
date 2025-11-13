<!-- # Library Management System

Hệ thống quản lý thư viện toàn diện được xây dựng với Next.js 16 và React 19.

## Tính năng chính

### 👥 Người dọc (Reader)
- Tìm kiếm sách theo từ khóa, tiêu đề, tác giả, hoặc ISBN
- Lọc sách theo thể loại
- Xem chi tiết thông tin sách
- Quản lý phiếu mượn của mình
- Xem hồ sơ cá nhân và thẻ độc giả
- Nhận thông báo về phiếu mượn quá hạn

### 📚 Nhân viên thư viện (Librarian)
- Quản lý phiếu mượn sách
- Tạo và quản lý thẻ độc giả
- Xử lý trả sách
- Xem danh sách sách và tình trạng kho
- Bảng điều khiển theo dõi phiếu mượn hoạt động
- Cảnh báo phiếu mượn quá hạn

### ⚙️ Admin
- Quản lý sách (thêm, sửa, xóa)
- Quản lý thể loại sách
- Quản lý nhân viên (thêm, sửa, xóa, cấp quyền)
- Quản lý người đọc
- Thống kê tổng quan
- Bảng điều khiển quản trị

## Cấu trúc thư mục

\`\`\`
├── app/
│   ├── page.tsx              # Trang đăng nhập
│   ├── admin/                # Giao diện Admin
│   │   ├── page.tsx
│   │   ├── books/
│   │   ├── categories/
│   │   ├── staff/
│   │   └── readers/
│   ├── librarian/            # Giao diện nhân viên
│   │   ├── page.tsx
│   │   ├── loans/
│   │   ├── cards/
│   │   ├── books/
│   │   └── returns/
│   ├── reader/               # Cổng độc giả
│   │   ├── page.tsx
│   │   ├── my-loans/
│   │   └── my-profile/
│   └── api/                  # API routes
├── components/
│   ├── login-form.tsx
│   ├── admin/sidebar.tsx
│   ├── librarian/sidebar.tsx
│   ├── reader/
│   │   ├── navbar.tsx
│   │   └── book-card.tsx
├── lib/
│   ├── types.ts              # TypeScript types
│   ├── auth.ts               # Authentication logic
│   ├── mock-data.ts          # Mock data
│   └── storage.ts            # Local storage
└── public/
\`\`\`

## Tài khoản Demo

### Admin
- Email: `admin@library.com`
- Password: `admin123`

### Librarian
- Email: `librarian@library.com`
- Password: `lib123`

### Reader
- Email: `reader@library.com`
- Password: `reader123`

## Công nghệ sử dụng

- **Framework**: Next.js 16
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **Type Checking**: TypeScript
- **State Management**: React Hooks

## Chạy ứng dụng

\`\`\`bash
npm install
npm run dev
\`\`\`

Truy cập http://localhost:3000 để mở ứng dụng.

## Tính năng nâng cao có thể thêm

- Quản lý đặt sách trước
- Lịch sử mượn sách
- Đánh giá và bình luận sách
- Xuất báo cáo
- Nhập/xuất dữ liệu
- Tích hợp gửi email
- Quản lý phí phạt
- Thống kê chi tiết

## Lưu ý

Ứng dụng này sử dụng dữ liệu mock lưu trữ trong bộ nhớ. Trong môi trường production, bạn cần:
- Kết nối với cơ sở dữ liệu thực
- Triển khai xác thực thực sự
- Thêm bảo mật và xác thực
- Thiết lập các biến môi trường -->
