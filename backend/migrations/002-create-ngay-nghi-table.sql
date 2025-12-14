-- Migration: Tạo bảng ngày nghỉ lễ
-- Ngày tạo: 2025-11-09
-- Mục đích: Quản lý ngày nghỉ lễ để validate đặt lịch

-- Bước 1: Tạo bảng ngay_nghi
CREATE TABLE IF NOT EXISTS ngay_nghi (
    id INT PRIMARY KEY AUTO_INCREMENT,
    ten_ngay_nghi VARCHAR(200) NOT NULL COMMENT 'Tên ngày lễ',
    ngay_nghi DATE NOT NULL COMMENT 'Ngày nghỉ',
    loai ENUM('Lễ quốc gia', 'Nghỉ phép', 'Bảo trì hệ thống', 'Khác') DEFAULT 'Lễ quốc gia',
    la_nghi_hang_nam BOOLEAN DEFAULT TRUE COMMENT 'Lặp lại hàng năm (chỉ xét tháng/ngày)',
    ghi_chu TEXT,
    trang_thai ENUM('Hoạt động', 'Đã hủy') DEFAULT 'Hoạt động',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bước 2: Tạo index
CREATE UNIQUE INDEX idx_ngay_nghi_date ON ngay_nghi(ngay_nghi, trang_thai);
CREATE INDEX idx_ngay_nghi_loai ON ngay_nghi(loai);

-- Bước 3: Seed dữ liệu cho năm 2025-2026
INSERT INTO ngay_nghi (ten_ngay_nghi, ngay_nghi, loai, la_nghi_hang_nam, ghi_chu) VALUES
-- Năm 2025
('Tết Dương lịch 2025', '2025-01-01', 'Lễ quốc gia', TRUE, 'Ngày đầu năm mới'),
('Tết Âm lịch 2025 - 29 Tết', '2025-01-28', 'Lễ quốc gia', FALSE, 'Tết Nguyên Đán'),
('Tết Âm lịch 2025 - Mùng 1', '2025-01-29', 'Lễ quốc gia', FALSE, 'Mùng 1 Tết'),
('Tết Âm lịch 2025 - Mùng 2', '2025-01-30', 'Lễ quốc gia', FALSE, 'Mùng 2 Tết'),
('Tết Âm lịch 2025 - Mùng 3', '2025-01-31', 'Lễ quốc gia', FALSE, 'Mùng 3 Tết'),
('Tết Âm lịch 2025 - Mùng 4', '2025-02-01', 'Lễ quốc gia', FALSE, 'Mùng 4 Tết'),
('Tết Âm lịch 2025 - Mùng 5', '2025-02-02', 'Lễ quốc gia', FALSE, 'Mùng 5 Tết'),
('Giỗ Tổ Hùng Vương 2025', '2025-04-18', 'Lễ quốc gia', FALSE, '10/3 Âm lịch'),
('Giải phóng miền Nam 2025', '2025-04-30', 'Lễ quốc gia', TRUE, '30/4 hàng năm'),
('Quốc tế Lao động 2025', '2025-05-01', 'Lễ quốc gia', TRUE, '1/5 hàng năm'),
('Quốc khánh 2025', '2025-09-02', 'Lễ quốc gia', TRUE, '2/9 hàng năm'),

-- Năm 2026
('Tết Dương lịch 2026', '2026-01-01', 'Lễ quốc gia', TRUE, 'Ngày đầu năm mới'),
('Tết Âm lịch 2026 - 29 Tết', '2026-02-16', 'Lễ quốc gia', FALSE, 'Tết Nguyên Đán'),
('Tết Âm lịch 2026 - Mùng 1', '2026-02-17', 'Lễ quốc gia', FALSE, 'Mùng 1 Tết'),
('Tết Âm lịch 2026 - Mùng 2', '2026-02-18', 'Lễ quốc gia', FALSE, 'Mùng 2 Tết'),
('Tết Âm lịch 2026 - Mùng 3', '2026-02-19', 'Lễ quốc gia', FALSE, 'Mùng 3 Tết'),
('Tết Âm lịch 2026 - Mùng 4', '2026-02-20', 'Lễ quốc gia', FALSE, 'Mùng 4 Tết'),
('Tết Âm lịch 2026 - Mùng 5', '2026-02-21', 'Lễ quốc gia', FALSE, 'Mùng 5 Tết'),
('Giỗ Tổ Hùng Vương 2026', '2026-04-07', 'Lễ quốc gia', FALSE, '10/3 Âm lịch'),
('Giải phóng miền Nam 2026', '2026-04-30', 'Lễ quốc gia', TRUE, '30/4 hàng năm'),
('Quốc tế Lao động 2026', '2026-05-01', 'Lễ quốc gia', TRUE, '1/5 hàng năm'),
('Quốc khánh 2026', '2026-09-02', 'Lễ quốc gia', TRUE, '2/9 hàng năm');

-- Bước 4: Tạo stored procedure để check ngày nghỉ
DELIMITER //

CREATE PROCEDURE check_ngay_nghi(
    IN p_ngay_kham DATE,
    OUT p_is_holiday BOOLEAN,
    OUT p_ten_ngay_nghi VARCHAR(200)
)
BEGIN
    DECLARE holiday_count INT;
    
    -- Check exact date
    SELECT COUNT(*), COALESCE(MAX(ten_ngay_nghi), '') 
    INTO holiday_count, p_ten_ngay_nghi
    FROM ngay_nghi 
    WHERE ngay_nghi = p_ngay_kham 
      AND trang_thai = 'Hoạt động';
    
    -- Check recurring holiday (same month and day)
    IF holiday_count = 0 THEN
        SELECT COUNT(*), COALESCE(MAX(ten_ngay_nghi), '')
        INTO holiday_count, p_ten_ngay_nghi
        FROM ngay_nghi 
        WHERE MONTH(ngay_nghi) = MONTH(p_ngay_kham)
          AND DAY(ngay_nghi) = DAY(p_ngay_kham)
          AND la_nghi_hang_nam = TRUE
          AND trang_thai = 'Hoạt động';
    END IF;
    
    SET p_is_holiday = (holiday_count > 0);
END //

DELIMITER ;

-- Bước 5: Tạo function để check có phải ngày nghỉ không
DELIMITER //

CREATE FUNCTION is_holiday(p_ngay_kham DATE) 
RETURNS BOOLEAN
DETERMINISTIC
BEGIN
    DECLARE holiday_count INT;
    
    -- Check exact date
    SELECT COUNT(*) INTO holiday_count
    FROM ngay_nghi 
    WHERE ngay_nghi = p_ngay_kham 
      AND trang_thai = 'Hoạt động';
    
    -- Check recurring holiday
    IF holiday_count = 0 THEN
        SELECT COUNT(*) INTO holiday_count
        FROM ngay_nghi 
        WHERE MONTH(ngay_nghi) = MONTH(p_ngay_kham)
          AND DAY(ngay_nghi) = DAY(p_ngay_kham)
          AND la_nghi_hang_nam = TRUE
          AND trang_thai = 'Hoạt động';
    END IF;
    
    RETURN (holiday_count > 0);
END //

DELIMITER ;

-- Bước 6: Test
-- SELECT is_holiday('2025-01-01') as is_new_year;  -- Should return 1 (TRUE)
-- SELECT is_holiday('2025-04-30') as is_liberation; -- Should return 1 (TRUE)
-- SELECT is_holiday('2025-11-10') as is_normal_day; -- Should return 0 (FALSE)

-- CALL check_ngay_nghi('2025-01-01', @is_holiday, @ten);
-- SELECT @is_holiday, @ten;

-- ROLLBACK INSTRUCTIONS
-- DROP FUNCTION IF EXISTS is_holiday;
-- DROP PROCEDURE IF EXISTS check_ngay_nghi;
-- DROP TABLE IF EXISTS ngay_nghi;
