# Hướng dẫn tạo bảng kham_xin_viec

## Cách 1: Chạy trực tiếp SQL trong phpMyAdmin hoặc MySQL Workbench

Mở file `create-kham-xin-viec-table.sql` và chạy toàn bộ SQL.

## Cách 2: Chạy từ command line

```bash
# Thay đổi username/password nếu cần
mysql -u root -p datlichkhambenh_bd < create-kham-xin-viec-table.sql
```

## Sau khi tạo bảng

Kiểm tra bảng đã được tạo:

```sql
SHOW TABLES LIKE 'kham_xin_viec';
DESCRIBE kham_xin_viec;
```

## Cập nhật backend

1. **Model associations**: Thêm vào file models để định nghĩa relationships
2. **Routes**: Thêm routes cho API khám xin việc  
3. **Frontend API**: Cập nhật frontend để gọi API mới

## Các API endpoints cần tạo

- `POST /api/kham-xin-viec` - Tạo lịch khám xin việc mới
- `GET /api/kham-xin-viec` - Lấy danh sách lịch khám
- `GET /api/kham-xin-viec/:id` - Lấy chi tiết 1 lịch khám
- `PUT /api/kham-xin-viec/:id/ket-qua` - Cập nhật kết quả (bác sĩ)
- `POST /api/kham-xin-viec/:id/gui-email` - Gửi email kết quả cho HR
- `GET /api/kham-xin-viec/thong-ke/cong-ty` - Thống kê theo công ty (admin)
