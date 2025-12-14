-- Migration: Tạo bảng kham_xin_viec để lưu thông tin khám sức khỏe xin việc
-- Created: 2025-11-03

CREATE TABLE IF NOT EXISTS kham_xin_viec (
    id INT PRIMARY KEY AUTO_INCREMENT,
    dat_lich_id INT NOT NULL UNIQUE,
    benh_nhan_id INT NOT NULL,
    
    -- Thông tin loại khám
    loai_kham VARCHAR(255) NOT NULL COMMENT 'Loại khám: tổng quát, lái xe, xuất khẩu lao động...',
    
    -- Thông tin công ty tuyển dụng
    cong_ty_tuyen_dung VARCHAR(255) NOT NULL COMMENT 'Tên công ty đang tuyển dụng',
    vi_tri_ung_tuyen VARCHAR(255) NOT NULL COMMENT 'Vị trí/chức danh ứng tuyển',
    dia_chi_cong_ty VARCHAR(500) COMMENT 'Địa chỉ công ty',
    email_hr VARCHAR(255) COMMENT 'Email phòng nhân sự để gửi kết quả',
    sdt_lien_he VARCHAR(20) COMMENT 'SĐT liên hệ của công ty/HR',
    
    -- Yêu cầu đặc biệt từ công ty
    yeu_cau_dac_biet TEXT COMMENT 'Các yêu cầu đặc biệt: xét nghiệm ma túy, HIV, etc.',
    
    -- Kết quả khám (sau khi bác sĩ khám xong)
    ket_qua_kham TEXT COMMENT 'Kết quả chi tiết từ bác sĩ',
    dat_yeu_cau ENUM('Đạt', 'Không đạt', 'Chưa có kết quả') DEFAULT 'Chưa có kết quả' COMMENT 'Kết luận cuối cùng',
    ghi_chu_bac_si TEXT COMMENT 'Ghi chú của bác sĩ khám',
    ly_do_khong_dat TEXT COMMENT 'Lý do không đạt (nếu có)',
    
    -- File đính kèm
    file_ket_qua VARCHAR(500) COMMENT 'Đường dẫn file PDF kết quả khám',
    file_giay_kham_suc_khoe VARCHAR(500) COMMENT 'Đường dẫn giấy khám sức khỏe đã ký',
    
    -- Trạng thái gửi kết quả
    da_gui_email_hr BOOLEAN DEFAULT FALSE COMMENT 'Đã gửi email kết quả cho HR chưa',
    ngay_gui_email DATETIME COMMENT 'Ngày giờ gửi email kết quả',
    
    -- Timestamps
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Foreign keys
    FOREIGN KEY (dat_lich_id) REFERENCES dat_lich(id) ON DELETE CASCADE,
    FOREIGN KEY (benh_nhan_id) REFERENCES benh_nhan(id) ON DELETE CASCADE,
    
    -- Indexes
    INDEX idx_benh_nhan (benh_nhan_id),
    INDEX idx_dat_lich (dat_lich_id),
    INDEX idx_cong_ty (cong_ty_tuyen_dung),
    INDEX idx_ket_qua (dat_yeu_cau),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Lưu thông tin chi tiết khám sức khỏe xin việc';
