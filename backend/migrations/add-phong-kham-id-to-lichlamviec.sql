-- Thêm trường phong_kham_id vào bảng lichlamviec
-- Migration này tạo foreign key liên kết với bảng phongkham

ALTER TABLE lichlamviec
ADD COLUMN phong_kham_id INT NULL AFTER bac_si_id,
ADD CONSTRAINT fk_lichlamviec_phongkham 
    FOREIGN KEY (phong_kham_id) 
    REFERENCES phongkham(id) 
    ON DELETE SET NULL 
    ON UPDATE CASCADE;

-- Tạo index cho phong_kham_id để tăng hiệu suất query
CREATE INDEX idx_lichlamviec_phong_kham_id ON lichlamviec(phong_kham_id);

-- Di chuyển dữ liệu từ phong_kham (string) sang phong_kham_id (foreign key)
-- Nếu có data cũ, cần update thủ công hoặc để NULL
