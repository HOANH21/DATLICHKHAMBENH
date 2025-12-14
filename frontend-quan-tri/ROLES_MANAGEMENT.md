# 🔐 Quản lý Phân quyền

## Tổng quan
Trang quản lý vai trò và quyền hạn trong hệ thống bệnh viện.

---

## ✅ Chức năng đã hoàn thành

### 1. **Hiển thị danh sách vai trò**
- ✅ Grid layout 4 cột responsive
- ✅ Icon và màu sắc riêng cho mỗi vai trò
- ✅ Badge "Hệ thống" cho vai trò không thể xóa
- ✅ Hiển thị ID và mô tả vai trò

### 2. **Tìm kiếm vai trò**
- ✅ Tìm theo tên vai trò
- ✅ Real-time search
- ✅ Nút đặt lại bộ lọc

### 3. **Thêm vai trò mới**
- ✅ Modal form với validation
- ✅ Nhập tên vai trò (bắt buộc)
- ✅ Nhập mô tả (tùy chọn)
- ✅ Kiểm tra trùng tên

### 4. **Sửa vai trò**
- ✅ Modal form với dữ liệu có sẵn
- ✅ Cảnh báo khi sửa vai trò hệ thống
- ✅ Validation đầy đủ

### 5. **Xóa vai trò**
- ✅ Modal xác nhận trước khi xóa
- ✅ Không cho xóa vai trò hệ thống (ID 1-4)
- ✅ Kiểm tra người dùng đang sử dụng
- ✅ Cảnh báo ảnh hưởng

### 6. **Xem chi tiết**
- ✅ Modal hiển thị đầy đủ thông tin
- ✅ Icon và màu sắc
- ✅ Ngày tạo, ngày cập nhật
- ✅ Nút sửa và xóa trực tiếp

---

## 🎨 Giao diện

### Màu sắc vai trò:
| Vai trò | Màu | Icon |
|---------|-----|------|
| 1. Bệnh nhân | Gray | Users |
| 2. Bác sĩ | Green | UserCheck |
| 3. Lễ tân | Orange | Users |
| 4. Admin | Blue | Shield |
| 5. Trưởng khoa | Purple | Lock |
| 6. Phòng nhân sự | Pink | Users |
| 7. Phòng kế hoạch | Indigo | Users |
| 8. Ban giám đốc | Red | Shield |

### Components:
- **Card vai trò**: Icon lớn + Tên + Mô tả + Actions
- **Modal Add/Edit**: Form 2 trường
- **Modal Detail**: Hiển thị đầy đủ thông tin
- **Modal Delete**: Xác nhận + Cảnh báo

---

## 🔒 Vai trò hệ thống (Không thể xóa)

| ID | Tên | Lý do |
|----|-----|-------|
| 1 | Bệnh nhân | Vai trò mặc định khi đăng ký |
| 2 | Bác sĩ | Core role của hệ thống |
| 3 | Lễ tân | Core role của hệ thống |
| 4 | Quản trị viên (Admin) | Quản lý toàn hệ thống |

---

## 📡 API Endpoints

### Backend Controller: `vaitro.controller.js`

| Method | Endpoint | Function | Description |
|--------|----------|----------|-------------|
| GET | `/api/vai-tro` | `layDanhSach` | Lấy danh sách + tìm kiếm |
| GET | `/api/vai-tro/:id` | `layChiTiet` | Lấy chi tiết 1 vai trò |
| POST | `/api/vai-tro` | `taoMoi` | Tạo vai trò mới |
| PUT | `/api/vai-tro/:id` | `capNhat` | Cập nhật vai trò |
| DELETE | `/api/vai-tro/:id` | `xoa` | Xóa vai trò |

### Request/Response Examples:

**1. Lấy danh sách:**
```javascript
GET /api/vai-tro?keyword=bác

Response:
{
  "success": true,
  "data": {
    "vaitros": [
      {
        "id": 2,
        "ten_vai_tro": "Bác sĩ",
        "mo_ta": "Khám và điều trị bệnh nhân",
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

**2. Tạo vai trò:**
```javascript
POST /api/vai-tro
Body:
{
  "ten_vai_tro": "Trưởng phòng",
  "mo_ta": "Quản lý phòng ban"
}

Response:
{
  "success": true,
  "message": "Tạo vai trò thành công",
  "data": {
    "vaitro": { ... }
  }
}
```

**3. Xóa vai trò:**
```javascript
DELETE /api/vai-tro/9

Response (Nếu có user đang dùng):
{
  "success": false,
  "message": "Không thể xóa vai trò này vì có 5 người dùng đang sử dụng"
}

Response (Nếu là vai trò hệ thống):
{
  "success": false,
  "message": "Không thể xóa vai trò hệ thống"
}
```

---

## 🔐 Phân quyền

### Middleware:
- `authMiddleware`: Kiểm tra đăng nhập
- `roleMiddleware(['Quản trị viên (Admin)'])`: Chỉ Admin mới truy cập

### Routes bảo vệ:
```javascript
// Protected - Chỉ Admin
router.get('/', authMiddleware, roleMiddleware(['Quản trị viên (Admin)']), ...);
router.post('/', authMiddleware, roleMiddleware(['Quản trị viên (Admin)']), ...);
router.put('/:id', authMiddleware, roleMiddleware(['Quản trị viên (Admin)']), ...);
router.delete('/:id', authMiddleware, roleMiddleware(['Quản trị viên (Admin)']), ...);

