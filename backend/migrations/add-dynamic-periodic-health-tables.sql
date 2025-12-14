-- Migration: Thêm các bảng để quản lý dữ liệu động cho Khám Định Kỳ
-- Ngày tạo: 03/11/2025
-- Mô tả: Thêm bảng dịch vụ gói khám, lịch tự động, thông báo, chỉ số sức khỏe

-- ========================================
-- 1. BẢNG DỊCH VỤ GÓI KHÁM (thay thế JSON)
-- ========================================
CREATE TABLE IF NOT EXISTS dich_vu_goi_kham (
    id INT PRIMARY KEY AUTO_INCREMENT,
    goi_kham_id INT NOT NULL,
    dich_vu_id INT NOT NULL,
    thu_tu INT DEFAULT 0 COMMENT 'Thứ tự hiển thị',
    bat_buoc BOOLEAN DEFAULT TRUE COMMENT 'Dịch vụ bắt buộc hay tùy chọn',
    ghi_chu TEXT NULL,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (goi_kham_id) REFERENCES goi_kham_dinh_ky(id) ON DELETE CASCADE,
    FOREIGN KEY (dich_vu_id) REFERENCES dichvu(id) ON DELETE CASCADE,
    
    UNIQUE KEY unique_goi_dich_vu (goi_kham_id, dich_vu_id),
    INDEX idx_goi_kham (goi_kham_id),
    INDEX idx_dich_vu (dich_vu_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
COMMENT='Chi tiết dịch vụ trong từng gói khám định kỳ';

-- ========================================
-- 2. BẢNG LỊCH KHÁM TỰ ĐỘNG
-- ========================================
CREATE TABLE IF NOT EXISTS lich_kham_tu_dong (
    id INT PRIMARY KEY AUTO_INCREMENT,
    kham_dinh_ky_id INT NOT NULL,
    
    -- Thông tin lịch khám
    ngay_kham_du_kien DATE NOT NULL COMMENT 'Ngày dự kiến khám',
    lan_kham_thu INT NOT NULL COMMENT 'Lần khám thứ mấy trong chương trình',
    
    -- Trạng thái
    trang_thai ENUM(
        'Chưa đặt lịch',
        'Đã nhắc nhở',
        'Đã đặt lịch',
        'Đã khám',
        'Đã bỏ qua',
        'Quá hạn'
    ) DEFAULT 'Chưa đặt lịch',
    
    -- Liên kết với lịch khám thực tế (nếu đã đặt)
    dat_lich_id INT NULL,
    
    -- Nhắc nhở
    da_gui_thong_bao BOOLEAN DEFAULT FALSE,
    ngay_gui_thong_bao TIMESTAMP NULL,
    da_gui_email BOOLEAN DEFAULT FALSE,
    ngay_gui_email TIMESTAMP NULL,
    
    -- Ghi chú
    ghi_chu TEXT NULL,
    ly_do_bo_qua TEXT NULL COMMENT 'Lý do bỏ qua lần khám này',
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (kham_dinh_ky_id) REFERENCES kham_dinh_ky(id) ON DELETE CASCADE,
    FOREIGN KEY (dat_lich_id) REFERENCES datlich(id) ON DELETE SET NULL,
    
    INDEX idx_kham_dinh_ky (kham_dinh_ky_id),
    INDEX idx_ngay_kham (ngay_kham_du_kien),
    INDEX idx_trang_thai (trang_thai),
    INDEX idx_dat_lich (dat_lich_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
COMMENT='Lịch khám tự động được tạo theo chu kỳ';

-- ========================================
-- 3. BẢNG THÔNG BÁO KHÁM ĐỊNH KỲ
-- ========================================
CREATE TABLE IF NOT EXISTS thong_bao_kham_dinh_ky (
    id INT PRIMARY KEY AUTO_INCREMENT,
    kham_dinh_ky_id INT NOT NULL,
    lich_kham_tu_dong_id INT NULL,
    
    -- Loại thông báo
    loai_thong_bao ENUM(
        'Nhắc đặt lịch',
        'Nhắc khám gần',
        'Quá hạn chưa khám',
        'Hoàn thành chu kỳ',
        'Cập nhật chương trình'
    ) NOT NULL,
    
    -- Kênh gửi
    kenh_gui ENUM('Hệ thống', 'Email', 'SMS', 'Push Notification') NOT NULL,
    
    -- Nội dung
    tieu_de VARCHAR(255) NOT NULL,
    noi_dung TEXT NOT NULL,
    
    -- Trạng thái
    trang_thai ENUM('Chờ gửi', 'Đã gửi', 'Thất bại', 'Đã đọc') DEFAULT 'Chờ gửi',
    ngay_gui TIMESTAMP NULL,
    ngay_doc TIMESTAMP NULL,
    
    -- Lỗi (nếu có)
    loi TEXT NULL,
    so_lan_thu INT DEFAULT 0,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (kham_dinh_ky_id) REFERENCES kham_dinh_ky(id) ON DELETE CASCADE,
    FOREIGN KEY (lich_kham_tu_dong_id) REFERENCES lich_kham_tu_dong(id) ON DELETE CASCADE,
    
    INDEX idx_kham_dinh_ky (kham_dinh_ky_id),
    INDEX idx_trang_thai (trang_thai),
    INDEX idx_ngay_gui (ngay_gui),
    INDEX idx_kenh (kenh_gui)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
COMMENT='Quản lý thông báo về khám định kỳ';

-- ========================================
-- 4. BẢNG CHỈ SỐ SỨC KHỎE
-- ========================================
CREATE TABLE IF NOT EXISTS chi_so_suc_khoe (
    id INT PRIMARY KEY AUTO_INCREMENT,
    kham_dinh_ky_id INT NOT NULL,
    dat_lich_id INT NULL COMMENT 'Liên kết với lần khám',
    
    -- Thông tin đo
    ngay_do DATE NOT NULL,
    lan_do_thu INT COMMENT 'Lần đo thứ mấy trong chương trình',
    
    -- Các chỉ số cơ bản
    can_nang DECIMAL(5,2) NULL COMMENT 'Cân nặng (kg)',
    chieu_cao DECIMAL(5,2) NULL COMMENT 'Chiều cao (cm)',
    bmi DECIMAL(4,2) NULL COMMENT 'Chỉ số BMI',
    huyet_ap_tam_thu INT NULL COMMENT 'Huyết áp tâm thu (mmHg)',
    huyet_ap_tam_truong INT NULL COMMENT 'Huyết áp tâm trương (mmHg)',
    nhip_tim INT NULL COMMENT 'Nhịp tim (bpm)',
    
    -- Chỉ số xét nghiệm
    duong_huyet DECIMAL(5,2) NULL COMMENT 'Đường huyết (mg/dL)',
    cholesterol DECIMAL(5,2) NULL COMMENT 'Cholesterol (mg/dL)',
    hdl DECIMAL(5,2) NULL COMMENT 'HDL (mg/dL)',
    ldl DECIMAL(5,2) NULL COMMENT 'LDL (mg/dL)',
    triglycerides DECIMAL(5,2) NULL COMMENT 'Triglycerides (mg/dL)',
    
    -- Chức năng gan
    sgot DECIMAL(5,2) NULL COMMENT 'SGOT (U/L)',
    sgpt DECIMAL(5,2) NULL COMMENT 'SGPT (U/L)',
    
    -- Chức năng thận
    creatinine DECIMAL(5,2) NULL COMMENT 'Creatinine (mg/dL)',
    ure DECIMAL(5,2) NULL COMMENT 'Ure (mg/dL)',
    
    -- Chỉ số khác (JSON để linh hoạt)
    chi_so_khac JSON NULL COMMENT 'Các chỉ số khác dạng JSON',
    
    -- Đánh giá
    danh_gia_bac_si TEXT NULL,
    ket_luan TEXT NULL,
    
    -- Ghi chú
    ghi_chu TEXT NULL,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (kham_dinh_ky_id) REFERENCES kham_dinh_ky(id) ON DELETE CASCADE,
    FOREIGN KEY (dat_lich_id) REFERENCES datlich(id) ON DELETE SET NULL,
    
    INDEX idx_kham_dinh_ky (kham_dinh_ky_id),
    INDEX idx_ngay_do (ngay_do),
    INDEX idx_dat_lich (dat_lich_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
COMMENT='Lưu trữ các chỉ số sức khỏe qua mỗi lần khám định kỳ';

-- ========================================
-- 5. BẢNG CÀI ĐẶT NHẮC NHỞ
-- ========================================
CREATE TABLE IF NOT EXISTS cai_dat_nhac_nho (
    id INT PRIMARY KEY AUTO_INCREMENT,
    kham_dinh_ky_id INT NOT NULL,
    
    -- Cài đặt nhắc trước bao nhiêu ngày
    nhac_truoc_bao_nhieu_ngay INT DEFAULT 7 COMMENT 'Nhắc trước X ngày',
    
    -- Thời gian gửi
    gio_gui_thong_bao TIME DEFAULT '09:00:00' COMMENT 'Giờ gửi thông báo',
    gio_gui_email TIME DEFAULT '08:00:00' COMMENT 'Giờ gửi email',
    
    -- Tần suất nhắc lại
    nhac_lai BOOLEAN DEFAULT FALSE COMMENT 'Có nhắc lại không',
    tan_suat_nhac_lai INT DEFAULT 3 COMMENT 'Nhắc lại sau X ngày',
    so_lan_nhac_lai_toi_da INT DEFAULT 3 COMMENT 'Nhắc tối đa X lần',
    
    -- Nội dung tùy chỉnh
    tieu_de_email VARCHAR(255) NULL,
    noi_dung_email_mau TEXT NULL,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (kham_dinh_ky_id) REFERENCES kham_dinh_ky(id) ON DELETE CASCADE,
    
    UNIQUE KEY unique_kham_dinh_ky (kham_dinh_ky_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
COMMENT='Cài đặt chi tiết về nhắc nhở cho từng chương trình';

-- ========================================
-- 6. BẢNG LỊCH SỬ THAY ĐỔI CHƯƠNG TRÌNH
-- ========================================
CREATE TABLE IF NOT EXISTS lich_su_thay_doi_chuong_trinh (
    id INT PRIMARY KEY AUTO_INCREMENT,
    kham_dinh_ky_id INT NOT NULL,
    
    -- Người thực hiện
    nguoi_thuc_hien_id INT NULL COMMENT 'ID người dùng thực hiện',
    nguoi_thuc_hien_vai_tro VARCHAR(50) NULL COMMENT 'Vai trò: Bệnh nhân, Bác sĩ, Admin',
    
    -- Hành động
    hanh_dong ENUM(
        'Tạo mới',
        'Cập nhật thông tin',
        'Thay đổi chu kỳ',
        'Tạm dừng',
        'Kích hoạt lại',
        'Hủy',
        'Hoàn thành'
    ) NOT NULL,
    
    -- Dữ liệu cũ và mới
    du_lieu_cu JSON NULL COMMENT 'Dữ liệu trước khi thay đổi',
    du_lieu_moi JSON NULL COMMENT 'Dữ liệu sau khi thay đổi',
    
    -- Mô tả
    mo_ta TEXT NULL,
    ly_do TEXT NULL,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (kham_dinh_ky_id) REFERENCES kham_dinh_ky(id) ON DELETE CASCADE,
    
    INDEX idx_kham_dinh_ky (kham_dinh_ky_id),
    INDEX idx_hanh_dong (hanh_dong),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci 
COMMENT='Lịch sử thay đổi của chương trình khám định kỳ';

-- ========================================
-- CẬP NHẬT BẢNG HIỆN TẠI
-- ========================================

-- Cập nhật bảng lich_su_kham_dinh_ky để linh hoạt hơn
ALTER TABLE lich_su_kham_dinh_ky 
ADD COLUMN lich_kham_tu_dong_id INT NULL AFTER dat_lich_id,
ADD COLUMN chi_so_suc_khoe_id INT NULL AFTER lich_kham_tu_dong_id,
ADD FOREIGN KEY (lich_kham_tu_dong_id) REFERENCES lich_kham_tu_dong(id) ON DELETE SET NULL,
ADD FOREIGN KEY (chi_so_suc_khoe_id) REFERENCES chi_so_suc_khoe(id) ON DELETE SET NULL;

-- Cập nhật bảng kham_dinh_ky thêm một số trường
ALTER TABLE kham_dinh_ky
ADD COLUMN tu_dong_dat_lich BOOLEAN DEFAULT FALSE COMMENT 'Tự động đặt lịch khi đến hạn' AFTER nhan_sms,
ADD COLUMN tu_dong_gia_han BOOLEAN DEFAULT FALSE COMMENT 'Tự động gia hạn khi hết thời gian' AFTER tu_dong_dat_lich;
