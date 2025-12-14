-- Migration: Thêm trường loai_kham vào bảng chuyenkhoa
-- Mục đích: Phân loại chuyên khoa cho khám bệnh thường vs khám định kỳ/sức khỏe

-- Bước 1: Thêm cột loai_kham
ALTER TABLE chuyenkhoa 
ADD COLUMN loai_kham ENUM('kham_benh', 'kham_suc_khoe', 'tat_ca') 
DEFAULT 'kham_benh' 
AFTER trang_thai;

-- Bước 2: Cập nhật các chuyên khoa khám định kỳ/sức khỏe
UPDATE chuyenkhoa 
SET loai_kham = 'kham_suc_khoe' 
WHERE id IN (14, 15, 16);
-- ID 14: Khám Sức Khỏe Tổng Quát
-- ID 15: Giao Thông Vận Tải
-- ID 16: Y Tế Công Cộng

-- Bước 3: Kiểm tra kết quả
SELECT id, ten_chuyen_khoa, loai_kham 
FROM chuyenkhoa 
ORDER BY id;