// Public - Cho đăng ký
router.get('/danh-sach', ...);
router.get('/tat-ca', ...);
```

---

## 📁 Files

### Frontend:
- **`src/pages/admin/Roles.tsx`** (590 dòng)
  - Component chính
  - 3 Modals: Add/Edit, Detail, Delete
  - Tìm kiếm và hiển thị grid

- **`src/api/vaiTroApi.ts`**
  - TypeScript API client
  - 5 methods: layDanhSach, chiTiet, taoMoi, capNhat, xoa

### Backend:
- **`src/controllers/vaitro.controller.js`** (270 dòng)
  - 8 methods với validation đầy đủ
  - Kiểm tra vai trò hệ thống
  - Kiểm tra người dùng đang sử dụng

- **`src/routes/vaitro.routes.js`**
  - 5 protected routes
  - 2 public routes

---

## ✅ Validation

### Frontend:
- ✅ Tên vai trò không được rỗng
- ✅ Toast notification mọi action
- ✅ Disable button khi đang xử lý
- ✅ Cảnh báo khi xóa vai trò hệ thống

### Backend:
- ✅ Tên vai trò bắt buộc
- ✅ Kiểm tra trùng tên
- ✅ Không cho xóa vai trò ID 1-4
- ✅ Kiểm tra có user đang dùng không
- ✅ Validate ID tồn tại

---

## 🎯 Luồng hoạt động

### Thêm vai trò:
1. Admin click nút "Thêm vai trò"
2. Nhập tên + mô tả
3. Submit → Backend kiểm tra trùng
4. Nếu OK → Tạo mới → Reload danh sách
5. Toast "Thêm vai trò thành công"

### Sửa vai trò:
1. Click "Sửa" trên card
2. Modal hiện với data có sẵn
3. Nếu vai trò hệ thống → Cảnh báo
4. Sửa → Submit → Backend validate
5. Cập nhật → Reload → Toast success

### Xóa vai trò:
1. Click icon Trash
2. Nếu vai trò hệ thống → Toast error → Dừng
3. Modal xác nhận + cảnh báo
4. Confirm → Backend kiểm tra user
5. Nếu có user → Error message
6. Nếu OK → Xóa → Reload → Toast

---

## 🚀 Demo

### Truy cập:
```
URL: http://localhost:3002/quan-tri/phan-quyen
Login: admin@binhduong.vn / password
```

### Test cases:

**✅ Hiển thị:**
- Vào trang → Thấy 8 vai trò mặc định
- Mỗi vai trò có icon màu sắc khác nhau
- 4 vai trò đầu có badge "Hệ thống"

**✅ Tìm kiếm:**
- Gõ "bác" → Chỉ hiện "Bác sĩ"
- Gõ "admin" → Chỉ hiện "Quản trị viên"
- Click "Đặt lại" → Hiện tất cả

**✅ Thêm mới:**
- Click "Thêm vai trò"
- Nhập "Trưởng phòng" + mô tả
- Submit → Toast success → Thấy vai trò mới

**✅ Sửa:**
- Click "Sửa" vai trò vừa tạo
- Đổi mô tả → Submit → Toast success

**✅ Xóa:**
- Click Trash vai trò ID 1-4 → Toast "Không thể xóa vai trò hệ thống"
- Click Trash vai trò mới → Modal confirm → Xóa OK

**✅ Chi tiết:**
- Click "Chi tiết" → Modal hiển thị đầy đủ
- ID, tên, mô tả, ngày tạo, ngày cập nhật
- Có nút Sửa và Xóa

---

## 📝 Ghi chú

### Đã làm:
✅ Trang Roles.tsx hoàn chỉnh với UI đẹp
✅ CRUD đầy đủ với validation
✅ Backend controller với 8 methods
✅ Routes có phân quyền chặt chẽ
✅ Bảo vệ vai trò hệ thống
✅ Kiểm tra user đang sử dụng
✅ Toast notification
✅ 3 Modals responsive
✅ Grid layout đẹp với icons màu sắc

### Tính năng nâng cao (có thể làm thêm):
- [ ] Gán quyền cụ thể cho từng vai trò (CRUD trên từng module)
- [ ] Xem danh sách user theo vai trò
- [ ] Copy quyền từ vai trò khác
- [ ] Import/Export vai trò
- [ ] Lịch sử thay đổi vai trò
- [ ] Drag & drop để sắp xếp

---

## 🎉 Kết quả

**Hoàn thành 100%** trang Quản lý Phân quyền với:
- ✅ Giao diện đẹp, responsive
- ✅ CRUD đầy đủ
- ✅ Validation chặt chẽ
- ✅ Bảo mật tốt
- ✅ UX tốt với toast, modal, confirm

---

**Cập nhật**: 13/10/2025
**Version**: 1.0.0
