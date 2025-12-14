# HỆ THỐNG ĐẶT LỊCH KHÁM BỆNH - BỆNH VIỆN BÌNH DƯƠNG

## 📋 GIỚI THIỆU DỰ ÁN

Hệ thống quản lý đặt lịch khám bệnh trực tuyến cho Bệnh viện Bình Dương, được xây dựng với công nghệ hiện đại:
- **Backend**: Node.js + Express + Sequelize + MySQL
- **Frontend Bệnh nhân**: React + TypeScript + Vite
- **Frontend Quản trị**: React + TypeScript + Vite (dành cho admin, bác sĩ, lễ tân, quản lý)

## 🎯 CHỨC NĂNG CHÍNH

### I. Nhóm chức năng bắt buộc

#### 1. Xác thực hệ thống
- ✅ Đăng nhập (tất cả vai trò)
- ✅ Đăng ký tài khoản (chỉ bệnh nhân, vai trò khác do Admin tạo)
- ✅ Đăng xuất
- ✅ Quên/đổi mật khẩu
- ✅ Xác thực email

#### 2. Quản lý người dùng (Admin)
- Thêm/sửa/xóa người dùng
- Phân quyền vai trò
- Tìm kiếm, lọc người dùng

#### 3. Quản lý chuyên khoa (Quản lý)
- Thêm/sửa/xóa chuyên khoa
- Gán dịch vụ cho chuyên khoa

#### 4. Quản lý phòng khám (Quản lý)
- Thêm/sửa/xóa phòng khám
- Gán bác sĩ cho phòng khám

#### 5. Quản lý dịch vụ (Quản lý)
- Thêm/sửa/xóa dịch vụ
- Gán giá dịch vụ
- Gán dịch vụ cho chuyên khoa

#### 6. Quản lý bác sĩ (Quản lý)
- Thêm/sửa/xóa bác sĩ
- Gán chuyên khoa cho bác sĩ
- Gán phòng khám cho bác sĩ

#### 7. Quản lý lịch khám (Lễ tân)
- Xem danh sách lịch khám
- Duyệt/hủy lịch khám
- Tìm kiếm, lọc lịch khám

#### 8. Quản lý báo cáo thống kê (Kế toán)
- Xem báo cáo doanh thu
- Xem báo cáo số lượng khám
- Xem báo cáo sử dụng dịch vụ

#### 9. Quản lý hóa đơn, doanh thu (Lễ tân)
- Xem danh sách hóa đơn
- Xác nhận thanh toán
- Xuất hóa đơn

#### 10. Đặt lịch khám (Bệnh nhân)
- Chọn chuyên khoa, dịch vụ, bác sĩ, thời gian
- Xác nhận đặt lịch
- Nhận thông báo đặt lịch thành công (email)

#### 11. Quản lý lịch sử đặt lịch (Bệnh nhân)
- Xem lịch sử đặt lịch
- Hủy lịch khám

#### 12. Quản lý hồ sơ bệnh án
- Xem hồ sơ bệnh án (Bệnh nhân)
- Ghi nhận phiếu khám, cập nhật hồ sơ (Bác sĩ)

#### 13. Thanh toán dịch vụ
- Xem hóa đơn (Bệnh nhân, Lễ tân)
- Thực hiện thanh toán (Bệnh nhân, Lễ tân)

#### 14. Quản lý tài khoản cá nhân
- Xem và cập nhật thông tin cá nhân
- Đổi mật khẩu

#### 15. Thông báo - nhắc lịch
- Gửi thông báo đặt lịch/hủy lịch (Bệnh nhân)
- Nhắc lịch khám qua email (Bệnh nhân)

## 🏗️ CẤU TRÚC DỰ ÁN

