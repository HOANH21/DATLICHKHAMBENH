-- ========================================
-- Migration: Thêm CCCD và Quan hệ người thân
-- Ngày: 2025-11-03
-- ========================================

USE `datlichkhambenh_bd`;

-- Thêm cột CCCD vào bảng nguoidung
ALTER TABLE `nguoidung` 
ADD COLUMN `cccd` VARCHAR(12) NULL COMMENT 'Số căn cước công dân' AFTER `dia_chi`;

-- Thêm cột quan_he_nguoi_lien_he vào bảng benhnhan
ALTER TABLE `benhnhan` 
ADD COLUMN `quan_he_nguoi_lien_he` VARCHAR(50) NULL COMMENT 'Quan hệ của người liên hệ khẩn cấp với bệnh nhân' AFTER `sdt_lien_he_khan_cap`;

-- Kiểm tra kết quả
SELECT 'Migration hoàn thành!' AS message;
DESCRIBE nguoidung;
DESCRIBE benhnhan;
