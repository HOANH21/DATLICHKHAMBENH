-- Migration: Fix Race Condition trong ma_dat_lich
-- Ngày tạo: 2025-11-09
-- Mục đích: Thay đổi cách generate mã đặt lịch để tránh duplicate

-- Bước 1: Backup dữ liệu hiện có
CREATE TABLE datlich_backup_20251109 AS SELECT * FROM datlich;

-- Bước 2: Thêm cột để lưu sequence số
ALTER TABLE datlich 
ADD COLUMN ma_sequence INT COMMENT 'Số thứ tự tự động tăng' AFTER ma_dat_lich;

-- Bước 3: Cập nhật sequence cho các record hiện có
SET @row_number = 0;
UPDATE datlich 
SET ma_sequence = (@row_number:=@row_number + 1)
ORDER BY id;

-- Bước 4: Thêm index unique cho ma_dat_lich (nếu chưa có)
-- ALTER TABLE datlich ADD UNIQUE KEY unique_ma_dat_lich (ma_dat_lich);

-- Bước 5: Tạo function để generate mã đặt lịch mới
DELIMITER //

CREATE FUNCTION generate_ma_dat_lich() 
RETURNS VARCHAR(30)
DETERMINISTIC
BEGIN
    DECLARE new_ma VARCHAR(30);
    DECLARE current_timestamp BIGINT;
    DECLARE random_suffix INT;
    
    -- Sử dụng timestamp + random để tạo mã unique
    SET current_timestamp = UNIX_TIMESTAMP() * 1000;
    SET random_suffix = FLOOR(1000 + RAND() * 9000);
    SET new_ma = CONCAT('DL', current_timestamp, random_suffix);
    
    RETURN new_ma;
END //

DELIMITER ;

-- Bước 6: Tạo stored procedure để insert datlich
DELIMITER //

CREATE PROCEDURE insert_dat_lich(
    IN p_benh_nhan_id INT,
    IN p_bac_si_id INT,
    IN p_chuyen_khoa_id INT,
    IN p_ngay_kham DATE,
    IN p_gio_kham TIME,
    IN p_ly_do_kham TEXT,
    OUT p_ma_dat_lich VARCHAR(30),
    OUT p_dat_lich_id INT
)
BEGIN
    DECLARE max_retries INT DEFAULT 3;
    DECLARE retry_count INT DEFAULT 0;
    DECLARE continue_loop BOOLEAN DEFAULT TRUE;
    
    WHILE continue_loop AND retry_count < max_retries DO
        BEGIN
            DECLARE CONTINUE HANDLER FOR 1062 -- Duplicate key error
            BEGIN
                SET retry_count = retry_count + 1;
                IF retry_count >= max_retries THEN
                    SET continue_loop = FALSE;
                    SIGNAL SQLSTATE '45000'
                        SET MESSAGE_TEXT = 'Không thể tạo mã đặt lịch sau 3 lần thử';
                END IF;
            END;
            
            -- Generate mã mới
            SET p_ma_dat_lich = generate_ma_dat_lich();
            
            -- Insert vào database
            INSERT INTO datlich (
                ma_dat_lich,
                benh_nhan_id,
                bac_si_id,
                chuyen_khoa_id,
                ngay_kham,
                gio_kham,
                ly_do_kham,
                trang_thai,
                ngay_dat
            ) VALUES (
                p_ma_dat_lich,
                p_benh_nhan_id,
                p_bac_si_id,
                p_chuyen_khoa_id,
                p_ngay_kham,
                p_gio_kham,
                p_ly_do_kham,
                '',
                NOW()
            );
            
            SET p_dat_lich_id = LAST_INSERT_ID();
            SET continue_loop = FALSE;
        END;
    END WHILE;
END //

DELIMITER ;

-- Bước 7: Tạo trigger để auto-generate ma_dat_lich nếu không được cung cấp
DELIMITER //

CREATE TRIGGER before_insert_datlich
BEFORE INSERT ON datlich
FOR EACH ROW
BEGIN
    IF NEW.ma_dat_lich IS NULL OR NEW.ma_dat_lich = '' THEN
        SET NEW.ma_dat_lich = generate_ma_dat_lich();
    END IF;
END //

DELIMITER ;

-- Bước 8: Test function
-- SELECT generate_ma_dat_lich() as test_ma;
-- CALL insert_dat_lich(1, 1, 1, '2025-11-10', '08:00:00', 'Test', @ma, @id);
-- SELECT @ma, @id;

-- ROLLBACK INSTRUCTIONS
-- Nếu cần rollback:
-- DROP FUNCTION IF EXISTS generate_ma_dat_lich;
-- DROP PROCEDURE IF EXISTS insert_dat_lich;
-- DROP TRIGGER IF EXISTS before_insert_datlich;
-- ALTER TABLE datlich DROP COLUMN ma_sequence;
-- INSERT INTO datlich SELECT * FROM datlich_backup_20251109;
-- DROP TABLE datlich_backup_20251109;
