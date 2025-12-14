-- Migration: Thêm các cột cần thiết cho thanh toán online vào bảng thanhtoan
-- Date: 2025-11-12
-- IMPORTANT: Lệnh này sẽ báo lỗi nếu cột đã tồn tại, nhưng đó là OK!

USE datlichkhambenh_bd;

-- Thêm cột loai_thanh_toan
ALTER TABLE thanhtoan 
ADD COLUMN loai_thanh_toan ENUM('Tại quầy', 'Online') DEFAULT 'Tại quầy' COMMENT 'Phương thức thanh toán';

-- Thêm cột loai_dich_vu
ALTER TABLE thanhtoan 
ADD COLUMN loai_dich_vu ENUM('Khám thường', 'Khám xin việc', 'Khám định kỳ') NOT NULL DEFAULT 'Khám thường' COMMENT 'Loại dịch vụ';

-- Thêm cột payment_gateway
ALTER TABLE thanhtoan 
ADD COLUMN payment_gateway VARCHAR(50) NULL COMMENT 'Cổng thanh toán: VNPay, MoMo, ZaloPay';

-- Thêm cột transaction_id
ALTER TABLE thanhtoan 
ADD COLUMN transaction_id VARCHAR(100) NULL COMMENT 'Mã giao dịch từ cổng thanh toán';

-- Thêm cột payment_metadata
ALTER TABLE thanhtoan 
ADD COLUMN payment_metadata JSON NULL COMMENT 'Thông tin chi tiết từ VNPay/MoMo';

-- Thêm cột invoice_url
ALTER TABLE thanhtoan 
ADD COLUMN invoice_url VARCHAR(500) NULL COMMENT 'Link hóa đơn điện tử';

-- Thêm cột kham_xin_viec_id
ALTER TABLE thanhtoan
ADD COLUMN kham_xin_viec_id INT NULL COMMENT 'ID khám xin việc nếu có';

-- Thêm cột kham_dinh_ky_id
ALTER TABLE thanhtoan
ADD COLUMN kham_dinh_ky_id INT NULL COMMENT 'ID khám định kỳ nếu có';

SELECT 'Columns added successfully!' AS status;
