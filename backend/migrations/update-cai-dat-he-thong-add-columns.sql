-- Migration: Thêm cột nhom và loai_du_lieu vào bảng cai_dat_he_thong
-- Chạy file này để cập nhật cấu trúc bảng

USE datlichkhambenh_bd;

-- Kiểm tra và thêm cột nhom nếu chưa có
SET @col_exists = (
    SELECT COUNT(*) 
    FROM INFORMATION_SCHEMA.COLUMNS 
    WHERE TABLE_SCHEMA = 'datlichkhambenh_bd' 
    AND TABLE_NAME = 'cai_dat_he_thong' 
    AND COLUMN_NAME = 'nhom'
);

SET @sql = IF(@col_exists = 0,
    'ALTER TABLE `cai_dat_he_thong` 
     ADD COLUMN `nhom` VARCHAR(50) NULL COMMENT "Nhóm cài đặt" AFTER `gia_tri`,
     ADD INDEX `idx_nhom` (`nhom`)',
    'SELECT "Cột nhom đã tồn tại" AS message'
);

PREPARE stmt FROM @sql;
EXECUTE stmt;
DEALLOCATE PREPARE stmt;

-- Kiểm tra và thêm cột loai_du_lieu nếu chưa có
SET @col_exists2 = (
    SELECT COUNT(*) 
    FROM INFORMATION_SCHEMA.COLUMNS 
    WHERE TABLE_SCHEMA = 'datlichkhambenh_bd' 
    AND TABLE_NAME = 'cai_dat_he_thong' 
    AND COLUMN_NAME = 'loai_du_lieu'
);

SET @sql2 = IF(@col_exists2 = 0,
    'ALTER TABLE `cai_dat_he_thong` 
     ADD COLUMN `loai_du_lieu` ENUM("text","number","boolean","json") DEFAULT "text" COMMENT "Loại dữ liệu" AFTER `mo_ta`',
    'SELECT "Cột loai_du_lieu đã tồn tại" AS message'
);

PREPARE stmt2 FROM @sql2;
EXECUTE stmt2;
DEALLOCATE PREPARE stmt2;

-- Cập nhật dữ liệu mặc định cho các cột mới
UPDATE `cai_dat_he_thong` 
SET `nhom` = CASE 
    WHEN `khoa` LIKE 'benh_vien_%' THEN 'thong_tin'
    WHEN `khoa` LIKE 'email_%' THEN 'email'
    WHEN `khoa` LIKE 'vnpay_%' THEN 'thanh_toan'
    WHEN `khoa` LIKE 'dat_lich_%' THEN 'dat_lich'
    WHEN `khoa` LIKE 'he_thong_%' THEN 'chung'
    WHEN `khoa` LIKE 'thong_bao_%' THEN 'thong_bao'
    WHEN `khoa` LIKE 'bao_mat_%' THEN 'bao_mat'
    ELSE 'chung'
END
WHERE `nhom` IS NULL;

UPDATE `cai_dat_he_thong` 
SET `loai_du_lieu` = CASE 
    WHEN `khoa` LIKE '%_port' OR `khoa` LIKE '%_toi_thieu' OR `khoa` LIKE '%_toi_da' OR `khoa` LIKE '%_so_luong%' THEN 'number'
    WHEN `khoa` LIKE '%_bat' OR `khoa` LIKE '%_hien_thi' THEN 'boolean'
    ELSE 'text'
END
WHERE `loai_du_lieu` IS NULL OR `loai_du_lieu` = 'text';

SELECT 'Migration hoàn thành!' AS message;
