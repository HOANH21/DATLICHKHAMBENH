-- Migration: Thêm các cột và constraints cho cải thiện
-- Ngày tạo: 2025-11-09

-- Bước 1: Thêm cột phi_huy vào bảng datlich
ALTER TABLE datlich 
ADD COLUMN phi_huy DECIMAL(10,2) DEFAULT 0 COMMENT 'Phí hủy lịch (VNĐ)' AFTER ly_do_huy;

-- Bước 2: Thêm cột token_expiry vào nguoidung
ALTER TABLE nguoidung 
ADD COLUMN token_expiry DATETIME COMMENT 'Thời gian hết hạn token xác thực' AFTER token_xac_thuc;

-- Bước 3: Tạo bảng lich_su_dat_lich để audit
CREATE TABLE IF NOT EXISTS lich_su_dat_lich (
    id INT PRIMARY KEY AUTO_INCREMENT,
    dat_lich_id INT NOT NULL COMMENT 'ID lịch khám',
    nguoi_thao_tac_id INT COMMENT 'ID người thực hiện thao tác',
    hanh_dong ENUM('Tạo mới', 'Cập nhật', 'Hủy', 'Xác nhận', 'Hoàn thành', 'Từ chối') NOT NULL,
    trang_thai_cu VARCHAR(50) COMMENT 'Trạng thái cũ',
    trang_thai_moi VARCHAR(50) COMMENT 'Trạng thái mới',
    du_lieu_cu TEXT COMMENT 'JSON của dữ liệu cũ',
    du_lieu_moi TEXT COMMENT 'JSON của dữ liệu mới',
    ghi_chu TEXT COMMENT 'Ghi chú thay đổi',
    ip_address VARCHAR(45) COMMENT 'IP của người thao tác',
    user_agent VARCHAR(255) COMMENT 'Trình duyệt',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (dat_lich_id) REFERENCES datlich(id) ON DELETE CASCADE,
    FOREIGN KEY (nguoi_thao_tac_id) REFERENCES nguoidung(id) ON DELETE SET NULL,
    INDEX idx_lich_su_dat_lich (dat_lich_id, created_at),
    INDEX idx_lich_su_hanh_dong (hanh_dong, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bước 4: Tạo trigger để tự động log khi update datlich
DELIMITER //

CREATE TRIGGER after_update_datlich
AFTER UPDATE ON datlich
FOR EACH ROW
BEGIN
    DECLARE v_hanh_dong VARCHAR(50);
    
    -- Xác định hành động
    IF NEW.trang_thai != OLD.trang_thai THEN
        CASE NEW.trang_thai
            WHEN 'Đã xác nhận' THEN SET v_hanh_dong = 'Xác nhận';
            WHEN 'Đã hủy' THEN SET v_hanh_dong = 'Hủy';
            WHEN 'Hoàn thành' THEN SET v_hanh_dong = 'Hoàn thành';
            ELSE SET v_hanh_dong = 'Cập nhật';
        END CASE;
        
        INSERT INTO lich_su_dat_lich (
            dat_lich_id,
            nguoi_thao_tac_id,
            hanh_dong,
            trang_thai_cu,
            trang_thai_moi,
            ghi_chu
        ) VALUES (
            NEW.id,
            NULL, -- Sẽ được update từ application
            v_hanh_dong,
            OLD.trang_thai,
            NEW.trang_thai,
            NEW.ly_do_huy
        );
    END IF;
END //

DELIMITER ;

-- Bước 5: Thêm các indexes để tăng performance
CREATE INDEX idx_datlich_benh_nhan_ngay ON datlich(benh_nhan_id, ngay_kham)
    COMMENT 'Tìm lịch của bệnh nhân theo ngày';

CREATE INDEX idx_datlich_bacsi_ngay ON datlich(bac_si_id, ngay_kham, trang_thai)
    COMMENT 'Tìm lịch của bác sĩ theo ngày';

CREATE INDEX idx_datlich_ngay_trang_thai ON datlich(ngay_kham, trang_thai)
    COMMENT 'Tìm lịch theo ngày và trạng thái';

CREATE INDEX idx_hosobenhan_ngay ON hosobenhan(ngay_kham)
    COMMENT 'Tìm hồ sơ theo ngày khám';

CREATE INDEX idx_thanhtoan_ngay ON thanhtoan(ngay_thanh_toan, trang_thai)
    COMMENT 'Báo cáo thanh toán theo ngày';

-- Bước 6: Thêm fulltext index cho tìm kiếm
CREATE FULLTEXT INDEX idx_fulltext_hosobenhan 
ON hosobenhan(chan_doan, trieu_chung, ke_hoach_dieu_tri)
    COMMENT 'Full-text search cho hồ sơ bệnh án';

CREATE FULLTEXT INDEX idx_fulltext_thongbao
ON thongbao(tieu_de, noi_dung)
    COMMENT 'Full-text search cho thông báo';

-- Bước 7: Thêm constraint để validate dữ liệu
-- Không cho phép đặt lịch quá khứ
ALTER TABLE datlich 
ADD CONSTRAINT chk_datlich_ngay_kham 
CHECK (ngay_kham >= CURDATE());

-- Số điện thoại phải đúng format
ALTER TABLE nguoidung 
ADD CONSTRAINT chk_nguoidung_sdt 
CHECK (so_dien_thoai REGEXP '^[0-9]{10,11}$' OR so_dien_thoai IS NULL);

-- Email phải đúng format
ALTER TABLE nguoidung 
ADD CONSTRAINT chk_nguoidung_email 
CHECK (email REGEXP '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$');

-- Giờ khám phải trong khung giờ làm việc
ALTER TABLE datlich 
ADD CONSTRAINT chk_datlich_gio_kham 
CHECK (gio_kham BETWEEN '07:00:00' AND '18:00:00');

-- Số sao đánh giá từ 1-5
ALTER TABLE danhgia 
ADD CONSTRAINT chk_danhgia_so_sao 
CHECK (so_sao BETWEEN 1 AND 5);

-- Bước 8: Thêm cột để tracking
ALTER TABLE datlich 
ADD COLUMN ip_address VARCHAR(45) COMMENT 'IP đặt lịch' AFTER nguoi_than_quan_he,
ADD COLUMN user_agent VARCHAR(255) COMMENT 'Trình duyệt' AFTER ip_address;

-- Bước 9: Tạo stored procedure để hủy lịch có validate
DELIMITER //

CREATE PROCEDURE huy_dat_lich(
    IN p_dat_lich_id INT,
    IN p_nguoi_huy_id INT,
    IN p_ly_do_huy TEXT,
    OUT p_phi_huy DECIMAL(10,2),
    OUT p_error_message VARCHAR(500)
)
BEGIN
    DECLARE v_ngay_kham DATE;
    DECLARE v_gio_kham TIME;
    DECLARE v_trang_thai VARCHAR(50);
    DECLARE v_so_gio_con_lai INT;
    
    -- Lấy thông tin lịch khám
    SELECT ngay_kham, gio_kham, trang_thai
    INTO v_ngay_kham, v_gio_kham, v_trang_thai
    FROM datlich
    WHERE id = p_dat_lich_id;
    
    -- Validate
    IF v_trang_thai = 'Đã hủy' THEN
        SET p_error_message = 'Lịch khám đã được hủy trước đó';
        SET p_phi_huy = 0;
        
    ELSEIF v_trang_thai = 'Hoàn thành' THEN
        SET p_error_message = 'Không thể hủy lịch đã hoàn thành';
        SET p_phi_huy = 0;
        
    ELSE
        -- Tính số giờ còn lại
        SET v_so_gio_con_lai = TIMESTAMPDIFF(
            HOUR, 
            NOW(), 
            CONCAT(v_ngay_kham, ' ', v_gio_kham)
        );
        
        -- Check chính sách hủy
        IF v_so_gio_con_lai < 2 THEN
            SET p_error_message = 'Không thể hủy lịch trong vòng 2 giờ trước giờ khám';
            SET p_phi_huy = 0;
            
        ELSE
            -- Tính phí hủy
            IF v_so_gio_con_lai >= 24 THEN
                SET p_phi_huy = 0; -- Miễn phí nếu hủy trước 24h
            ELSE
                SET p_phi_huy = 50000; -- Phí 50k nếu hủy trong vòng 2-24h
            END IF;
            
            -- Cập nhật trạng thái
            UPDATE datlich
            SET trang_thai = 'Đã hủy',
                ly_do_huy = p_ly_do_huy,
                phi_huy = p_phi_huy,
                ngay_cap_nhat = NOW()
            WHERE id = p_dat_lich_id;
            
            -- Log vào lich_su_dat_lich
            INSERT INTO lich_su_dat_lich (
                dat_lich_id,
                nguoi_thao_tac_id,
                hanh_dong,
                trang_thai_cu,
                trang_thai_moi,
                ghi_chu
            ) VALUES (
                p_dat_lich_id,
                p_nguoi_huy_id,
                'Hủy',
                v_trang_thai,
                'Đã hủy',
                CONCAT('Lý do: ', p_ly_do_huy, '. Phí hủy: ', p_phi_huy, ' VNĐ')
            );
            
            SET p_error_message = NULL;
        END IF;
    END IF;
END //

DELIMITER ;

-- Bước 10: Tạo view để thống kê
CREATE OR REPLACE VIEW v_thong_ke_dat_lich AS
SELECT 
    DATE(ngay_dat) as ngay,
    COUNT(*) as tong_lich_dat,
    SUM(CASE WHEN trang_thai = 'Đã xác nhận' THEN 1 ELSE 0 END) as da_xac_nhan,
    SUM(CASE WHEN trang_thai = 'Hoàn thành' THEN 1 ELSE 0 END) as hoan_thanh,
    SUM(CASE WHEN trang_thai = 'Đã hủy' THEN 1 ELSE 0 END) as da_huy,
    SUM(CASE WHEN trang_thai = '' THEN 1 ELSE 0 END) as cho_xac_nhan,
    ROUND(SUM(CASE WHEN trang_thai = 'Hoàn thành' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) as ty_le_thanh_cong
FROM datlich
GROUP BY DATE(ngay_dat)
ORDER BY ngay DESC;

-- ROLLBACK INSTRUCTIONS
/*
DROP TRIGGER IF EXISTS after_update_datlich;
DROP PROCEDURE IF EXISTS huy_dat_lich;
DROP VIEW IF EXISTS v_thong_ke_dat_lich;
DROP TABLE IF EXISTS lich_su_dat_lich;

ALTER TABLE datlich DROP COLUMN phi_huy;
ALTER TABLE datlich DROP COLUMN ip_address;
ALTER TABLE datlich DROP COLUMN user_agent;
ALTER TABLE nguoidung DROP COLUMN token_expiry;

ALTER TABLE datlich DROP CONSTRAINT chk_datlich_ngay_kham;
ALTER TABLE datlich DROP CONSTRAINT chk_datlich_gio_kham;
ALTER TABLE nguoidung DROP CONSTRAINT chk_nguoidung_sdt;
ALTER TABLE nguoidung DROP CONSTRAINT chk_nguoidung_email;
ALTER TABLE danhgia DROP CONSTRAINT chk_danhgia_so_sao;

DROP INDEX idx_datlich_benh_nhan_ngay ON datlich;
DROP INDEX idx_datlich_bacsi_ngay ON datlich;
DROP INDEX idx_datlich_ngay_trang_thai ON datlich;
DROP INDEX idx_hosobenhan_ngay ON hosobenhan;
DROP INDEX idx_thanhtoan_ngay ON thanhtoan;
DROP INDEX idx_fulltext_hosobenhan ON hosobenhan;
DROP INDEX idx_fulltext_thongbao ON thongbao;
*/
