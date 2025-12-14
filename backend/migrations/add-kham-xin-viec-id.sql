-- Thêm cột kham_xin_viec_id vào bảng thanhtoan để link với lịch khám
ALTER TABLE thanhtoan 
ADD COLUMN kham_xin_viec_id INT NULL,
ADD CONSTRAINT fk_thanhtoan_khamxinviec 
FOREIGN KEY (kham_xin_viec_id) REFERENCES kham_xin_viec(id) 
ON DELETE SET NULL;

-- Kiểm tra kết quả
DESCRIBE thanhtoan;
