-- Migration: Thêm các field cho thanh toán online
-- File: add-online-payment-fields.sql
-- Date: 2025-11-12

-- 1. Thêm field vào bảng thanhtoan
ALTER TABLE thanhtoan 
ADD COLUMN loai_thanh_toan ENUM('Tại quầy', 'Online') DEFAULT 'Tại quầy' COMMENT 'Phương thức thanh toán';

ALTER TABLE thanhtoan 
ADD COLUMN loai_dich_vu ENUM('Khám thường', 'Khám xin việc', 'Khám định kỳ') NOT NULL DEFAULT 'Khám thường' COMMENT 'Loại dịch vụ';

ALTER TABLE thanhtoan 
ADD COLUMN payment_gateway VARCHAR(50) NULL COMMENT 'Cổng thanh toán: VNPay, MoMo, ZaloPay';

ALTER TABLE thanhtoan 
ADD COLUMN transaction_id VARCHAR(100) NULL COMMENT 'Mã giao dịch từ cổng thanh toán';

ALTER TABLE thanhtoan 
ADD COLUMN payment_metadata JSON NULL COMMENT 'Thông tin chi tiết từ VNPay/MoMo';

ALTER TABLE thanhtoan 
ADD COLUMN invoice_url VARCHAR(500) NULL COMMENT 'Link hóa đơn điện tử';

ALTER TABLE thanhtoan
ADD COLUMN kham_xin_viec_id INT NULL COMMENT 'ID khám xin việc nếu có';

ALTER TABLE thanhtoan
ADD COLUMN kham_dinh_ky_id INT NULL COMMENT 'ID khám định kỳ nếu có';

-- Add foreign keys
ALTER TABLE thanhtoan
ADD CONSTRAINT fk_thanhtoan_khamxinviec FOREIGN KEY (kham_xin_viec_id) REFERENCES kham_xin_viec(id) ON DELETE SET NULL;

ALTER TABLE thanhtoan
ADD CONSTRAINT fk_thanhtoan_khamdinhky FOREIGN KEY (kham_dinh_ky_id) REFERENCES kham_dinh_ky(id) ON DELETE SET NULL;

-- 2. Thêm field vào bảng goi_kham_xin_viec
ALTER TABLE goi_kham_xin_viec 
ADD COLUMN gia_goi DECIMAL(10,2) NOT NULL DEFAULT 0 COMMENT 'Giá gói khám cố định';

ALTER TABLE goi_kham_xin_viec 
ADD COLUMN yeu_cau_thanh_toan_truoc BOOLEAN DEFAULT TRUE COMMENT 'Bắt buộc thanh toán online trước';

ALTER TABLE goi_kham_xin_viec
ADD COLUMN mo_ta_gia TEXT NULL COMMENT 'Mô tả chi tiết về giá và ưu đãi';

-- 3. Thêm field vào bảng goi_kham_dinh_ky
ALTER TABLE goi_kham_dinh_ky 
ADD COLUMN gia_goi_1_thang DECIMAL(10,2) NULL COMMENT 'Giá gói 1 tháng';

ALTER TABLE goi_kham_dinh_ky 
ADD COLUMN gia_goi_3_thang DECIMAL(10,2) NULL COMMENT 'Giá gói 3 tháng';

ALTER TABLE goi_kham_dinh_ky 
ADD COLUMN gia_goi_6_thang DECIMAL(10,2) NULL COMMENT 'Giá gói 6 tháng';

ALTER TABLE goi_kham_dinh_ky 
ADD COLUMN gia_goi_12_thang DECIMAL(10,2) NULL COMMENT 'Giá gói 12 tháng';

ALTER TABLE goi_kham_dinh_ky 
ADD COLUMN yeu_cau_thanh_toan_truoc BOOLEAN DEFAULT TRUE COMMENT 'Bắt buộc thanh toán online trước';

ALTER TABLE goi_kham_dinh_ky
ADD COLUMN mo_ta_gia TEXT NULL COMMENT 'Mô tả chi tiết về giá và ưu đãi';

-- 4. Thêm index để tối ưu query
CREATE INDEX idx_thanhtoan_loai_dich_vu ON thanhtoan(loai_dich_vu);
CREATE INDEX idx_thanhtoan_loai_thanh_toan ON thanhtoan(loai_thanh_toan);
CREATE INDEX idx_thanhtoan_transaction_id ON thanhtoan(transaction_id);
CREATE INDEX idx_thanhtoan_kham_xin_viec_id ON thanhtoan(kham_xin_viec_id);
CREATE INDEX idx_thanhtoan_kham_dinh_ky_id ON thanhtoan(kham_dinh_ky_id);

-- 5. Update dữ liệu hiện tại (nếu có)
UPDATE thanhtoan SET loai_thanh_toan = 'Tại quầy', loai_dich_vu = 'Khám thường' WHERE loai_dich_vu IS NULL;

-- 6. Insert dữ liệu mẫu cho gói khám xin việc
UPDATE goi_kham_xin_viec SET gia_goi = 500000, yeu_cau_thanh_toan_truoc = TRUE WHERE gia_goi = 0;

-- 7. Insert dữ liệu mẫu cho gói khám định kỳ
UPDATE goi_kham_dinh_ky 
SET 
    gia_goi_1_thang = 250000,
    gia_goi_3_thang = 700000,  -- Giảm 7%
    gia_goi_6_thang = 1350000, -- Giảm 10%
    gia_goi_12_thang = 2500000, -- Giảm 17%
    yeu_cau_thanh_toan_truoc = TRUE
WHERE gia_goi_1_thang IS NULL;

COMMIT;
