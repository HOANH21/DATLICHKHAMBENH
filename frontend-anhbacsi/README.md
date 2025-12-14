# Frontend Upload Ảnh Bác Sĩ

Trang web đơn giản để upload ảnh đại diện cho bác sĩ.

## 🚀 Cách sử dụng

### 1. Mở file trong trình duyệt:
```
file:///D:/huuhoanh/DatLichKhamBD/frontend-anhbacsi/index.html
```

Hoặc:
- Click đúp vào file `index.html`
- Kéo thả vào trình duyệt

### 2. Các bước upload:

1. **Chọn bác sĩ** từ danh sách bên trái
2. **Chọn ảnh** (click hoặc kéo thả)
3. **Click "Upload Ảnh"** để lưu vào database

## ✨ Tính năng

- ✅ Không cần đăng nhập
- ✅ Danh sách bác sĩ với ảnh hiện tại
- ✅ Tìm kiếm theo tên/mã bác sĩ
- ✅ Drag & drop upload
- ✅ Xem trước ảnh
- ✅ Kiểm tra định dạng (JPG, PNG, GIF)
- ✅ Kiểm tra dung lượng (max 5MB)
- ✅ Lưu vào database tự động
- ✅ Cập nhật danh sách ngay lập tức

## 📋 Yêu cầu ảnh

- **Định dạng:** JPG, PNG, GIF
- **Dung lượng:** Tối đa 5MB
- **Khuyến nghị:** Ảnh vuông, rõ nét

## 🔌 API Backend

Endpoint: `POST /api/bac-si/:id/upload-anh`

Ảnh sẽ được lưu vào:
- **Folder:** `backend/uploads/bacsi/`
- **Database:** Trường `anh_dai_dien` trong bảng `bacsi`

## 🎨 Giao diện

- Responsive design
- Gradient background đẹp
- Animation mượt mà
- Dễ sử dụng

## 📝 Lưu ý

- Backend phải đang chạy ở `http://localhost:5000`
- Không cần authentication
- API endpoint là public
