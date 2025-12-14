# Hướng dẫn chạy Migration

## 📋 Các trường đã thêm

### Bảng `nguoidung`
- **`cccd`** (VARCHAR 12): Số căn cước công dân (không bắt buộc)

### Bảng `benhnhan`
- **`quan_he_nguoi_lien_he`** (VARCHAR 50): Quan hệ của người liên hệ khẩn cấp với bệnh nhân (không bắt buộc)

## 🚀 Cách chạy Migration

### Cách 1: Chạy SQL trực tiếp trong MySQL

Mở MySQL Workbench hoặc phpMyAdmin và chạy các câu lệnh sau:

```sql
-- Thêm cột cccd vào bảng nguoidung
ALTER TABLE `nguoidung` 
ADD COLUMN `cccd` VARCHAR(12) NULL COMMENT 'Số căn cước công dân' AFTER `dia_chi`;

-- Thêm cột quan_he_nguoi_lien_he vào bảng benhnhan
ALTER TABLE `benhnhan` 
ADD COLUMN `quan_he_nguoi_lien_he` VARCHAR(50) NULL COMMENT 'Quan hệ của người liên hệ khẩn cấp với bệnh nhân' AFTER `sdt_lien_he_khan_cap`;
```

### Cách 2: Sử dụng Sequelize CLI (Nếu đã cài đặt)

```bash
# Di chuyển vào thư mục backend
cd backend

# Chạy migration
npx sequelize-cli db:migrate

# Nếu muốn rollback
npx sequelize-cli db:migrate:undo
```

## ✅ Kiểm tra sau khi chạy

```sql
-- Kiểm tra cấu trúc bảng nguoidung
DESCRIBE nguoidung;

-- Kiểm tra cấu trúc bảng benhnhan
DESCRIBE benhnhan;
```

Kết quả mong đợi:
- Bảng `nguoidung` có thêm cột `cccd`
- Bảng `benhnhan` có thêm cột `quan_he_nguoi_lien_he`

## 🔄 Luồng dữ liệu

Khi bệnh nhân đặt lịch, thông tin sẽ được lưu vào:

1. **Bảng `nguoidung`**:
   - `ho_ten` ← `benh_nhan_ho_ten`
   - `ngay_sinh` ← `benh_nhan_ngay_sinh`
   - `gioi_tinh` ← `benh_nhan_gioi_tinh`
   - `so_dien_thoai` ← `benh_nhan_so_dien_thoai`
   - `dia_chi` ← `benh_nhan_dia_chi`
   - `cccd` ← `benh_nhan_cccd` (mới)

2. **Bảng `benhnhan`**:
   - `bao_hiem_y_te` ← `benh_nhan_ma_bhyt`
   - `nguoi_lien_he_khan_cap` ← `nguoi_than_ho_ten`
   - `sdt_lien_he_khan_cap` ← `nguoi_than_so_dien_thoai`
   - `quan_he_nguoi_lien_he` ← `nguoi_than_quan_he` (mới)

3. **Bảng `datlich`**:
   - `ly_do_kham` ← `ly_do_kham`
   - (các trường khác như bác sĩ, ngày giờ, v.v.)
