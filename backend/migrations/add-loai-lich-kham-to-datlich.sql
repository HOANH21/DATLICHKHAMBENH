-- Migration: Thêm trường loai_lich_kham và kham_dinh_ky_id vào bảng datlich
-- Ngày tạo: 07/11/2025
-- Mục đích: Phân biệt các loại lịch khám để bác sĩ dễ dàng nhận biết và xử lý

-- Bước 1: Thêm cột loai_lich_kham
ALTER TABLE datlich
ADD COLUMN loai_lich_kham ENUM(
    'Khám thường',
    'Khám định kỳ', 
    'Khám xin việc',
    'Tái khám'
) DEFAULT 'Khám thường' COMMENT 'Loại lịch khám để phân biệt mục đích khám'
AFTER trang_thai;

-- Bước 2: Thêm cột kham_dinh_ky_id để liên kết với chương trình khám định kỳ
ALTER TABLE datlich
ADD COLUMN kham_dinh_ky_id INT NULL COMMENT 'ID chương trình khám định kỳ (nếu là khám định kỳ)'
AFTER loai_lich_kham;

-- Bước 2b: Thêm cột kham_xin_viec_id
ALTER TABLE datlich
ADD COLUMN kham_xin_viec_id INT NULL COMMENT 'ID hồ sơ khám xin việc (nếu là khám xin việc)'
AFTER kham_dinh_ky_id;

-- Bước 3: Cập nhật dữ liệu cũ
-- Đánh dấu các lịch tái khám
UPDATE datlich 
SET loai_lich_kham = 'Tái khám'
WHERE la_tai_kham = 1;

-- Đánh dấu các lịch khám định kỳ (dựa vào ly_do_kham)
UPDATE datlich 
SET loai_lich_kham = 'Khám định kỳ'
WHERE ly_do_kham LIKE '%định kỳ%' OR ly_do_kham LIKE '%Định kỳ%';

-- Đánh dấu các lịch khám xin việc
UPDATE datlich 
SET loai_lich_kham = 'Khám xin việc'
WHERE ly_do_kham LIKE '%xin việc%' OR ly_do_kham LIKE '%tuyển dụng%' OR ly_do_kham LIKE '%lái xe%';

-- Bước 4: Tạo index để tăng hiệu suất truy vấn
CREATE INDEX idx_loai_lich_kham ON datlich(loai_lich_kham);
CREATE INDEX idx_kham_dinh_ky ON datlich(kham_dinh_ky_id);
CREATE INDEX idx_kham_xin_viec ON datlich(kham_xin_viec_id);

-- Bước 5: Thêm foreign key (nếu bảng kham_dinh_ky tồn tại)
ALTER TABLE datlich
ADD CONSTRAINT fk_datlich_kham_dinh_ky 
    FOREIGN KEY (kham_dinh_ky_id) 
    REFERENCES kham_dinh_ky(id) 
    ON DELETE SET NULL;

-- Kiểm tra kết quả
SELECT 
    loai_lich_kham,
    COUNT(*) as so_luong,
    COUNT(CASE WHEN trang_thai = 'Hoàn thành' THEN 1 END) as da_hoan_thanh
FROM datlich
GROUP BY loai_lich_kham
ORDER BY loai_lich_kham;
