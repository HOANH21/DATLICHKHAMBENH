-- Migration: Seed dữ liệu cho bảng lichlamviec
-- Ngày tạo: 2025-11-09
-- Mục đích: Thêm lịch làm việc cho tất cả bác sĩ

-- Bước 1: Xóa dữ liệu cũ nếu có
TRUNCATE TABLE lichlamviec;

-- Bước 2: Tạo stored procedure để generate lịch làm việc
DELIMITER //

CREATE PROCEDURE generate_lich_lam_viec_for_doctor(
    IN p_bac_si_id INT,
    IN p_from_date DATE,
    IN p_to_date DATE
)
BEGIN
    DECLARE current_date DATE;
    DECLARE day_of_week INT;
    
    SET current_date = p_from_date;
    
    WHILE current_date <= p_to_date DO
        SET day_of_week = DAYOFWEEK(current_date); -- 1=Sunday, 2=Monday, ..., 7=Saturday
        
        -- Chỉ tạo lịch cho thứ 2-6 (2-6) và thứ 7 sáng (7)
        IF day_of_week BETWEEN 2 AND 7 THEN
            IF day_of_week = 7 THEN
                -- Thứ 7: chỉ làm buổi sáng (8:00-12:00)
                INSERT INTO lichlamviec (
                    bac_si_id,
                    ngay_lam_viec,
                    gio_bat_dau,
                    gio_ket_thuc,
                    so_benh_nhan_toi_da,
                    trang_thai,
                    ghi_chu
                ) VALUES (
                    p_bac_si_id,
                    current_date,
                    '08:00:00',
                    '12:00:00',
                    10,
                    'Có thể đặt',
                    'Thứ 7 chỉ làm buổi sáng'
                );
            ELSE
                -- Thứ 2-6: làm cả ngày (8:00-17:00)
                INSERT INTO lichlamviec (
                    bac_si_id,
                    ngay_lam_viec,
                    gio_bat_dau,
                    gio_ket_thuc,
                    so_benh_nhan_toi_da,
                    trang_thai,
                    ghi_chu
                ) VALUES (
                    p_bac_si_id,
                    current_date,
                    '08:00:00',
                    '17:00:00',
                    20,
                    'Có thể đặt',
                    NULL
                );
            END IF;
        END IF;
        
        SET current_date = DATE_ADD(current_date, INTERVAL 1 DAY);
    END WHILE;
END //

DELIMITER ;

-- Bước 3: Generate lịch làm việc cho tất cả bác sĩ (3 tháng tới)
DELIMITER //

CREATE PROCEDURE generate_all_doctors_schedule()
BEGIN
    DECLARE done INT DEFAULT FALSE;
    DECLARE v_bac_si_id INT;
    DECLARE v_from_date DATE;
    DECLARE v_to_date DATE;
    
    DECLARE cur CURSOR FOR 
        SELECT id FROM bacsi WHERE trang_thai = 'Đang hoạt động';
    
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;
    
    SET v_from_date = CURDATE();
    SET v_to_date = DATE_ADD(CURDATE(), INTERVAL 90 DAY); -- 3 tháng
    
    OPEN cur;
    
    read_loop: LOOP
        FETCH cur INTO v_bac_si_id;
        IF done THEN
            LEAVE read_loop;
        END IF;
        
        CALL generate_lich_lam_viec_for_doctor(v_bac_si_id, v_from_date, v_to_date);
    END LOOP;
    
    CLOSE cur;
END //

DELIMITER ;

-- Bước 4: Chạy procedure để generate
CALL generate_all_doctors_schedule();

-- Bước 5: Xóa ngày nghỉ lễ khỏi lịch làm việc
DELETE FROM lichlamviec 
WHERE ngay_lam_viec IN (
    SELECT ngay_nghi 
    FROM ngay_nghi 
    WHERE trang_thai = 'Hoạt động'
);

-- Bước 6: Tạo stored procedure để validate lịch làm việc
DELIMITER //

CREATE PROCEDURE validate_bac_si_availability(
    IN p_bac_si_id INT,
    IN p_ngay_kham DATE,
    IN p_gio_kham TIME,
    OUT p_is_available BOOLEAN,
    OUT p_error_message VARCHAR(500)
)
BEGIN
    DECLARE lich_count INT;
    DECLARE so_benh_nhan_da_dat INT;
    DECLARE so_benh_nhan_toi_da INT;
    
    -- Check xem có lịch làm việc không
    SELECT COUNT(*), COALESCE(MAX(so_benh_nhan_toi_da), 0)
    INTO lich_count, so_benh_nhan_toi_da
    FROM lichlamviec
    WHERE bac_si_id = p_bac_si_id
      AND ngay_lam_viec = p_ngay_kham
      AND p_gio_kham BETWEEN gio_bat_dau AND gio_ket_thuc
      AND trang_thai = 'Có thể đặt';
    
    IF lich_count = 0 THEN
        SET p_is_available = FALSE;
        SET p_error_message = 'Bác sĩ không làm việc vào thời gian này';
        
    ELSE
        -- Check số lượng bệnh nhân đã đặt
        SELECT COUNT(*)
        INTO so_benh_nhan_da_dat
        FROM datlich
        WHERE bac_si_id = p_bac_si_id
          AND ngay_kham = p_ngay_kham
          AND trang_thai NOT IN ('Đã hủy');
        
        IF so_benh_nhan_da_dat >= so_benh_nhan_toi_da THEN
            SET p_is_available = FALSE;
            SET p_error_message = CONCAT('Bác sĩ đã đầy lịch (', so_benh_nhan_da_dat, '/', so_benh_nhan_toi_da, ')');
        ELSE
            SET p_is_available = TRUE;
            SET p_error_message = NULL;
        END IF;
    END IF;
