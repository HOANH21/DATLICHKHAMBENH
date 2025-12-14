-- Tạo user mới cho dự án (không cần password)
CREATE USER IF NOT EXISTS 'datlich'@'localhost' IDENTIFIED BY '';

-- Cấp quyền trên database
GRANT ALL PRIVILEGES ON datlichkhambenh_bd.* TO 'datlich'@'localhost';

-- Flush để áp dụng
FLUSH PRIVILEGES;

-- Kiểm tra
SELECT User, Host FROM mysql.user WHERE User = 'datlich';
