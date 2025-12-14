-- Migration: Tạo bảng khám sức khỏe định kỳ
-- Ngày tạo: 03/11/2025
-- Mô tả: Bảng lưu trữ thông tin đăng ký khám sức khỏe định kỳ của bệnh nhân

CREATE TABLE IF NOT EXISTS kham_dinh_ky (
    id INT PRIMARY KEY AUTO_INCREMENT,
    
    -- Thông tin bệnh nhân
    benh_nhan_id INT NOT NULL,
    
    -- Loại khám định kỳ
    loai_kham_dinh_ky ENUM(
        'Khám sức khỏe tổng quát', 
        'Khám tim mạch định kỳ',
        'Khám tiểu đường định kỳ',
        'Khám gan mật định kỳ',
        'Khám phụ khoa định kỳ',
        'Khám nhi định kỳ',
        'Khám mắt định kỳ',
        'Khám răng định kỳ',
        'Khám da liễu định kỳ',
        'Khám xương khớp định kỳ',
        'Khám ung thư định kỳ'
    ) NOT NULL,
    
    -- Chu kỳ khám (tính bằng tháng)
    chu_ky INT NOT NULL COMMENT 'Chu kỳ khám: 1, 3, 6, 12 tháng',
    
    -- Thời gian
    ngay_bat_dau DATE NOT NULL COMMENT 'Ngày bắt đầu chương trình khám định kỳ',
    ngay_ket_thuc DATE NULL COMMENT 'Ngày kết thúc (nếu có)',
    ngay_kham_tiep_theo DATE NULL COMMENT 'Ngày khám tiếp theo được tự động tính',
    
    -- Thông tin khám
    chuyen_khoa_id INT NULL COMMENT 'Chuyên khoa ưu tiên (không bắt buộc)',
    bac_si_id INT NULL COMMENT 'Bác sĩ ưu tiên (không bắt buộc)',
    
    -- Trạng thái
    trang_thai ENUM(
        'Đang hoạt động',
        'Tạm dừng',
        'Đã hoàn thành',
        'Đã hủy'
    ) DEFAULT 'Đang hoạt động',
    
    -- Thống kê
    so_lan_da_kham INT DEFAULT 0 COMMENT 'Số lần đã khám trong chu kỳ',
    ngay_kham_gan_nhat DATE NULL COMMENT 'Ngày khám gần nhất',
    
    -- Ghi chú
    ghi_chu TEXT NULL,
    ly_do_huy TEXT NULL COMMENT 'Lý do tạm dừng hoặc hủy',
    
    -- Thông tin gói khám
    goi_kham_id INT NULL COMMENT 'ID của gói khám nếu chọn gói',
    gia_goi DECIMAL(10, 2) NULL COMMENT 'Giá gói khám',
    
    -- Nhắc nhở
    nhan_thong_bao BOOLEAN DEFAULT TRUE COMMENT 'Nhận thông báo nhắc lịch khám',
    nhan_email BOOLEAN DEFAULT TRUE COMMENT 'Nhận email nhắc nhở',
    nhan_sms BOOLEAN DEFAULT FALSE COMMENT 'Nhận SMS nhắc nhở',
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign keys
    FOREIGN KEY (benh_nhan_id) REFERENCES benhnhan(id) ON DELETE CASCADE,
    FOREIGN KEY (chuyen_khoa_id) REFERENCES chuyenkhoa(id) ON DELETE SET NULL,
    FOREIGN KEY (bac_si_id) REFERENCES bacsi(id) ON DELETE SET NULL,
    
    -- Indexes
    INDEX idx_benh_nhan (benh_nhan_id),
    INDEX idx_trang_thai (trang_thai),
    INDEX idx_ngay_kham_tiep_theo (ngay_kham_tiep_theo),
    INDEX idx_loai_kham (loai_kham_dinh_ky)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Bảng quản lý khám sức khỏe định kỳ';

-- Tạo bảng gói khám định kỳ
CREATE TABLE IF NOT EXISTS goi_kham_dinh_ky (
    id INT PRIMARY KEY AUTO_INCREMENT,
    
    -- Thông tin gói
    ten_goi VARCHAR(200) NOT NULL,
    mo_ta TEXT NULL,
    
    -- Loại khám
    loai_kham ENUM(
        'Khám sức khỏe tổng quát', 
        'Khám tim mạch định kỳ',
        'Khám tiểu đường định kỳ',
        'Khám gan mật định kỳ',
        'Khám phụ khoa định kỳ',
        'Khám nhi định kỳ',
        'Khám mắt định kỳ',
        'Khám răng định kỳ',
        'Khám da liễu định kỳ',
        'Khám xương khớp định kỳ',
        'Khám ung thư định kỳ'
    ) NOT NULL,
    
    -- Giá và chu kỳ
    gia_goi DECIMAL(10, 2) NOT NULL,
    chu_ky_mac_dinh INT NOT NULL COMMENT 'Chu kỳ mặc định (tháng)',
    
    -- Danh sách dịch vụ bao gồm (JSON)
    danh_sach_dich_vu JSON NULL COMMENT 'Danh sách ID dịch vụ trong gói',
    
    -- Trạng thái
    trang_thai ENUM('Hoạt động', 'Ngừng hoạt động') DEFAULT 'Hoạt động',
    
    -- Chuyên khoa
    chuyen_khoa_id INT NULL,
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (chuyen_khoa_id) REFERENCES chuyenkhoa(id) ON DELETE SET NULL,
    
    INDEX idx_loai_kham (loai_kham),
    INDEX idx_trang_thai (trang_thai)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Bảng gói khám sức khỏe định kỳ';

-- Tạo bảng lịch sử khám định kỳ
CREATE TABLE IF NOT EXISTS lich_su_kham_dinh_ky (
    id INT PRIMARY KEY AUTO_INCREMENT,
    
    kham_dinh_ky_id INT NOT NULL,
    dat_lich_id INT NOT NULL COMMENT 'ID lịch khám trong bảng datlich',
    
    ngay_kham DATE NOT NULL,
    ket_qua TEXT NULL,
    ghi_chu TEXT NULL,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (kham_dinh_ky_id) REFERENCES kham_dinh_ky(id) ON DELETE CASCADE,
    FOREIGN KEY (dat_lich_id) REFERENCES datlich(id) ON DELETE CASCADE,
    
    INDEX idx_kham_dinh_ky (kham_dinh_ky_id),
    INDEX idx_ngay_kham (ngay_kham)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Lịch sử khám định kỳ';
