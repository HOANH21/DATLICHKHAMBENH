-- Thêm các chuyên khoa còn thiếu cho tính năng Khám Định Kỳ và Khám Xin Việc
-- Không xóa hoặc cập nhật các chuyên khoa hiện có

-- Kiểm tra và thêm các chuyên khoa mới
INSERT INTO chuyenkhoa (ten_chuyen_khoa, mo_ta, trang_thai, ngay_tao)
SELECT * FROM (
    -- ID 9: Cơ Xương Khớp (cho khám xương khớp định kỳ)
    SELECT 'Cơ Xương Khớp' AS ten_chuyen_khoa, 
           'Chuyên khoa khám và điều trị các bệnh lý về cơ, xương, khớp' AS mo_ta,
           'Hoạt động' AS trang_thai,
           NOW() AS ngay_tao
    UNION ALL
    -- ID 10: Gan Mật (cho khám gan mật định kỳ)
    SELECT 'Gan Mật',
           'Chuyên khoa khám và điều trị các bệnh lý về gan, mật',
           'Hoạt động',
           NOW()
    UNION ALL
    -- ID 11: Nội Tiết (cho khám tiểu đường định kỳ)
    SELECT 'Nội Tiết',
           'Chuyên khoa khám và điều trị các bệnh lý về nội tiết, tiểu đường',
           'Hoạt động',
           NOW()
    UNION ALL
    -- ID 12: Phụ Khoa (cho khám phụ khoa định kỳ)
    SELECT 'Phụ Khoa',
           'Chuyên khoa khám và điều trị các bệnh lý phụ khoa',
           'Hoạt động',
           NOW()
    UNION ALL
    -- ID 13: Răng Hàm Mặt (cho khám răng định kỳ)
    SELECT 'Răng Hàm Mặt',
           'Chuyên khoa khám và điều trị các bệnh lý về răng, hàm, mặt',
           'Hoạt động',
           NOW()
    UNION ALL
    -- ID 14: Khám Sức Khỏe Tổng Quát (cho khám tổng quát, xin việc)
    SELECT 'Khám Sức Khỏe Tổng Quát',
           'Khám sức khỏe tổng quát, định kỳ, xin việc',
           'Hoạt động',
           NOW()
    UNION ALL
    -- ID 15: Giao Thông Vận Tải (cho khám lái xe)
    SELECT 'Giao Thông Vận Tải',
           'Khám sức khỏe cho lái xe các loại, cấp giấy phép lái xe',
           'Hoạt động',
           NOW()
    UNION ALL
    -- ID 16: Y Tế Công Cộng (cho khám ngành thực phẩm)
    SELECT 'Y Tế Công Cộng',
           'Khám sức khỏe cho ngành thực phẩm, dịch vụ ăn uống',
           'Hoạt động',
           NOW()
) AS new_chuyen_khoa
WHERE NOT EXISTS (
    SELECT 1 FROM chuyenkhoa WHERE ten_chuyen_khoa = new_chuyen_khoa.ten_chuyen_khoa
);

-- Kiểm tra kết quả
SELECT id, ten_chuyen_khoa, mo_ta 
FROM chuyenkhoa 
ORDER BY id;
