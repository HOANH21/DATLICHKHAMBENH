# 🔄 CRONJOB - KHÁM ĐỊNH KỲ TỰ ĐỘNG

## 📋 Tổng quan

Hệ thống có 2 cronjob tự động xử lý khám định kỳ:

### 1. **Tạo lịch hẹn định kỳ tự động**
- **Thời gian chạy:** Mỗi ngày lúc 00:00 (nửa đêm)
- **Chức năng:** 
  - Tìm các chương trình khám định kỳ đang hoạt động
  - Tự động tạo lịch hẹn cho 7 ngày tới
  - Cập nhật ngày khám tiếp theo
  - Gửi email thông báo cho bệnh nhân

### 2. **Gửi thông báo nhắc lịch**
- **Thời gian chạy:** Mỗi ngày lúc 08:00 sáng
- **Chức năng:**
  - Tìm lịch hẹn định kỳ trong 3 ngày tới
  - Gửi email nhắc nhở cho bệnh nhân
  - Hiển thị đếm ngược số ngày còn lại

---

## 🚀 Cài đặt

### Bước 1: Cài đặt dependencies
```bash
cd backend
npm install node-cron
```

### Bước 2: Khởi động server
```bash
node src/app.js
```

Cronjob sẽ tự động khởi động cùng server. Bạn sẽ thấy thông báo:
```
🔄 Khởi động Cronjobs...
   ✓ Cronjob "Tạo lịch hẹn định kỳ" đã kích hoạt (chạy mỗi ngày 00:00)
   ✓ Cronjob "Gửi thông báo nhắc lịch" đã kích hoạt (chạy mỗi ngày 08:00)
```

---

## 🧪 Test thủ công (Admin)

### API 1: Chạy cronjob tạo lịch hẹn
```http
POST http://localhost:5000/api/kham-dinh-ky/admin/chay-cronjob-tao-lich
Authorization: Bearer <admin_token>
```

**Response:**
```json
{
  "success": true,
  "message": "Đã chạy cronjob tạo lịch hẹn định kỳ thành công. Kiểm tra console log."
}
```

### API 2: Chạy cronjob gửi thông báo
```http
POST http://localhost:5000/api/kham-dinh-ky/admin/chay-cronjob-nhac-lich
Authorization: Bearer <admin_token>
```

**Response:**
```json
{
  "success": true,
  "message": "Đã chạy cronjob gửi thông báo thành công. Kiểm tra console log và email."
}
```

---

## 📊 Log Console

### Log cronjob tạo lịch hẹn:
```
🔄 ==================== CRONJOB: TẠO LỊCH HẸN ĐỊNH KỲ ====================
⏰ Thời gian chạy: 16/11/2025, 00:00:00
📋 Tìm thấy 3 chương trình cần tạo lịch hẹn
   ✅ Tạo lịch hẹn: DL1234567 - Nguyễn Văn An - 20/11/2025
   📧 Đã gửi email nhắc lịch đến an.nguyen@gmail.com
   ✅ Tạo lịch hẹn: DL1234568 - Trần Thị Bích - 22/11/2025
   📧 Đã gửi email nhắc lịch đến bich.tran@gmail.com
   ⏭️  Bỏ qua: Lịch đã tồn tại (ID: 45, Mã: DL1234569)

📊 KẾT QUẢ:
   ✅ Thành công: 2 lịch hẹn
   ❌ Lỗi: 0 lịch hẹn
==================== KẾT THÚC CRONJOB ====================
```

### Log cronjob gửi thông báo:
```
📧 ==================== CRONJOB: GỬI THÔNG BÁO NHẮC LỊCH ====================
⏰ Thời gian chạy: 16/11/2025, 08:00:00
📋 Tìm thấy 5 lịch hẹn cần nhắc
   ✅ Gửi email đến an.nguyen@gmail.com (Mã: DL1234567)
   ✅ Gửi email đến bich.tran@gmail.com (Mã: DL1234568)
   ...

📊 Đã gửi 5 email nhắc lịch
==================== KẾT THÚC CRONJOB ====================
```

---

## 🔍 Kiểm tra trong Database

### Xem chương trình khám định kỳ:
```sql
SELECT 
    id, loai_kham_dinh_ky, chu_ky, 
    ngay_bat_dau, ngay_kham_tiep_theo,
    so_lan_da_kham, trang_thai
FROM khamdinhky 
WHERE trang_thai = 'Đang hoạt động'
ORDER BY ngay_kham_tiep_theo;
```

### Xem lịch hẹn định kỳ được tạo tự động:
```sql
SELECT 
    ma_dat_lich, ngay_kham, gio_kham,
    trang_thai, loai_lich_kham,
    kham_dinh_ky_id, ghi_chu
FROM datlich 
WHERE loai_lich_kham = 'Khám định kỳ'
ORDER BY ngay_kham DESC
LIMIT 10;
```

---

## ⚙️ Cấu hình

### Thay đổi thời gian chạy cronjob

**File:** `backend/src/cron/khamDinhKyCron.js`

```javascript
// Tạo lịch hẹn: Chạy lúc 00:00 mỗi ngày
const taoLichHenDinhKyTuDong = cron.schedule('0 0 * * *', async () => {
    // '0 0 * * *' = phút 0, giờ 0, mỗi ngày
    // Có thể đổi thành:
    // '0 8 * * *' = 08:00 mỗi ngày
    // '0 */6 * * *' = Mỗi 6 giờ
    // '0 0 * * 1' = 00:00 mỗi thứ 2
});

// Gửi thông báo: Chạy lúc 08:00 mỗi ngày
const guiThongBaoNhacLich = cron.schedule('0 8 * * *', async () => {
    // '0 8 * * *' = 08:00 mỗi ngày
});
```

### Thay đổi khoảng thời gian kiểm tra

```javascript
// Tìm lịch hẹn trong 7 ngày tới
const next7Days = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

// Đổi thành 3 ngày:
const next3Days = new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000);

// Đổi thành 14 ngày:
const next14Days = new Date(today.getTime() + 14 * 24 * 60 * 60 * 1000);
```

---

## 🐛 Troubleshooting

### Cronjob không chạy?
1. Kiểm tra server đã khởi động: `node src/app.js`
2. Xem console log có thông báo cronjob khởi động không
3. Kiểm tra thời gian hệ thống: `date` (Linux) hoặc `Get-Date` (Windows)

### Không gửi được email?
1. Kiểm tra `.env`:
   ```
   MAIL_HOST=smtp.gmail.com
   MAIL_PORT=587
   MAIL_USER=your-email@gmail.com
   MAIL_PASSWORD=your-app-password
   ```
2. Kiểm tra Gmail App Password đã tạo chưa
3. Xem console log có lỗi email không

### Lịch hẹn không được tạo?
1. Kiểm tra `khamdinhky.trang_thai` = 'Đang hoạt động'
2. Kiểm tra `ngay_kham_tiep_theo` có trong khoảng thời gian không
3. Xem console log có lỗi database không

---

## 📚 Tham khảo

- **node-cron**: https://github.com/node-cron/node-cron
- **Cron format**: https://crontab.guru/
- **Nodemailer**: https://nodemailer.com/

---

## ✅ Checklist triển khai

- [x] Cài đặt node-cron
- [x] Tạo file cronjob
- [x] Tích hợp vào app.js
- [x] Test API admin
- [x] Kiểm tra email gửi thành công
- [x] Monitor log console
- [ ] Triển khai production (PM2 hoặc Docker)

---

**Lưu ý quan trọng:** Khi deploy production, nên dùng PM2 hoặc Docker để đảm bảo cronjob luôn chạy kể cả khi server restart!
