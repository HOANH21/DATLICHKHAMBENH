-- Tạo bảng cài đặt hệ thống
CREATE TABLE IF NOT EXISTS `cai_dat_he_thong` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `khoa` varchar(100) NOT NULL COMMENT 'Khóa cài đặt (VD: benh_vien_ten, email_smtp_host)',
  `gia_tri` text DEFAULT NULL COMMENT 'Giá trị cài đặt',
  `nhom` varchar(50) DEFAULT NULL COMMENT 'Nhóm cài đặt (thong_tin, email, thanh_toan, chung, dat_lich, thong_bao, bao_mat)',
  `mo_ta` varchar(255) DEFAULT NULL COMMENT 'Mô tả cài đặt',
  `loai_du_lieu` enum('text','number','boolean','json') DEFAULT 'text',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `khoa` (`khoa`),
  KEY `idx_nhom` (`nhom`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Bảng lưu cài đặt hệ thống';

-- Insert dữ liệu mặc định
INSERT INTO `cai_dat_he_thong` (`khoa`, `gia_tri`, `nhom`, `mo_ta`, `loai_du_lieu`) VALUES
-- Thông tin bệnh viện
('benh_vien_ten', 'Bệnh viện Bình Dương', 'thong_tin', 'Tên bệnh viện', 'text'),
('benh_vien_sdt', '0274 123 4567', 'thong_tin', 'Số điện thoại', 'text'),
('benh_vien_email', 'info@benhvienbinhduong.vn', 'thong_tin', 'Email liên hệ', 'text'),
('benh_vien_website', 'https://benhvienbinhduong.vn', 'thong_tin', 'Website', 'text'),
('benh_vien_dia_chi', '123 Đường ABC, Phường XYZ, Thành phố Thủ Dầu Một, Bình Dương', 'thong_tin', 'Địa chỉ', 'text'),

-- Email
('email_smtp_host', 'smtp.gmail.com', 'email', 'SMTP Host', 'text'),
('email_smtp_port', '587', 'email', 'SMTP Port', 'number'),
('email_smtp_user', 'noreply@benhvienbinhduong.vn', 'email', 'SMTP Username', 'text'),
('email_smtp_pass', '', 'email', 'SMTP Password', 'text'),
('email_tu_email', 'noreply@benhvienbinhduong.vn', 'email', 'Email gửi đi', 'text'),
('email_tu_ten', 'Bệnh viện Bình Dương', 'email', 'Tên người gửi', 'text'),

-- Thanh toán VNPay
('vnpay_tmn_code', 'YOUR_TMN_CODE', 'thanh_toan', 'VNPay TMN Code', 'text'),
('vnpay_hash_secret', 'YOUR_HASH_SECRET', 'thanh_toan', 'VNPay Hash Secret', 'text'),
('vnpay_url', 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html', 'thanh_toan', 'VNPay URL', 'text'),
('vnpay_return_url', 'http://localhost:3000/thanh-toan/ket-qua', 'thanh_toan', 'URL trả về sau thanh toán', 'text'),

-- Cài đặt chung
('he_thong_mui_gio', 'Asia/Ho_Chi_Minh', 'chung', 'Múi giờ', 'text'),
('he_thong_ngon_ngu', 'vi', 'chung', 'Ngôn ngữ mặc định', 'text'),
('he_thong_dinh_dang_ngay', 'DD/MM/YYYY', 'chung', 'Định dạng ngày', 'text'),
('he_thong_dinh_dang_tien', 'VND', 'chung', 'Định dạng tiền tệ', 'text'),

-- Đặt lịch
('dat_lich_truoc_toi_thieu', '2', 'dat_lich', 'Số giờ đặt trước tối thiểu', 'number'),
('dat_lich_truoc_toi_da', '30', 'dat_lich', 'Số ngày đặt trước tối đa', 'number'),
('dat_lich_huy_truoc', '24', 'dat_lich', 'Số giờ hủy trước tối thiểu', 'number'),
('dat_lich_so_luong_toi_da', '10', 'dat_lich', 'Số lượng lịch tối đa/ngày', 'number'),

-- Thông báo
('thong_bao_email', 'true', 'thong_bao', 'Bật thông báo email', 'boolean'),
('thong_bao_sms', 'false', 'thong_bao', 'Bật thông báo SMS', 'boolean'),
('thong_bao_push', 'true', 'thong_bao', 'Bật thông báo push', 'boolean'),
('thong_bao_email_xac_nhan', 'true', 'thong_bao', 'Email xác nhận lịch', 'boolean'),
('thong_bao_email_nhac_lich', 'true', 'thong_bao', 'Email nhắc lịch', 'boolean'),

-- Bảo mật
('bao_mat_mat_khau_toi_thieu', '6', 'bao_mat', 'Độ dài mật khẩu tối thiểu', 'number'),
('bao_mat_yeu_cau_ky_tu_dac_biet', 'false', 'bao_mat', 'Yêu cầu ký tự đặc biệt', 'boolean'),
('bao_mat_so_lan_dang_nhap_sai', '5', 'bao_mat', 'Số lần đăng nhập sai tối đa', 'number'),
('bao_mat_thoi_gian_khoa', '30', 'bao_mat', 'Thời gian khóa tài khoản (phút)', 'number'),
('bao_mat_session_timeout', '60', 'bao_mat', 'Thời gian hết phiên (phút)', 'number')
ON DUPLICATE KEY UPDATE `gia_tri` = VALUES(`gia_tri`);
