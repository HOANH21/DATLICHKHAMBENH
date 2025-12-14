-- Tạo bảng danh_gia_hieu_suat
CREATE TABLE IF NOT EXISTS danh_gia_hieu_suat (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nguoi_dung_id INT NOT NULL,
    ky_danh_gia VARCHAR(100) NOT NULL COMMENT 'Kỳ đánh giá: Tháng X/2025, Quý X/2025, Cả năm 2025',
    diem_chuyen_mon DECIMAL(3,1) NOT NULL COMMENT 'Điểm chuyên môn (0-10)',
    diem_thai_do DECIMAL(3,1) NOT NULL COMMENT 'Điểm thái độ (0-10)',
    diem_ky_luat DECIMAL(3,1) NOT NULL COMMENT 'Điểm kỷ luật (0-10)',
    diem_dong_gop DECIMAL(3,1) NOT NULL COMMENT 'Điểm đóng góp (0-10)',
    tong_diem DECIMAL(3,2) NOT NULL COMMENT 'Tổng điểm trung bình',
    xep_loai VARCHAR(50) NOT NULL COMMENT 'Xuất sắc, Tốt, Khá, Trung bình, Yếu',
    nhan_xet TEXT NULL COMMENT 'Nhận xét chi tiết',
    nguoi_danh_gia_id INT NOT NULL COMMENT 'ID người thực hiện đánh giá',
    ngay_danh_gia DATE NOT NULL,
    ngay_tao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    ngay_cap_nhat TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (nguoi_dung_id) REFERENCES nguoidung(id) ON DELETE CASCADE,
    FOREIGN KEY (nguoi_danh_gia_id) REFERENCES nguoidung(id),
    
    INDEX idx_nguoi_dung (nguoi_dung_id),
    INDEX idx_ky_danh_gia (ky_danh_gia),
    INDEX idx_ngay_danh_gia (ngay_danh_gia)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
