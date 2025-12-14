-- Script: Tạo liên kết gói khám với khoa và bác sĩ
-- Date: 2025-11-13
-- Purpose: Tự động gán khoa và bác sĩ khi chọn gói khám

USE datlichkhambenh_bd;

-- 1. Tạo bảng liên kết gói khám - chuyên khoa
CREATE TABLE IF NOT EXISTS goi_kham_chuyen_khoa (
    id INT PRIMARY KEY AUTO_INCREMENT,
    goi_kham_id INT NOT NULL COMMENT 'ID gói khám xin việc',
    chuyen_khoa_id INT NOT NULL COMMENT 'ID chuyên khoa',
    thu_tu INT DEFAULT 0 COMMENT 'Thứ tự khám',
    bat_buoc BOOLEAN DEFAULT TRUE COMMENT 'Có bắt buộc khám không',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (goi_kham_id) REFERENCES goi_kham_xin_viec(id) ON DELETE CASCADE,
    FOREIGN KEY (chuyen_khoa_id) REFERENCES chuyenkhoa(id) ON DELETE CASCADE,
    UNIQUE KEY unique_goi_khoa (goi_kham_id, chuyen_khoa_id),
    INDEX idx_goi_kham (goi_kham_id),
    INDEX idx_chuyen_khoa (chuyen_khoa_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Liên kết gói khám với chuyên khoa';

-- 2. Tạo bảng liên kết gói khám - bác sĩ (optional - nếu muốn gán bác sĩ cụ thể)
CREATE TABLE IF NOT EXISTS goi_kham_bac_si (
    id INT PRIMARY KEY AUTO_INCREMENT,
    goi_kham_id INT NOT NULL COMMENT 'ID gói khám xin việc',
    bac_si_id INT NOT NULL COMMENT 'ID bác sĩ được gợi ý',
    chuyen_khoa_id INT NOT NULL COMMENT 'ID chuyên khoa',
    uu_tien INT DEFAULT 0 COMMENT 'Mức độ ưu tiên (cao hơn = ưu tiên hơn)',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (goi_kham_id) REFERENCES goi_kham_xin_viec(id) ON DELETE CASCADE,
    FOREIGN KEY (bac_si_id) REFERENCES bacsi(id) ON DELETE CASCADE,
    FOREIGN KEY (chuyen_khoa_id) REFERENCES chuyenkhoa(id) ON DELETE CASCADE,
    INDEX idx_goi_kham (goi_kham_id),
    INDEX idx_bac_si (bac_si_id),
    INDEX idx_uu_tien (uu_tien DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Gợi ý bác sĩ cho gói khám';

-- 3. Kiểm tra các chuyên khoa hiện có
SELECT id, ten_chuyen_khoa FROM chuyenkhoa ORDER BY id;

-- 4. Liên kết gói khám với chuyên khoa
-- Gói 1: Khám sức khỏe tổng quát (500k)
INSERT INTO goi_kham_chuyen_khoa (goi_kham_id, chuyen_khoa_id, thu_tu, bat_buoc) VALUES
(1, 1, 1, TRUE),  -- Nội khoa
(1, 2, 2, TRUE),  -- Ngoại khoa
(1, 7, 3, TRUE),  -- Mắt
(1, 9, 4, TRUE);  -- Tai Mũi Họng

-- Gói 2: Khám lái xe (300k)
INSERT INTO goi_kham_chuyen_khoa (goi_kham_id, chuyen_khoa_id, thu_tu, bat_buoc) VALUES
(2, 1, 1, TRUE),  -- Nội khoa
(2, 7, 2, TRUE),  -- Mắt (kiểm tra thị lực)
(2, 9, 3, TRUE),  -- Tai Mũi Họng
(2, 10, 4, TRUE); -- Thần kinh

-- Gói 3: Xuất khẩu lao động (800k)
INSERT INTO goi_kham_chuyen_khoa (goi_kham_id, chuyen_khoa_id, thu_tu, bat_buoc) VALUES
(3, 1, 1, TRUE),   -- Nội khoa tổng quát
(3, 2, 2, TRUE),   -- Ngoại khoa
(3, 7, 3, TRUE),   -- Mắt
(3, 9, 4, TRUE),   -- Tai Mũi Họng
(3, 8, 5, TRUE),   -- Răng Hàm Mặt
(3, 11, 6, TRUE),  -- Da Liễu
(3, 12, 7, TRUE);  -- Chẩn đoán hình ảnh (X-quang, siêu âm)

-- Gói 4: Khám đặc biệt (1000k)
INSERT INTO goi_kham_chuyen_khoa (goi_kham_id, chuyen_khoa_id, thu_tu, bat_buoc) VALUES
(4, 1, 1, TRUE),   -- Nội khoa
(4, 2, 2, FALSE),  -- Ngoại khoa (không bắt buộc)
(4, 13, 3, FALSE); -- Y học gia đình

-- 5. Thêm các gói khám mới
INSERT INTO goi_kham_xin_viec (ten_goi, mo_ta, gia_goi, yeu_cau_thanh_toan_truoc, mo_ta_gia, noi_dung_kham, loai_hinh, trang_thai, thu_tu_hien_thi)
VALUES 
-- Gói 5: Khám sức khỏe định kỳ
(
    'Gói Khám Sức Khỏe Định Kỳ',
    'Gói khám sức khỏe định kỳ hàng năm cho nhân viên văn phòng',
    600000,
    TRUE,
    'Giá 600.000đ - Bao gồm tư vấn dinh dưỡng và sức khỏe',
    JSON_ARRAY(
        'Khám nội khoa toàn diện',
        'Khám tim mạch',
        'Đo huyết áp, nhịp tim',
        'Cân nặng, chiều cao, BMI',
        'Xét nghiệm máu tổng quát',
        'Xét nghiệm đường huyết',
        'Xét nghiệm mỡ máu',
        'Điện tim',
        'X-quang phổi',
        'Tư vấn sức khỏe'
    ),
    'Tổng quát',
    'Hoạt động',
    5
),
-- Gói 6: Khám sức khỏe cho nữ
(
    'Gói Khám Sức Khỏe Dành Cho Nữ',
    'Gói khám sức khỏe toàn diện dành riêng cho phụ nữ',
    900000,
    TRUE,
    'Giá 900.000đ - Chăm sóc sức khỏe phụ nữ toàn diện',
    JSON_ARRAY(
        'Khám nội khoa tổng quát',
        'Khám sản phụ khoa',
        'Siêu âm vú',
        'Siêu âm tử cung phần phụ',
        'Xét nghiệm PAP (tế bào cổ tử cung)',
        'Xét nghiệm máu tổng quát',
        'Xét nghiệm nội tiết tố nữ',
        'Xét nghiệm mật độ xương',
        'Điện tim',
        'Tư vấn dinh dưỡng và sức khỏe sinh sản'
    ),
    'Tổng quát',
    'Hoạt động',
    6
),
-- Gói 7: Khám sức khỏe VIP
(
    'Gói Khám Sức Khỏe VIP',
    'Gói khám sức khỏe cao cấp với đầy đủ các xét nghiệm chuyên sâu',
    1500000,
    TRUE,
    'Giá 1.500.000đ - Gói khám cao cấp nhất',
    JSON_ARRAY(
        'Khám nội khoa tổng quát với BS chuyên khoa cao cấp',
        'Khám tim mạch chuyên sâu',
        'Khám tiêu hóa - gan mật',
        'Khám thần kinh',
        'Siêu âm tổng quát',
        'Nội soi dạ dày',
        'Xét nghiệm máu mở rộng (20+ chỉ số)',
        'Xét nghiệm ung thư marker',
        'Điện tim đồ + Holter 24h',
        'X-quang toàn thân',
        'CT Scanner (nếu cần)',
        'Tư vấn dinh dưỡng 1-1',
        'Báo cáo sức khỏe chi tiết'
    ),
    'Tổng quát',
    'Hoạt động',
    7
);

-- 6. Liên kết các gói khám mới với chuyên khoa
-- Gói 5: Khám định kỳ
INSERT INTO goi_kham_chuyen_khoa (goi_kham_id, chuyen_khoa_id, thu_tu, bat_buoc) VALUES
(5, 1, 1, TRUE),   -- Nội khoa
(5, 14, 2, TRUE),  -- Tim mạch
(5, 12, 3, TRUE);  -- Chẩn đoán hình ảnh

-- Gói 6: Khám sức khỏe cho nữ
INSERT INTO goi_kham_chuyen_khoa (goi_kham_id, chuyen_khoa_id, thu_tu, bat_buoc) VALUES
(6, 1, 1, TRUE),   -- Nội khoa
(6, 3, 2, TRUE),   -- Sản phụ khoa
(6, 14, 3, TRUE),  -- Tim mạch
(6, 12, 4, TRUE);  -- Chẩn đoán hình ảnh

-- Gói 7: VIP
INSERT INTO goi_kham_chuyen_khoa (goi_kham_id, chuyen_khoa_id, thu_tu, bat_buoc) VALUES
(7, 1, 1, TRUE),   -- Nội khoa
(7, 14, 2, TRUE),  -- Tim mạch
(7, 10, 3, TRUE),  -- Thần kinh
(7, 15, 4, TRUE),  -- Tiêu hóa
(7, 12, 5, TRUE);  -- Chẩn đoán hình ảnh

-- 7. Verify kết quả
SELECT 
    g.id,
    g.ten_goi,
    FORMAT(g.gia_goi, 0) as gia,
    COUNT(gk.chuyen_khoa_id) as so_chuyen_khoa
FROM goi_kham_xin_viec g
LEFT JOIN goi_kham_chuyen_khoa gk ON g.id = gk.goi_kham_id
GROUP BY g.id, g.ten_goi, g.gia_goi
ORDER BY g.thu_tu_hien_thi;

-- 8. Xem chi tiết liên kết
SELECT 
    g.ten_goi as 'Gói Khám',
    ck.ten_chuyen_khoa as 'Chuyên Khoa',
    gk.thu_tu as 'Thứ Tự',
    IF(gk.bat_buoc, 'Bắt buộc', 'Không bắt buộc') as 'Yêu Cầu'
FROM goi_kham_chuyen_khoa gk
JOIN goi_kham_xin_viec g ON gk.goi_kham_id = g.id
JOIN chuyenkhoa ck ON gk.chuyen_khoa_id = ck.id
ORDER BY g.thu_tu_hien_thi, gk.thu_tu;

-- Done!
SELECT '✅ Đã tạo liên kết gói khám với chuyên khoa và thêm 3 gói khám mới!' as message;
