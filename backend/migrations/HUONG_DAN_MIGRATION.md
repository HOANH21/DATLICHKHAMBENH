# 🚀 HƯỚNG DẪN CHẠY DATABASE MIGRATIONS - CẢI THIỆN HỆ THỐNG

## 📋 Tổng quan

File này hướng dẫn chạy các migrations để cải thiện database (không bao gồm migrations cũ).

## 📁 Danh sách Migrations mới

### **001-fix-race-condition-ma-dat-lich.sql** 🔴 CRITICAL
- **Mục đích**: Fix lỗi race condition khi tạo mã đặt lịch đồng thời
- **Ảnh hưởng**: Bảng `datlich`
- **Thời gian**: ~5 phút
- **Downtime**: KHÔNG (chạy online)

### **002-create-ngay-nghi-table.sql** ⚠️ HIGH
- **Mục đích**: Tạo bảng quản lý ngày nghỉ lễ
- **Ảnh hưởng**: Tạo bảng mới `ngay_nghi`
- **Thời gian**: ~2 phút
- **Downtime**: KHÔNG

### **003-seed-lich-lam-viec.sql** ⚠️ HIGH
- **Mục đích**: Tạo lịch làm việc cho tất cả bác sĩ
- **Ảnh hưởng**: Bảng `lichlamviec`
- **Thời gian**: ~10 phút
- **Downtime**: KHÔNG

### **004-add-improvements.sql** 🟡 MEDIUM
- **Mục đích**: Thêm các cột, indexes, constraints
- **Ảnh hưởng**: Nhiều bảng
- **Thời gian**: ~15 phút
- **Downtime**: CÓ

---

## 🔧 Yêu cầu

### 1. **Backup Database**
```powershell
cd backend
mysqldump -u root -p -P 3307 datlichkhambenh_bd > backup_$(Get-Date -Format "yyyyMMdd_HHmmss").sql
```

### 2. **Enable Event Scheduler**
```sql
SET GLOBAL event_scheduler = ON;
```

---

## 🚀 Cách chạy

### **Option 1: MySQL Workbench**
1. Mở MySQL Workbench → Connect database
2. File → Open SQL Script
3. Chọn file 001 → Execute
4. Lặp lại với 002, 003, 004

### **Option 2: Command Line**
```powershell
cd backend\migrations
mysql -u root -p -P 3307 datlichkhambenh_bd < 001-fix-race-condition-ma-dat-lich.sql
mysql -u root -p -P 3307 datlichkhambenh_bd < 002-create-ngay-nghi-table.sql
mysql -u root -p -P 3307 datlichkhambenh_bd < 003-seed-lich-lam-viec.sql
mysql -u root -p -P 3307 datlichkhambenh_bd < 004-add-improvements.sql
```

---

## ✅ Kiểm tra

```sql
-- 1. Check bảng mới
SELECT COUNT(*) FROM ngay_nghi; -- Expected: ~22
SELECT COUNT(*) FROM lichlamviec; -- Expected: ~7800

-- 2. Test functions
SELECT generate_ma_dat_lich();
SELECT is_holiday('2025-01-01'); -- Should return 1

-- 3. Test procedures
CALL validate_bac_si_availability(1, '2025-11-10', '10:00:00', @available, @error);
SELECT @available, @error;
```

---

## 📞 Hỗ trợ

Xem chi tiết trong **BAO_CAO_DATABASE_VALIDATION.md**

