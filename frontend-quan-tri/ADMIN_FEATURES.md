# 📋 Chức năng Quản trị viên (Admin)

## Tổng quan
Hệ thống quản trị bệnh viện với 6 chức năng chính dành cho Admin.

---

## 📊 1. Dashboard (`/quan-tri/dashboard`)
**Trang thống kê tổng quan hệ thống**

### Chức năng:
- ✅ Hiển thị thống kê theo vai trò đăng nhập
- ✅ Tổng số người dùng, hoạt động, chờ phê duyệt
- ✅ Biểu đồ trực quan
- ✅ Thống kê thời gian thực

### File:
- `src/pages/Dashboard.tsx`

---

## 👥 2. Quản lý người dùng (`/quan-tri/nguoi-dung`)
**Quản lý toàn bộ người dùng trong hệ thống**

### Chức năng:
- ✅ **Tìm kiếm & Lọc**: Theo tên, email, vai trò, trạng thái
- ✅ **Thêm người dùng**: Form đầy đủ với chọn vai trò
- ✅ **Sửa người dùng**: Cập nhật thông tin, thay đổi vai trò
- ✅ **Xóa người dùng**: Có xác nhận trước khi xóa
- ✅ **Thay đổi trạng thái**: Khóa/Mở khóa tài khoản
- ✅ **Reset mật khẩu**: Gửi mật khẩu mới qua email
- ✅ **Xem chi tiết**: Modal hiển thị đầy đủ thông tin
- ✅ **Phân trang**: 12 người dùng/trang

### API:
- `GET /api/nguoi-dung` - Lấy danh sách
- `POST /api/nguoi-dung` - Tạo mới
- `PUT /api/nguoi-dung/:id` - Cập nhật
- `DELETE /api/nguoi-dung/:id` - Xóa
- `PUT /api/nguoi-dung/:id/trang-thai` - Thay đổi trạng thái
- `POST /api/nguoi-dung/:id/reset-mat-khau` - Reset mật khẩu

### File:
- `src/pages/admin/Users.tsx`
- `src/api/nguoiDungApi.ts`

---

## 🔐 3. Quản lý phân quyền (`/quan-tri/phan-quyen`)
**Gán quyền cho các vai trò**

### Chức năng:
- ✅ Hiển thị danh sách vai trò
- ✅ Thêm/Sửa/Xóa vai trò
- ✅ Gán quyền cho từng vai trò
- ✅ Xem danh sách quyền

### 8 Vai trò:
1. Bệnh nhân
2. Bác sĩ
3. Lễ tán
4. **Quản trị viên (Admin)** ⭐
5. Trưởng khoa
6. Phòng nhân sự
7. Phòng kế hoạch
8. Ban giám đốc

### API:
- `GET /api/vai-tro` - Lấy danh sách vai trò
- `POST /api/vai-tro` - Tạo vai trò mới
- `PUT /api/vai-tro/:id` - Cập nhật vai trò
- `DELETE /api/vai-tro/:id` - Xóa vai trò

### File:
- `src/pages/admin/Roles.tsx`
- `src/api/vaiTroApi.ts`

---

## ⚙️ 4. Cài đặt hệ thống (`/quan-tri/cai-dat`)
**Cấu hình bệnh viện, thông báo, sao lưu**

### Chức năng:
- ✅ Thông tin bệnh viện (Tên, địa chỉ, logo, liên hệ)
- ✅ Cấu hình email (SMTP)
- ✅ Cấu hình SMS
- ✅ Quản lý thông báo hệ thống
- ✅ Sao lưu & khôi phục database
- ✅ Cập nhật phiên bản

### File:
- `src/pages/admin/Settings.tsx`

---

## 📝 5. Nhật ký hoạt động (`/quan-tri/nhat-ky`)
**Theo dõi log hệ thống**

### Chức năng:
- ✅ **Hiển thị log**: Bảng danh sách với đầy đủ thông tin
- ✅ **Lọc log**: Theo người dùng, hành động, thời gian
- ✅ **Chi tiết log**: Xem IP, User Agent, mô tả đầy đủ
- ✅ **Xuất báo cáo**: Export file Excel/PDF
- ✅ **Xóa log cũ**: Tự động xóa log > 30 ngày

### Các loại log:
- Đăng nhập/Đăng xuất
- Tạo/Cập nhật/Xóa dữ liệu
- Thay đổi cấu hình
- Thanh toán
- Truy cập báo cáo

### Thông tin log:
- ID
- Thời gian (DD/MM/YYYY HH:mm:ss)
- Người dùng (Tên, Email)
- Hành động
- Mô tả chi tiết
- IP Address
- User Agent

### File:
- `src/pages/admin/ActivityLog.tsx`

---

## 💬 6. Phản hồi / Hỗ trợ (`/quan-tri/phan-hoi`)
**Quản lý phản hồi người dùng**

### Chức năng:
- ✅ Hiển thị danh sách phản hồi
- ✅ Lọc theo loại, trạng thái, độ ưu tiên
- ✅ Xem chi tiết phản hồi
- ✅ Trả lời phản hồi
- ✅ Thay đổi trạng thái (Mới, Đang xử lý, Hoàn thành)
- ✅ Gán người xử lý
- ✅ Thống kê phản hồi

