-- Tạo bảng người thân
-- Cho phép bệnh nhân quản lý danh sách người thân để đặt lịch khám

CREATE TABLE IF NOT EXISTS `nguoi_than` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `nguoi_dung_id` INT NOT NULL COMMENT 'ID người dùng sở hữu (người đặt lịch)',
    `ho_ten` VARCHAR(100) NOT NULL COMMENT 'Họ tên người thân',
    `ngay_sinh` DATE NULL COMMENT 'Ngày sinh người thân',
    `gioi_tinh` ENUM('Nam', 'Nữ', 'Khác') DEFAULT 'Khác',
    `so_dien_thoai` VARCHAR(15) NULL COMMENT 'Số điện thoại người thân',
    `dia_chi` TEXT NULL COMMENT 'Địa chỉ người thân',
    `cccd` VARCHAR(12) NULL COMMENT 'Số CCCD người thân',
    `quan_he` VARCHAR(50) NOT NULL COMMENT 'Quan hệ với người dùng (Cha/mẹ, Con, Vợ/chồng, Anh/chị/em, Bạn bè, Khác)',
    `ghi_chu` TEXT NULL COMMENT 'Ghi chú về người thân (tiền sử bệnh, dị ứng, v.v.)',
    `trang_thai` ENUM('Hoạt động', 'Đã xóa') DEFAULT 'Hoạt động',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign keys
    CONSTRAINT `fk_nguoi_than_nguoi_dung` FOREIGN KEY (`nguoi_dung_id`) 
        REFERENCES `nguoidung`(`id`) ON DELETE CASCADE,
    
    -- Indexes
    INDEX `idx_nguoi_dung_id` (`nguoi_dung_id`),
    INDEX `idx_trang_thai` (`trang_thai`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Bảng quản lý người thân của bệnh nhân để đặt lịch khám';

-- Thêm comment cho bảng
ALTER TABLE `nguoi_than` COMMENT = 'Quản lý thông tin người thân để đặt lịch khám';