```
DatLichKhamBD/
│
├── datlichkhambenh_bd.sql       # Database SQL
│
├── backend/                      # Node.js Backend API
│   ├── src/
│   │   ├── app.js               # Entry point
│   │   ├── config/
│   │   │   └── db.js            # Cấu hình database
│   │   ├── models/              # Sequelize models
│   │   │   ├── index.js         # Định nghĩa quan hệ
│   │   │   ├── NguoiDung.js
│   │   │   ├── VaiTro.js
│   │   │   ├── BacSi.js
│   │   │   ├── BenhNhan.js
│   │   │   ├── ChuyenKhoa.js
│   │   │   ├── DichVu.js
│   │   │   ├── DatLich.js
│   │   │   ├── HoSoBenhAn.js
│   │   │   ├── ThanhToan.js
│   │   │   ├── PhongKham.js
│   │   │   ├── LichLamViec.js
│   │   │   ├── DanhGia.js
│   │   │   ├── ThongBao.js
│   │   │   └── LichSu.js
│   │   ├── routes/              # API routes
│   │   │   ├── auth.routes.js
│   │   │   ├── datlich.routes.js
│   │   │   ├── nguoidung.routes.js
│   │   │   └── ...
│   │   ├── controllers/         # Business logic
│   │   │   ├── auth.controller.js
│   │   │   ├── datlich.controller.js
│   │   │   └── ...
│   │   ├── middlewares/         # Authentication & Authorization
│   │   │   ├── auth.middleware.js
│   │   │   └── role.middleware.js
│   │   └── utils/               # Helper functions
│   │       ├── sendMail.js
│   │       └── generateCode.js
│   ├── package.json
│   └── .env.example
│
├── frontend-benh-nhan/          # React Frontend cho Bệnh nhân
│   ├── src/
│   │   ├── api/                 # API services
│   │   │   ├── axiosClient.ts
│   │   │   ├── authApi.ts
│   │   │   ├── appointmentApi.ts
│   │   │   ├── bacSiApi.ts
│   │   │   └── ...
│   │   ├── components/          # Shared components
│   │   │   └── layouts/
│   │   │       ├── MainLayout.tsx
│   │   │       └── AuthLayout.tsx
│   │   ├── context/             # React Context
│   │   │   └── AuthContext.tsx
│   │   ├── pages/               # Page components
│   │   │   ├── auth/
│   │   │   │   ├── Login.tsx
│   │   │   │   ├── Register.tsx
│   │   │   │   └── ForgotPassword.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── DatLichKham.tsx
│   │   │   ├── LichSuDatLich.tsx
│   │   │   ├── HoSoBenhAn.tsx
│   │   │   ├── ThanhToan.tsx
│   │   │   └── ThongTinCaNhan.tsx
│   │   ├── router/              # Routing configuration
│   │   │   ├── routes.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── styles/
│   │   │   └── global.css
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
└── frontend-quan-tri/           # React Frontend cho Quản trị
    ├── src/
    │   ├── pages/
    │   │   ├── admin/           # Admin pages
    │   │   ├── doctor/          # Bác sĩ pages
    │   │   ├── reception/       # Lễ tân pages
    │   │   ├── manager/         # Quản lý pages
    │   │   └── accountant/      # Kế toán pages
    │   └── ...
    └── ...
```

## 🚀 HƯỚNG DẪN CÀI ĐẶT

### Yêu cầu hệ thống
- Node.js >= 16.x
- MySQL >= 5.7
- npm hoặc yarn

### 1. Cài đặt Database

```powershell
# Import database
mysql -u root -p < datlichkhambenh_bd.sql
```

### 2. Cài đặt Backend

```powershell
cd backend

# Cài đặt dependencies
npm install

# Tạo file .env từ .env.example
copy .env.example .env

# Chỉnh sửa thông tin trong file .env
# - DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD
# - JWT_SECRET
# - MAIL_USER, MAIL_PASSWORD

# Chạy server
npm run dev
```

Backend sẽ chạy tại: `http://localhost:5000`

### 3. Cài đặt Frontend Bệnh nhân

```powershell
cd frontend-benh-nhan

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

Frontend bệnh nhân sẽ chạy tại: `http://localhost:3000`

### 4. Cài đặt Frontend Quản trị

```powershell
cd frontend-quan-tri

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev
```

Frontend quản trị sẽ chạy tại: `http://localhost:3001`

## 📡 API ENDPOINTS

### Authentication
- `POST /api/auth/dang-ky` - Đăng ký tài khoản
- `POST /api/auth/dang-nhap` - Đăng nhập
- `POST /api/auth/xac-thuc-email` - Xác thực email
- `POST /api/auth/quen-mat-khau` - Quên mật khẩu
- `POST /api/auth/doi-mat-khau` - Đổi mật khẩu

