-- Script: Setup dữ liệu mẫu cho thanh toán online
-- Date: 2025-11-12

USE datlichkhambenh_bd;

-- 1. Tạo bảng goi_kham_xin_viec (nếu chưa có)
CREATE TABLE IF NOT EXISTS goi_kham_xin_viec (
    id INT PRIMARY KEY AUTO_INCREMENT,
    ten_goi VARCHAR(255) NOT NULL COMMENT 'Tên gói khám',
    mo_ta TEXT COMMENT 'Mô tả chi tiết gói khám',
    gia_goi DECIMAL(10,2) NOT NULL DEFAULT 0 COMMENT 'Giá gói khám cố định',
    yeu_cau_thanh_toan_truoc BOOLEAN DEFAULT TRUE COMMENT 'Bắt buộc thanh toán online trước',
    mo_ta_gia TEXT COMMENT 'Mô tả chi tiết về giá và ưu đãi',
    noi_dung_kham JSON COMMENT 'Danh sách các hạng mục khám trong gói',
    loai_hinh ENUM('Tổng quát', 'Lái xe', 'Xuất khẩu lao động', 'Khác') DEFAULT 'Tổng quát',
    trang_thai ENUM('Hoạt động', 'Tạm dừng') DEFAULT 'Hoạt động',
    thu_tu_hien_thi INT DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_trang_thai (trang_thai),
    INDEX idx_loai_hinh (loai_hinh),
    INDEX idx_thu_tu (thu_tu_hien_thi)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='Bảng gói khám xin việc';

-- 2. Insert dữ liệu mẫu cho gói khám xin việc
INSERT INTO goi_kham_xin_viec (ten_goi, mo_ta, gia_goi, yeu_cau_thanh_toan_truoc, mo_ta_gia, noi_dung_kham, loai_hinh, trang_thai, thu_tu_hien_thi)
VALUES 
(
    'Gói khám sức khỏe tổng quát',
    'Gói khám sức khỏe tổng quát cho xin việc, phù hợp với hầu hết các vị trí văn phòng',
    500000,
    TRUE,
    'Giá 500.000đ bao gồm tất cả chi phí khám và xét nghiệm cơ bản',
    JSON_ARRAY(
        'Khám nội khoa',
        'Khám ngoại khoa',
        'Khám mắt',
        'Khám tai mũi họng',
        'Đo huyết áp',
        'Cân nặng, chiều cao',
        'Xét nghiệm máu cơ bản',
        'Xét nghiệm nước tiểu',
        'X-quang phổi (nếu cần)'
    ),
    'Tổng quát',
    'Hoạt động',
    1
),
(
    'Gói khám lái xe',
    'Gói khám sức khỏe để xin giấy phép lái xe (A1, A2, B1, B2)',
    300000,
    TRUE,
    'Giá 300.000đ - Kết quả trong ngày',
    JSON_ARRAY(
        'Khám nội khoa',
        'Khám mắt (thị lực, màu sắc)',
        'Khám tai mũi họng',
        'Khám thần kinh',
        'Đo huyết áp',
        'Cân nặng, chiều cao',
        'Xét nghiệm máu (nếu cần)',
        'Xét nghiệm ma túy'
    ),
    'Lái xe',
    'Hoạt động',
    2
),
(
    'Gói xuất khẩu lao động',
    'Gói khám sức khỏe để đi xuất khẩu lao động (Nhật Bản, Hàn Quốc, Đài Loan)',
    800000,
    TRUE,
    'Giá 800.000đ - Đầy đủ hồ sơ theo quy định',
    JSON_ARRAY(
        'Khám nội khoa tổng quát',
        'Khám ngoại khoa',
        'Khám mắt',
        'Khám tai mũi họng',
        'Khám răng hàm mặt',
        'Khám da liễu',
        'Đo huyết áp, nhịp tim',
        'Cân nặng, chiều cao, BMI',
        'Xét nghiệm máu tổng quát',
        'Xét nghiệm sinh hóa',
        'Xét nghiệm HIV',
        'Xét nghiệm viêm gan B, C',
        'Xét nghiệm ma túy',
        'X-quang phổi',
        'Siêu âm bụng',
        'Điện tim'
    ),
    'Xuất khẩu lao động',
    'Hoạt động',
    3
),
(
    'Gói khám đặc biệt',
    'Gói khám sức khỏe theo yêu cầu riêng của công ty',
    1000000,
    TRUE,
    'Giá 1.000.000đ - Tùy chỉnh theo yêu cầu',
    JSON_ARRAY(
        'Khám theo yêu cầu của công ty',
        'Xét nghiệm theo yêu cầu',
        'Tư vấn riêng'
    ),
    'Khác',
    'Hoạt động',
    4
);

-- 3. Verify dữ liệu đã insert
SELECT 
    id,
    ten_goi,
    FORMAT(gia_goi, 0) as gia_goi_formatted,
    loai_hinh,
    trang_thai
FROM goi_kham_xin_viec
ORDER BY thu_tu_hien_thi;

-- 4. Kiểm tra cấu trúc bảng thanhtoan đã có các field mới chưa
SHOW COLUMNS FROM thanhtoan LIKE '%loai_%';
SHOW COLUMNS FROM thanhtoan LIKE '%payment_%';

-- Done!
SELECT '✅ Setup hoàn tất! Có thể test thanh toán online rồi!' as message;
