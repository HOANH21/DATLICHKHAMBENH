-- Migration: Thêm các trường để lưu thông tin đặt lịch cho người thân
-- Ngày tạo: 2025-11-03

USE datlichkhambenh_bd;

-- Thêm trường dat_cho_ai
ALTER TABLE datlich 
ADD COLUMN dat_cho_ai ENUM('chinh-toi', 'nguoi-than') DEFAULT 'chinh-toi' 
COMMENT 'Đặt lịch cho ai: bản thân hoặc người thân';

-- Thêm các trường thông tin bệnh nhân (cho người thân)
ALTER TABLE datlich 
ADD COLUMN benh_nhan_ho_ten VARCHAR(100) 
COMMENT 'Họ tên người khám (dùng cho người thân)';

ALTER TABLE datlich 
ADD COLUMN benh_nhan_ngay_sinh DATE 
COMMENT 'Ngày sinh người khám';

ALTER TABLE datlich 
ADD COLUMN benh_nhan_gioi_tinh VARCHAR(10) 
COMMENT 'Giới tính người khám';

ALTER TABLE datlich 
ADD COLUMN benh_nhan_so_dien_thoai VARCHAR(15) 
COMMENT 'SĐT người khám';

ALTER TABLE datlich 
ADD COLUMN benh_nhan_dia_chi TEXT 
COMMENT 'Địa chỉ người khám';

ALTER TABLE datlich 
ADD COLUMN benh_nhan_cccd VARCHAR(12) 
COMMENT 'CCCD người khám';

ALTER TABLE datlich 
ADD COLUMN benh_nhan_bao_hiem VARCHAR(20) 
COMMENT 'Số thẻ BHYT';

ALTER TABLE datlich 
ADD COLUMN benh_nhan_nguoi_lien_he VARCHAR(100) 
COMMENT 'Người liên hệ khẩn cấp';

ALTER TABLE datlich 
ADD COLUMN benh_nhan_sdt_lien_he VARCHAR(15) 
COMMENT 'SĐT liên hệ khẩn cấp';

ALTER TABLE datlich 
ADD COLUMN benh_nhan_quan_he_lien_he VARCHAR(50) 
COMMENT 'Quan hệ với người liên hệ';

ALTER TABLE datlich 
ADD COLUMN nguoi_than_quan_he VARCHAR(50) 
COMMENT 'Quan hệ với người đặt lịch (khi đặt cho người thân)';