END //

DELIMITER ;

-- Bước 7: Tạo view để xem lịch làm việc
CREATE OR REPLACE VIEW v_lich_lam_viec_bac_si AS
SELECT 
    llv.id,
    llv.ngay_lam_viec,
    DAYNAME(llv.ngay_lam_viec) as thu,
    llv.gio_bat_dau,
    llv.gio_ket_thuc,
    bs.ma_bac_si,
    nd.ho_ten as ten_bac_si,
    ck.ten_chuyen_khoa,
    llv.so_benh_nhan_toi_da,
    COUNT(dl.id) as so_benh_nhan_da_dat,
    (llv.so_benh_nhan_toi_da - COUNT(dl.id)) as so_slot_con_lai,
    llv.trang_thai,
    llv.ghi_chu
FROM lichlamviec llv
JOIN bacsi bs ON llv.bac_si_id = bs.id
JOIN nguoidung nd ON bs.nguoi_dung_id = nd.id
LEFT JOIN chuyenkhoa ck ON bs.chuyen_khoa_id = ck.id
LEFT JOIN datlich dl ON llv.bac_si_id = dl.bac_si_id 
    AND llv.ngay_lam_viec = dl.ngay_kham
    AND dl.trang_thai NOT IN ('Đã hủy')
GROUP BY llv.id, llv.ngay_lam_viec, llv.gio_bat_dau, llv.gio_ket_thuc,
         bs.ma_bac_si, nd.ho_ten, ck.ten_chuyen_khoa, 
         llv.so_benh_nhan_toi_da, llv.trang_thai, llv.ghi_chu;

-- Bước 8: Tạo stored procedure để cập nhật trạng thái lịch làm việc
DELIMITER //

CREATE PROCEDURE update_lich_lam_viec_status()
BEGIN
    -- Đánh dấu đã đầy cho lịch đã full
    UPDATE lichlamviec llv
    SET llv.trang_thai = 'Đã đầy'
    WHERE llv.trang_thai = 'Có thể đặt'
      AND (
          SELECT COUNT(*)
          FROM datlich dl
          WHERE dl.bac_si_id = llv.bac_si_id
            AND dl.ngay_kham = llv.ngay_lam_viec
            AND dl.trang_thai NOT IN ('Đã hủy')
      ) >= llv.so_benh_nhan_toi_da;
    
    -- Khôi phục lại "Có thể đặt" nếu còn slot
    UPDATE lichlamviec llv
    SET llv.trang_thai = 'Có thể đặt'
    WHERE llv.trang_thai = 'Đã đầy'
      AND (
          SELECT COUNT(*)
          FROM datlich dl
          WHERE dl.bac_si_id = llv.bac_si_id
            AND dl.ngay_kham = llv.ngay_lam_viec
            AND dl.trang_thai NOT IN ('Đã hủy')
      ) < llv.so_benh_nhan_toi_da;
END //

DELIMITER ;

-- Bước 9: Tạo event để tự động update trạng thái (chạy mỗi giờ)
-- Lưu ý: Cần enable event scheduler: SET GLOBAL event_scheduler = ON;

CREATE EVENT IF NOT EXISTS update_lich_lam_viec_hourly
ON SCHEDULE EVERY 1 HOUR
DO
    CALL update_lich_lam_viec_status();

-- Bước 10: Test
-- CALL validate_bac_si_availability(1, '2025-11-10', '10:00:00', @available, @error);
-- SELECT @available, @error;

-- SELECT * FROM v_lich_lam_viec_bac_si 
-- WHERE ngay_lam_viec BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL 7 DAY)
-- ORDER BY ngay_lam_viec, ten_bac_si;

-- ROLLBACK INSTRUCTIONS
-- DROP EVENT IF EXISTS update_lich_lam_viec_hourly;
-- DROP PROCEDURE IF EXISTS update_lich_lam_viec_status;
-- DROP VIEW IF EXISTS v_lich_lam_viec_bac_si;
-- DROP PROCEDURE IF EXISTS validate_bac_si_availability;
-- DROP PROCEDURE IF EXISTS generate_all_doctors_schedule;
-- DROP PROCEDURE IF EXISTS generate_lich_lam_viec_for_doctor;
-- TRUNCATE TABLE lichlamviec;