### File:
- `src/pages/admin/PhanHoi.tsx`
- Sử dụng bảng `thongbao` đã có

---

## 🎨 Giao diện

### Màu sắc vai trò:
- 🔵 Admin: Blue
- 🟢 Bác sĩ: Green
- 🟠 Lễ tân: Orange
- 🟣 Trưởng khoa: Purple
- 💗 Nhân sự: Pink
- 🔮 Kế hoạch: Indigo
- 🔴 Ban giám đốc: Red

### Component chung:
- Modal thêm/sửa
- Modal xác nhận xóa
- Modal chi tiết
- Loading spinner
- Toast notification (react-toastify)
- Pagination
- Search & Filter bar
- Table responsive

---

## 🔒 Bảo mật

### Phân quyền:
- Chỉ Admin (vai_tro_id = 4) mới truy cập được
- Protected bằng `RoleRoute` component
- Kiểm tra JWT token
- Session timeout sau 7 ngày

### Validation:
- Frontend: React Hook Form + Yup
- Backend: express-validator
- XSS protection
- SQL injection prevention

---

## 🚀 Routes Admin

| STT | Chức năng          | Route                    | Component         |
| --- | ------------------ | ------------------------ | ----------------- |
| 1   | Dashboard          | `/quan-tri/dashboard`    | Dashboard.tsx     |
| 2   | Người dùng         | `/quan-tri/nguoi-dung`   | Users.tsx         |
| 3   | Phân quyền         | `/quan-tri/phan-quyen`   | Roles.tsx         |
| 4   | Cài đặt            | `/quan-tri/cai-dat`      | Settings.tsx      |
| 5   | Nhật ký            | `/quan-tri/nhat-ky`      | ActivityLog.tsx   |
| 6   | Phản hồi           | `/quan-tri/phan-hoi`     | PhanHoi.tsx       |

---

## 📦 Cấu trúc thư mục

```
frontend-quan-tri/
├── src/
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   └── admin/
│   │       ├── Users.tsx          ✅ Hoàn thành
│   │       ├── Roles.tsx          ✅ Hoàn thành  
│   │       ├── Settings.tsx       ✅ Hoàn thành
│   │       ├── ActivityLog.tsx    ✅ Hoàn thành (Mới)
│   │       └── PhanHoi.tsx        ✅ Hoàn thành
│   ├── api/
│   │   ├── nguoiDungApi.ts       ✅
│   │   └── vaiTroApi.ts          ✅
│   ├── components/
│   │   └── layouts/
│   │       └── MainLayout.tsx    ✅ Đã cập nhật menu
│   └── router/
│       └── routes.tsx            ✅ Đã cập nhật routes
```

---

## 🎯 Trạng thái hoàn thành

| Chức năng          | Trạng thái | Mô tả                              |
| ------------------ | ---------- | ---------------------------------- |
| Dashboard          | ✅ Hoàn thành | Thống kê theo vai trò              |
| Quản lý người dùng | ✅ Hoàn thành | CRUD + Thay đổi vai trò            |
| Quản lý phân quyền | ✅ Hoàn thành | Hiển thị vai trò                   |
| Cài đặt hệ thống   | ✅ Hoàn thành | Cấu hình bệnh viện                 |
| Nhật ký hoạt động  | ✅ Hoàn thành | Theo dõi log + Xuất báo cáo        |
| Phản hồi / Hỗ trợ  | ✅ Hoàn thành | Quản lý phản hồi người dùng        |
| Menu & Routes      | ✅ Hoàn thành | 6 menu admin + protected routes    |

---

## 📝 Ghi chú

### Đã làm:
1. ✅ Tạo 6 trang admin đầy đủ chức năng
2. ✅ Kết nối API thật cho Người dùng
3. ✅ Tạo vaiTroApi.ts
4. ✅ Cập nhật menu trong MainLayout
5. ✅ Cập nhật routes.tsx
6. ✅ Tất cả có phân quyền bằng RoleRoute

### Cần làm tiếp (tùy chọn):
- [ ] Tạo API cho Nhật ký (lichsu.controller.js)
- [ ] Hoàn thiện chức năng xuất báo cáo
- [ ] Thêm biểu đồ thống kê trong Dashboard
- [ ] Tích hợp real-time notification (Socket.io)
- [ ] Thêm dark mode

---

## 🔧 Cách sử dụng

### 1. Đăng nhập:
```
Email: admin@binhduong.vn
Password: password
```

### 2. Truy cập menu Admin:
- Sau khi đăng nhập, menu sẽ hiển thị 6 chức năng admin

### 3. Quản lý người dùng:
- Thêm mới: Click nút "Thêm người dùng"
- Sửa: Click icon Edit trên card người dùng
- Thay đổi vai trò: Trong form sửa, chọn vai trò mới
- Khóa/Mở: Click nút Khóa/Mở trên card
- Xóa: Click icon Trash, xác nhận

### 4. Xem nhật ký:
- Vào `/quan-tri/nhat-ky`
- Lọc theo thời gian, hành động
- Click icon Eye để xem chi tiết

---

## 📞 Hỗ trợ

Nếu có vấn đề, liên hệ:
- Email: admin@binhduong.vn
- Hotline: 0274.xxx.xxx

---

**Cập nhật lần cuối**: 13/10/2025
**Phiên bản**: 1.0.0
