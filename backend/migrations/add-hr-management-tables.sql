-- Migration: Thêm bảng quản lý nhân sự
-- Date: 2025-11-21
-- Author: GitHub Copilot

-- ========== BẢNG KHEN THƯỞNG KỶ LUẬT ==========
CREATE TABLE IF NOT EXISTS `khen_thuong_ky_luat` (
    `id` INT PRIMARY KEY AUTO_INCREMENT,
    `nguoi_dung_id` INT NOT NULL,
    `loai` ENUM('Khen thưởng', 'Kỷ luật') NOT NULL,
    `hinh_thuc` VARCHAR(100) NOT NULL COMMENT 'Giấy khen, Bằng khen, Tiền thưởng, Nhắc nhở, Cảnh cáo, v.v.',
    `ly_do` TEXT NOT NULL,
    `ngay_ap_dung` DATE NOT NULL,
    `gia_tri` DECIMAL(10, 2) NULL COMMENT 'Giá trị tiền thưởng hoặc mức phạt',
    `thoi_gian_ap_dung` VARCHAR(50) NULL COMMENT 'Thời gian áp dụng kỷ luật: 1 tháng, 3 tháng, v.v.',
    `nguoi_quyet_dinh_id` INT NOT NULL COMMENT 'ID người ra quyết định (Giám đốc, Trưởng khoa, v.v.)',
    `file_url` VARCHAR(255) NULL COMMENT 'File quyết định đính kèm',
    `ghi_chu` TEXT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`nguoi_dung_id`) REFERENCES `nguoidung`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`nguoi_quyet_dinh_id`) REFERENCES `nguoidung`(`id`),
    INDEX idx_nguoi_dung_ktkl (`nguoi_dung_id`),
    INDEX idx_loai_ktkl (`loai`),
    INDEX idx_ngay_ap_dung_ktkl (`ngay_ap_dung`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========== BẢNG CHỨNG CHỈ ==========
CREATE TABLE IF NOT EXISTS `chung_chi` (
    `id` INT PRIMARY KEY AUTO_INCREMENT,
    `nguoi_dung_id` INT NOT NULL,
    `ten_chung_chi` VARCHAR(255) NOT NULL,
    `loai_chung_chi` VARCHAR(100) NOT NULL COMMENT 'Bằng cấp, Chứng chỉ hành nghề, Chứng chỉ chuyên môn, v.v.',
    `noi_cap` VARCHAR(255) NOT NULL,
    `ngay_cap` DATE NOT NULL,
    `ngay_het_han` DATE NULL COMMENT 'NULL = Vô thời hạn',
    `file_url` VARCHAR(255) NULL COMMENT 'File scan chứng chỉ',
    `ghi_chu` TEXT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`nguoi_dung_id`) REFERENCES `nguoidung`(`id`) ON DELETE CASCADE,
    INDEX idx_nguoi_dung_cc (`nguoi_dung_id`),
    INDEX idx_loai_cc (`loai_chung_chi`),
    INDEX idx_ngay_het_han_cc (`ngay_het_han`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========== BẢNG CHẤM CÔNG ==========
CREATE TABLE IF NOT EXISTS `cham_cong` (
    `id` INT PRIMARY KEY AUTO_INCREMENT,
    `nguoi_dung_id` INT NOT NULL,
    `ngay` DATE NOT NULL,
    `gio_vao` TIME NULL,
    `gio_ra` TIME NULL,
    `tong_gio` DECIMAL(4, 2) NULL COMMENT 'Tổng giờ làm việc trong ngày',
    `trang_thai` ENUM('Đúng giờ', 'Đi muộn', 'Về sớm', 'Nghỉ') NOT NULL DEFAULT 'Đúng giờ',
    `ghi_chu` TEXT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`nguoi_dung_id`) REFERENCES `nguoidung`(`id`) ON DELETE CASCADE,
    UNIQUE KEY unique_cham_cong (`nguoi_dung_id`, `ngay`),
    INDEX idx_nguoi_dung_chamcong (`nguoi_dung_id`),
    INDEX idx_ngay_chamcong (`ngay`),
    INDEX idx_trang_thai_chamcong (`trang_thai`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========== BẢNG NGHỈ PHÉP ==========
CREATE TABLE IF NOT EXISTS `nghi_phep` (
    `id` INT PRIMARY KEY AUTO_INCREMENT,
    `nguoi_dung_id` INT NOT NULL,
    `loai_nghi` VARCHAR(100) NOT NULL COMMENT 'Nghỉ phép năm, Nghỉ ốm, Nghỉ việc riêng, v.v.',
    `tu_ngay` DATE NOT NULL,
    `den_ngay` DATE NOT NULL,
    `so_ngay` INT NOT NULL,
    `ly_do` TEXT NOT NULL,
    `trang_thai` ENUM('Chờ duyệt', 'Đã duyệt', 'Từ chối') NOT NULL DEFAULT 'Chờ duyệt',
    `nguoi_duyet_id` INT NULL,
    `ngay_duyet` TIMESTAMP NULL,
    `ly_do_tu_choi` TEXT NULL,
    `file_url` VARCHAR(255) NULL COMMENT 'File đơn nghỉ phép hoặc giấy chứng nhận',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`nguoi_dung_id`) REFERENCES `nguoidung`(`id`) ON DELETE CASCADE,
    FOREIGN KEY (`nguoi_duyet_id`) REFERENCES `nguoidung`(`id`),
    INDEX idx_nguoi_dung_nghiphep (`nguoi_dung_id`),
    INDEX idx_trang_thai_nghiphep (`trang_thai`),
    INDEX idx_tu_ngay_nghiphep (`tu_ngay`),
    INDEX idx_den_ngay_nghiphep (`den_ngay`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========== BẢNG LỊCH SỬ HOẠT ĐỘNG ==========
CREATE TABLE IF NOT EXISTS `lich_su` (
    `id` INT PRIMARY KEY AUTO_INCREMENT,
    `nguoi_dung_id` INT NULL,
    `hanh_dong` VARCHAR(100) NOT NULL COMMENT 'Đăng nhập, Tạo dữ liệu, Cập nhật dữ liệu, Xóa dữ liệu, v.v.',
    `mo_ta` TEXT NOT NULL,
    `bang` VARCHAR(100) NULL COMMENT 'Tên bảng bị tác động: nguoidung, datlich, v.v.',
    `ban_ghi_id` INT NULL COMMENT 'ID của bản ghi bị tác động',
    `du_lieu_cu` JSON NULL COMMENT 'Dữ liệu trước khi thay đổi (UPDATE/DELETE)',
    `du_lieu_moi` JSON NULL COMMENT 'Dữ liệu sau khi thay đổi (CREATE/UPDATE)',
    `ip_address` VARCHAR(45) NULL,
    `user_agent` TEXT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`nguoi_dung_id`) REFERENCES `nguoidung`(`id`) ON DELETE SET NULL,
    INDEX idx_nguoi_dung_lichsu (`nguoi_dung_id`),
    INDEX idx_hanh_dong_lichsu (`hanh_dong`),
    INDEX idx_bang_lichsu (`bang`),
    INDEX idx_created_at_lichsu (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========== THÔNG TIN MIGRATION ==========
-- Tạo 5 bảng mới:
-- 1. khen_thuong_ky_luat - Quản lý khen thưởng và kỷ luật nhân viên
-- 2. chung_chi - Quản lý bằng cấp và chứng chỉ
-- 3. cham_cong - Quản lý giờ làm việc hàng ngày
-- 4. nghi_phep - Quản lý đơn xin nghỉ phép
-- 5. lich_su - Ghi lại toàn bộ hoạt động trong hệ thống

SELECT 'Migration add-hr-management-tables.sql completed successfully!' AS message;