### Đặt lịch (Bệnh nhân)
- `POST /api/dat-lich` - Đặt lịch mới
- `GET /api/dat-lich/lich-su` - Xem lịch sử
- `PUT /api/dat-lich/:id/huy` - Hủy lịch

### Quản lý đặt lịch (Lễ tân, Admin)
- `GET /api/dat-lich` - Danh sách tất cả đặt lịch
- `PUT /api/dat-lich/:id/xac-nhan` - Xác nhận/Duyệt lịch

## 👥 VAI TRÒ NGƯỜI DÙNG

| STT | Vai trò | Mô tả |
|-----|---------|-------|
| 1 | **Bệnh nhân** | Đăng ký, đăng nhập, đặt lịch khám, xem hồ sơ, thanh toán |
| 2 | **Bác sĩ** | Xem lịch làm việc, ghi nhận phiếu khám, kê toa |
| 3 | **Lễ tân** | Tiếp nhận, duyệt lịch, hỗ trợ thanh toán, xuất hóa đơn |
| 4 | **Quản trị viên** | Quản lý toàn bộ hệ thống, người dùng, phân quyền |
| 5 | **Trưởng khoa** | Quản lý bác sĩ, chuyên khoa trong phạm vi khoa |
| 6 | **Phòng nhân sự** | Quản lý thông tin nhân sự, phân công ca |
| 7 | **Phòng kế hoạch** | Quản lý dịch vụ, phòng khám, giá khám |
| 8 | **Ban giám đốc** | Theo dõi báo cáo tổng hợp, doanh thu |

## 🔐 PHÂN QUYỀN

### Giao diện riêng biệt:
- **Frontend Bệnh nhân** (`frontend-benh-nhan`): Chỉ dành cho bệnh nhân
- **Frontend Quản trị** (`frontend-quan-tri`): Dành cho tất cả vai trò khác (Admin, Bác sĩ, Lễ tân, Quản lý, Kế toán, Ban giám đốc)

### Middleware phân quyền:
- `verifyToken`: Xác thực token JWT
- `checkRole(...roles)`: Kiểm tra vai trò được phép
- `checkBenhNhan`: Kiểm tra quyền bệnh nhân
- `checkBacSi`: Kiểm tra quyền bác sĩ

## 📧 TÍNH NĂNG EMAIL

- Xác thực email khi đăng ký
- Thông báo đặt lịch thành công
- Nhắc lịch khám trước ngày khám
- Thông báo hủy lịch
- Quên mật khẩu

## 🛠️ CÔNG NGHỆ SỬ DỤNG

### Backend
- **Express.js** - Web framework
- **Sequelize** - ORM cho MySQL
- **JWT** - Authentication
- **Bcrypt** - Mã hóa mật khẩu
- **Nodemailer** - Gửi email
- **Express-validator** - Validation

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Routing
- **Axios** - HTTP client
- **React Query** - Server state management
- **Zustand** - Client state management
- **TailwindCSS** - CSS framework
- **React Hook Form** - Form handling
- **React Toastify** - Notifications

## 📝 LƯU Ý

### Tính năng đã hoàn thành:
✅ Cấu trúc dự án đầy đủ
✅ Database schema
✅ Backend API cơ bản (Auth, Đặt lịch)
✅ Frontend layout và routing
✅ Authentication flow
✅ Protected routes

### Tính năng cần phát triển tiếp:
- [ ] Hoàn thiện tất cả API endpoints
- [ ] Implement tất cả trang frontend
- [ ] Upload và quản lý file/hình ảnh
- [ ] Tích hợp thanh toán online
- [ ] Thống kê và báo cáo chi tiết
- [ ] Real-time notifications
- [ ] Chat tư vấn trực tuyến
- [ ] Export PDF hóa đơn, đơn thuốc

## 👨‍💻 TÁC GIẢ

- **Tên**: Huỳnh Hữu Hoành
- **Email**: hoanh@gmail.com
- **Dự án**: Hệ thống đặt lịch khám bệnh - Bệnh viện Bình Dương

## 📄 GIẤY PHÉP

MIT License - Tự do sử dụng cho mục đích học tập và thương mại.

---

**Lưu ý**: Đây là phiên bản cơ bản của hệ thống. Bạn cần phát triển thêm các controller, API và giao diện để hoàn thiện đầy đủ các chức năng theo yêu cầu.
