-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1:3307
-- Thời gian đã tạo: Th10 17, 2025 lúc 06:30 PM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `datlichkhambenh_bd`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `allcodes`
--

CREATE TABLE `allcodes` (
  `id` int(11) NOT NULL,
  `key` varchar(50) NOT NULL,
  `type` varchar(50) NOT NULL,
  `value_vi` varchar(255) DEFAULT NULL,
  `value_en` varchar(255) DEFAULT NULL,
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp(),
  `ngay_cap_nhat` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `allcodes`
--

INSERT INTO `allcodes` (`id`, `key`, `type`, `value_vi`, `value_en`, `ngay_tao`, `ngay_cap_nhat`) VALUES
(1, 'M', 'GENDER', 'Nam', 'Male', '2025-10-04 16:45:37', '2025-10-04 16:45:37'),
(2, 'F', 'GENDER', 'Nữ', 'Female', '2025-10-04 16:45:37', '2025-10-04 16:45:37'),
(3, 'O', 'GENDER', 'Khác', 'Other', '2025-10-04 16:45:37', '2025-10-04 16:45:37'),
(4, 'S1', 'STATUS', 'Mới', 'New', '2025-10-04 16:45:37', '2025-10-04 16:45:37'),
(5, 'S2', 'STATUS', 'Đang xử lý', 'Processing', '2025-10-04 16:45:37', '2025-10-04 16:45:37'),
(6, 'S3', 'STATUS', 'Hoàn thành', 'Completed', '2025-10-04 16:45:37', '2025-10-04 16:45:37');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `bacsi`
--

CREATE TABLE `bacsi` (
  `id` int(11) NOT NULL,
  `nguoi_dung_id` int(11) NOT NULL,
  `ma_bac_si` varchar(20) NOT NULL,
  `chuyen_khoa_id` int(11) NOT NULL,
  `hoc_vi` varchar(50) DEFAULT NULL COMMENT 'BS, ThS, TS, PGS, GS',
  `chung_chi` text DEFAULT NULL COMMENT 'Các chứng chỉ, bằng cấp',
  `kinh_nghiem` int(11) DEFAULT NULL COMMENT 'Số năm kinh nghiệm',
  `mo_ta` text DEFAULT NULL,
  `anh_dai_dien` varchar(255) DEFAULT NULL COMMENT 'Đường dẫn ảnh đại diện bác sĩ',
  `gia_kham` decimal(10,2) DEFAULT 0.00,
  `danh_gia_trung_binh` decimal(3,2) DEFAULT 0.00,
  `so_luot_danh_gia` int(11) DEFAULT 0,
  `trang_thai` enum('Đang làm việc','Nghỉ phép','Đã nghỉ') DEFAULT 'Đang làm việc',
  `ngay_bat_dau` date DEFAULT NULL,
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp(),
  `ngay_cap_nhat` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `bacsi`
--

INSERT INTO `bacsi` (`id`, `nguoi_dung_id`, `ma_bac_si`, `chuyen_khoa_id`, `hoc_vi`, `chung_chi`, `kinh_nghiem`, `mo_ta`, `anh_dai_dien`, `gia_kham`, `danh_gia_trung_binh`, `so_luot_danh_gia`, `trang_thai`, `ngay_bat_dau`, `ngay_tao`, `ngay_cap_nhat`) VALUES
(1, 4, 'BS001', 1, 'BS', NULL, 15, 'Bác sĩ có hơn 15 năm kinh nghiệm trong lĩnh vực Nội khoa tổng quát, chuyên sâu về chẩn đoán và điều trị các bệnh lý tim mạch, tiểu đường, tăng huyết áp. Từng công tác tại nhiều bệnh viện lớn, có kinh nghiệm xử lý các ca bệnh phức tạp và bệnh mãn tính.', '/uploads/bacsi/bacsi_1_1762318861538.jpg', 300000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-10-04 16:45:37', '2025-11-05 05:11:19'),
(2, 5, 'BS002', 4, 'ThS', NULL, 12, 'Bác sĩ Nhi khoa tận tâm với 12 năm kinh nghiệm chăm sóc sức khỏe trẻ em từ sơ sinh đến vậy thành niên. Chuyên điều trị các bệnh lý về hô hấp, tiêu hóa, dị ứng và phát triển ở trẻ. Luôn lắng nghe và quan tâm đến từng em bé.', '/uploads/bacsi/bacsi_2_1762280134864.jpg', 300000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-10-04 16:45:37', '2025-11-05 05:11:19'),
(3, 6, 'BS003', 3, 'BS', NULL, 8, 'Chuyên gia hàng đầu về Sản phụ khoa với 8 năm công tác, chuyên sâu về điều trị vô sinh hiếm muộn, u xơ tử cung và các bệnh lý phụ khoa. Ứng dụng thành công nhiều kỹ thuật mới trong điều trị và phẫu thuật nội soi.', '/uploads/bacsi/bacsi_3_1761311387815.jpg', 250000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-10-04 16:45:37', '2025-11-05 05:11:19'),
(4, 7, 'BS004', 2, 'ThS', NULL, 10, 'Bác sĩ phẫu thuật viên dày dạn với 10 năm kinh nghiệm, chuyên sâu về phẫu thuật nội soi và các can thiệp tối thiểu xâm lấn. Đã thực hiện thành công hàng nghìn ca phẫu thuật, đặc biệt trong lĩnh vực tiêu hóa và ổ bụng.', '/uploads/bacsi/bacsi_4_1761311394555.jpg', 350000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-10-04 16:45:37', '2025-11-05 05:11:19'),
(5, 30, 'BS-2025-0030', 1, 'BS', NULL, 10, 'Bác sĩ chuyên khoa Tim Mạch với kinh nghiệm điều trị các bệnh lý tim mạch, tăng huyết áp, rối loạn nhịp tim.', '/uploads/bacsi/bacsi_5_1761311401689.jpg', 350000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-10-13 17:07:12', '2025-10-24 13:10:01'),
(7, 114, 'BS-000114', 3, 'BS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 14, 'Bác sĩ chuyên khoa Nhi Khoa với 14 năm kinh nghiệm. Chăm sóc tận tâm và nhẹ nhàng cho trẻ sơ sinh, trẻ em và thanh thiếu niên', '/uploads/bacsi/bacsi_7_1761311408947.jpg', 300000.00, 0.00, 0, 'Đang làm việc', '2017-10-18', '2025-10-18 04:09:09', '2025-10-24 13:10:08'),
(8, 115, 'BS-000115', 4, 'BS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 16, 'Bác sĩ chuyên khoa Chấn Thương Chỉnh Hình với 16 năm kinh nghiệm. Điều trị chuyên sâu các chấn thương và bệnh lý về hệ cơ xương khớp', '/uploads/bacsi/bacsi_8_1761311462647.jpg', 300000.00, 0.00, 0, 'Đang làm việc', '2014-10-18', '2025-10-18 04:09:09', '2025-10-24 13:11:02'),
(9, 116, 'BS-000116', 5, 'BS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 22, 'Bác sĩ chuyên khoa Ung Bướu với 22 năm kinh nghiệm. Chăm sóc ung thư tiên tiến và đầy tình thương, từ chẩn đoán đến hồi phục', '/uploads/bacsi/bacsi_9_1761311469469.jpg', 300000.00, 0.00, 0, 'Đang làm việc', '2014-10-18', '2025-10-18 04:09:09', '2025-10-24 13:11:09'),
(10, 117, 'BS-000117', 6, 'ThS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 6, 'Bác sĩ chuyên khoa Y Học Gia Đình với 6 năm kinh nghiệm. Chăm sóc sức khỏe toàn diện cho mọi lứa tuổi, tập trung vào sức khỏe phòng ngừa', '/uploads/bacsi/bacsi_10_1761311497618.jpg', 350000.00, 0.00, 0, 'Đang làm việc', '2012-10-18', '2025-10-18 04:09:09', '2025-11-04 18:34:33'),
(11, 118, 'BS-000118', 7, 'BS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 24, 'Bác sĩ chuyên khoa Da Liễu với 24 năm kinh nghiệm. Chẩn đoán và điều trị các bệnh lý về da, móng và tóc', '/uploads/bacsi/bacsi_11_1761311667654.jpg', 300000.00, 0.00, 0, 'Đang làm việc', '2009-10-18', '2025-10-18 04:09:09', '2025-10-24 13:14:27'),
(12, 119, 'BS-000119', 8, 'ThS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 21, 'Bác sĩ Nha khoa 21 năm kinh nghiệm, chuyên điều trị tủy, nội nha và bệnh lý nha chu. Thành thạo kỹ thuật tẩy trắng răng, dán sứ veneer, làm răng sứ thẩm mỹ. Luôn tận tâm tư vấn phương án điều trị tối ưu cho từng bệnh nhân.', '/uploads/bacsi/bacsi_12_1761311676393.jpg', 350000.00, 0.00, 0, 'Đang làm việc', '2011-10-18', '2025-10-18 04:09:09', '2025-11-05 05:11:19'),
(13, 120, 'BS-000120', 1, 'BS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 21, 'Bác sĩ chuyên khoa Tim Mạch với 21 năm kinh nghiệm. Chăm sóc chuyên sâu cho tim mạch, từ tầm soát phòng ngừa đến các thủ thuật tim mạch tiên tiến', '/uploads/bacsi/bacsi_13_1761311684445.jpg', 300000.00, 0.00, 0, 'Đang làm việc', '2006-10-18', '2025-10-18 04:09:09', '2025-10-24 13:14:44'),
(14, 121, 'BS-000121', 2, 'BS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 7, 'Bác sĩ chuyên khoa Thần Kinh với 7 năm kinh nghiệm. Chẩn đoán và điều trị toàn diện các bệnh lý về não, cột sống và hệ thần kinh', '/uploads/bacsi/bacsi_14_1761311692668.jpg', 300000.00, 0.00, 0, 'Đang làm việc', '2011-10-18', '2025-10-18 04:09:09', '2025-10-24 13:14:52'),
(15, 122, 'BS-000122', 3, 'ThS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 5, 'Bác sĩ chuyên khoa Nhi Khoa với 5 năm kinh nghiệm. Chăm sóc tận tâm và nhẹ nhàng cho trẻ sơ sinh, trẻ em và thanh thiếu niên', '/uploads/bacsi/bacsi_15_1761311700274.jpg', 350000.00, 0.00, 0, 'Đang làm việc', '2008-10-18', '2025-10-18 04:09:09', '2025-11-04 18:34:33'),
(16, 123, 'BS-000123', 4, 'BS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 6, 'Bác sĩ chuyên khoa Chấn Thương Chỉnh Hình với 6 năm kinh nghiệm. Điều trị chuyên sâu các chấn thương và bệnh lý về hệ cơ xương khớp', '/uploads/bacsi/bacsi_16_1761311709651.jpg', 300000.00, 0.00, 0, 'Đang làm việc', '2010-10-18', '2025-10-18 04:09:09', '2025-10-24 13:15:09'),
(17, 124, 'BS-000124', 5, 'BS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 11, 'Bác sĩ chuyên khoa Ung Bướu với 11 năm kinh nghiệm. Chăm sóc ung thư tiên tiến và đầy tình thương, từ chẩn đoán đến hồi phục', '/uploads/bacsi/bacsi_17_1761311724576.jpg', 300000.00, 0.00, 0, 'Đang làm việc', '2018-10-18', '2025-10-18 04:09:09', '2025-10-24 13:15:24'),
(18, 125, 'BS-000125', 6, 'ThS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 18, 'Bác sĩ chuyên khoa Y Học Gia Đình với 18 năm kinh nghiệm. Chăm sóc sức khỏe toàn diện cho mọi lứa tuổi, tập trung vào sức khỏe phòng ngừa', '/uploads/bacsi/bacsi_18_1761311870763.jpg', 350000.00, 0.00, 0, 'Đang làm việc', '2003-10-18', '2025-10-18 04:09:09', '2025-11-04 18:34:33'),
(19, 126, 'BS-000126', 7, 'BS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 13, 'Bác sĩ chuyên khoa Da Liễu với 13 năm kinh nghiệm. Chẩn đoán và điều trị các bệnh lý về da, móng và tóc', '/uploads/bacsi/bacsi_19_1761311877941.jpg', 300000.00, 0.00, 0, 'Đang làm việc', '2011-10-18', '2025-10-18 04:09:09', '2025-10-24 13:17:57'),
(20, 127, 'BS-000127', 8, 'BS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 6, 'Bác sĩ Răng Hàm Mặt với 6 năm kinh nghiệm, chuyên điều trị sâu răng, viêm tủy, nha chu và phục hình răng. Thành thạo các kỹ thuật làm răng thẩm mỹ, cấy ghép implant, niềng răng. Cam kết mang lại nụ cười đẹp và hàm răng khỏe mạnh.', '/uploads/bacsi/bacsi_20_1761311884533.jpg', 300000.00, 0.00, 0, 'Đang làm việc', '2002-10-18', '2025-10-18 04:09:09', '2025-11-05 05:11:19'),
(21, 128, 'BS-000128', 1, 'ThS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 13, 'Bác sĩ chuyên khoa Tim Mạch với 13 năm kinh nghiệm. Chăm sóc chuyên sâu cho tim mạch, từ tầm soát phòng ngừa đến các thủ thuật tim mạch tiên tiến', '/uploads/bacsi/bacsi_21_1761311892298.jpg', 350000.00, 0.00, 0, 'Đang làm việc', '2013-10-18', '2025-10-18 04:09:09', '2025-11-04 18:34:33'),
(22, 129, 'BS-000129', 2, 'BS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 16, 'Bác sĩ chuyên khoa Thần Kinh với 16 năm kinh nghiệm. Chẩn đoán và điều trị toàn diện các bệnh lý về não, cột sống và hệ thần kinh', '/uploads/bacsi/bacsi_22_1761311913788.jpg', 300000.00, 0.00, 0, 'Đang làm việc', '2006-10-18', '2025-10-18 04:09:09', '2025-10-24 13:18:33'),
(23, 130, 'BS-000130', 3, 'BS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 5, 'Bác sĩ chuyên khoa Nhi Khoa với 5 năm kinh nghiệm. Chăm sóc tận tâm và nhẹ nhàng cho trẻ sơ sinh, trẻ em và thanh thiếu niên', '/uploads/bacsi/bacsi_23_1761311922165.jpg', 300000.00, 0.00, 0, 'Đang làm việc', '2003-10-18', '2025-10-18 04:09:09', '2025-10-24 13:18:42'),
(24, 131, 'BS-000131', 4, 'ThS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 9, 'Bác sĩ chuyên khoa Chấn Thương Chỉnh Hình với 9 năm kinh nghiệm. Điều trị chuyên sâu các chấn thương và bệnh lý về hệ cơ xương khớp', '/uploads/bacsi/bacsi_24_1761311930725.jpg', 350000.00, 0.00, 0, 'Đang làm việc', '2010-10-18', '2025-10-18 04:09:09', '2025-11-04 18:34:33'),
(25, 132, 'BS-000132', 5, 'BS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 23, 'Bác sĩ chuyên khoa Ung Bướu với 23 năm kinh nghiệm. Chăm sóc ung thư tiên tiến và đầy tình thương, từ chẩn đoán đến hồi phục', '/uploads/bacsi/bacsi_25_1761311942265.jpg', 300000.00, 0.00, 0, 'Đang làm việc', '2018-10-18', '2025-10-18 04:09:09', '2025-10-24 13:19:02'),
(26, 133, 'BS-000133', 6, 'BS', 'Chứng chỉ hành nghề, Chứng chỉ chuyên khoa cấp I', 19, 'Bác sĩ chuyên khoa Y Học Gia Đình với 19 năm kinh nghiệm. Chăm sóc sức khỏe toàn diện cho mọi lứa tuổi, tập trung vào sức khỏe phòng ngừa', '/uploads/bacsi/bacsi_26_1761311952606.jpg', 300000.00, 0.00, 0, 'Đang làm việc', '2014-10-18', '2025-10-18 04:09:09', '2025-10-24 13:19:12'),
(27, 143, 'BS63543535', 9, 'BS', NULL, 10, 'Bác sĩ Chấn thương Chỉnh hình với 10 năm kinh nghiệm, chuyên điều trị gãy xương, chấn thương thể thao, bệnh lý cột sống và khớp. Thành thạo các kỹ thuật phẫu thuật xương khớp, thay khớp nhân tạo. Luôn nỗ lực giúp bệnh nhân phục hồi chức năng vận động.', '/uploads/bacsi/bacsi_27_1762278436948.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:11:19'),
(28, 144, 'BS63545032', 10, 'TS', NULL, 12, 'Bác sĩ Tim mạch với 12 năm kinh nghiệm, chuyên chẩn đoán và điều trị bệnh mạch vành, suy tim, rối loạn nhịp tim. Thành thạo các kỹ thuật siêu âm tim, điện tâm đồ và thông tim chẩn đoán. Luôn tận tâm chăm sóc sức khỏe tim mạch cho bệnh nhân.', '/uploads/bacsi/bacsi_28_1762320088069.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:21:28'),
(29, 145, 'BS63546771', 10, 'TS', NULL, 20, 'Bác sĩ Tim mạch với 20 năm kinh nghiệm, chuyên chẩn đoán và điều trị bệnh mạch vành, suy tim, rối loạn nhịp tim. Thành thạo các kỹ thuật siêu âm tim, điện tâm đồ và thông tim chẩn đoán. Luôn tận tâm chăm sóc sức khỏe tim mạch cho bệnh nhân.', '/uploads/bacsi/bacsi_29_1762320096247.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:21:36'),
(30, 146, 'BS63548446', 11, 'BS', NULL, 7, 'Bác sĩ Thần kinh với 7 năm kinh nghiệm, chuyên chẩn đoán và điều trị đau đầu, đột quỵ, động kinh, Parkinson. Thành thạo các kỹ thuật thần kinh can thiệp, điện não đồ và đánh giá chức năng thần kinh. Luôn tận tâm với bệnh nhân và gia đình.', '/uploads/bacsi/bacsi_30_1762320102087.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:21:42'),
(31, 147, 'BS63550483', 11, 'BS', NULL, 9, 'Bác sĩ Thần kinh 9 năm kinh nghiệm, chuyên điều trị bệnh lý dây thần kinh ngoại vi, thoát vị đĩa đệm, đau thần kinh tọa. Thành thạo điện cơ đồ và các phương pháp điều trị can thiệp giảm đau. Luôn áp dụng liệu trình điều trị toàn diện và hiệu quả.', '/uploads/bacsi/bacsi_31_1762320107831.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:21:47'),
(32, 148, 'BS63551626', 12, 'ThS', NULL, 11, 'Chuyên gia Tiêu hóa 11 năm, chuyên sâu về bệnh lý gan mật tụy, xơ gan, viêm gan mãn tính. Ứng dụng các kỹ thuật nội soi tiên tiến, siêu âm nội soi. Từng công tác tại các bệnh viện chuyên khoa, có nhiều kinh nghiệm xử lý ca bệnh phức tạp.', '/uploads/bacsi/bacsi_32_1762320113865.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:21:53'),
(33, 149, 'BS63552916', 12, 'TS', NULL, 13, 'Bác sĩ Tiêu hóa với 13 năm kinh nghiệm, chuyên chẩn đoán và điều trị viêm loét dạ dày, trào ngược, viêm đại tràng, gan mật. Thành thạo nội soi tiêu hóa chẩn đoán và can thiệp. Luôn tận tâm giúp bệnh nhân cải thiện chức năng tiêu hóa và chất lượng cuộc sống.', '/uploads/bacsi/bacsi_33_1762320120847.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:22:00'),
(34, 150, 'BS63553940', 13, 'BS', NULL, 6, 'Bác sĩ Hô hấp 6 năm kinh nghiệm, chuyên điều trị dị ứng đường hô hấp, viêm xoang phế quản, giãn phế quản. Thành thạo đọc X-quang, CT ngực và các xét nghiệm chuyên khoa. Luôn tư vấn phòng ngừa và kiểm soát bệnh lý hô hấp hiệu quả.', '/uploads/bacsi/bacsi_34_1762320132150.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:22:12'),
(35, 151, 'BS63555793', 13, 'ThS', NULL, 8, 'Bác sĩ Hô hấp 8 năm kinh nghiệm, chuyên điều trị dị ứng đường hô hấp, viêm xoang phế quản, giãn phế quản. Thành thạo đọc X-quang, CT ngực và các xét nghiệm chuyên khoa. Luôn tư vấn phòng ngừa và kiểm soát bệnh lý hô hấp hiệu quả.', '/uploads/bacsi/bacsi_35_1762320139606.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:22:19'),
(36, 152, 'BS63556970', 14, 'ThS', NULL, 10, 'Chuyên gia Nội tiết 10 năm, chuyên sâu về bệnh lý tuyến yên, tuyến thượng thận, rối loạn hormone sinh dục. Ứng dụng các xét nghiệm hormone tiên tiến, từng tham gia nhiều nghiên cứu về điều trị bệnh lý nội tiết. Được nhiều bệnh nhân tin tưởng.', '/uploads/bacsi/bacsi_36_1762320143920.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:22:23'),
(37, 153, 'BS63558111', 14, 'TS', NULL, 9, 'Bác sĩ Nội tiết với 9 năm kinh nghiệm, chuyên điều trị đái tháo đường, bệnh tuyến giáp, loãng xương, rối loạn chuyển hóa. Thành thạo trong việc điều chỉnh liệu trình điều trị cá nhân hóa. Luôn đồng hành cùng bệnh nhân kiểm soát bệnh mãn tính.', '/uploads/bacsi/bacsi_37_1762320148806.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:22:28'),
(38, 154, 'BS63559355', 14, 'BS', NULL, 12, 'Bác sĩ Nội tiết 12 năm kinh nghiệm, chuyên điều trị béo phì, hội chứng chuyển hóa, rối loạn lipid máu. Thành thạo tư vấn dinh dưỡng và lối sống cho bệnh nhân nội tiết. Luôn áp dụng phương pháp điều trị toàn diện và cá thể hóa.', '/uploads/bacsi/bacsi_38_1762320153742.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:22:33'),
(39, 155, 'BS63560485', 15, 'BS', NULL, 8, 'Chuyên gia Thận Tiết niệu 8 năm, chuyên sâu về lọc máu, ghép thận, bệnh lý thận mạn. Từng công tác tại khoa Thận nhân tạo, có kinh nghiệm chăm sóc bệnh nhân lọc máu chu kỳ. Luôn cập nhật phương pháp điều trị và chăm sóc thận tiên tiến.', '/uploads/bacsi/bacsi_39_1762320161511.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:22:41'),
(40, 156, 'BS63561575', 15, 'ThS', NULL, 7, 'Chuyên gia Thận Tiết niệu 7 năm, chuyên sâu về lọc máu, ghép thận, bệnh lý thận mạn. Từng công tác tại khoa Thận nhân tạo, có kinh nghiệm chăm sóc bệnh nhân lọc máu chu kỳ. Luôn cập nhật phương pháp điều trị và chăm sóc thận tiên tiến.', '/uploads/bacsi/bacsi_40_1762320166366.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:22:46'),
(41, 157, 'BS63562613', 16, 'GS', NULL, 9, 'Bác sĩ YHCT 9 năm kinh nghiệm, chuyên châm cứu điều trị đột quỵ, liệt dây thần kinh, giảm cân, cai thuốc lá. Kết hợp nhiều phương pháp trị liệu như cứu, giác, xoa bóp. Luôn áp dụng liệu trình cá nhân hóa phù hợp với thể trạng từng bệnh nhân.', '/uploads/bacsi/bacsi_41_1762320171254.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:22:51'),
(42, 158, 'BS6356375', 16, 'ThS', NULL, 11, 'Bác sĩ YHCT 11 năm kinh nghiệm, chuyên châm cứu điều trị đột quỵ, liệt dây thần kinh, giảm cân, cai thuốc lá. Kết hợp nhiều phương pháp trị liệu như cứu, giác, xoa bóp. Luôn áp dụng liệu trình cá nhân hóa phù hợp với thể trạng từng bệnh nhân.', '/uploads/bacsi/bacsi_42_1762320178374.jpg', 0.00, 0.00, 0, 'Đang làm việc', '2025-11-03', '2025-11-03 16:17:15', '2025-11-05 05:22:58'),
(43, 159, 'BS00042', 6, 'GS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ hành nghề Y khoa', 16, 'Bác sĩ Nhãn khoa với 16 năm kinh nghiệm, chuyên khám và điều trị các bệnh lý về mắt, tật khúc xạ, đục thủy tinh thể. Thành thạo các kỹ thuật phẫu thuật mắt hiện đại bao gồm phẫu thuật Lasik, phaco. Cam kết mang lại thị lực tốt nhất cho bệnh nhân.', '/uploads/bacsi/bacsi_43_1762280159692.jpg', 434000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(44, 160, 'BS00043', 10, 'TS', 'Chứng chỉ siêu âm tim mạch, Chứng chỉ cấp cứu nâng cao', 22, 'Chuyên gia Tim mạch 22 năm, chuyên sâu về can thiệp tim mạch qua da, đặt stent mạch vành, nong van tim. Từng đào tạo tại các trung tâm tim mạch hàng đầu, có nhiều công trình nghiên cứu về bệnh lý tim mạch. Luôn cập nhật phương pháp điều trị tiên tiến.', '/uploads/bacsi/bacsi_44_1762280175908.jpg', 393000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(45, 161, 'BS00044', 6, 'GS', 'Chứng chỉ chuyên khoa cấp II, Chứng chỉ hành nghề Y khoa', 9, 'Bác sĩ Nhãn khoa với 9 năm kinh nghiệm, chuyên khám và điều trị các bệnh lý về mắt, tật khúc xạ, đục thủy tinh thể. Thành thạo các kỹ thuật phẫu thuật mắt hiện đại bao gồm phẫu thuật Lasik, phaco. Cam kết mang lại thị lực tốt nhất cho bệnh nhân.', '/uploads/bacsi/bacsi_45_1762281748040.jpg', 318000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(46, 162, 'BS00045', 4, 'ThS', 'Chứng chỉ cấp cứu nâng cao, Chứng chỉ đào tạo tại nước ngoài', 29, 'Chuyên gia Nhi khoa với 29 năm làm việc, chuyên sâu về sơ sinh, dinh dưỡng và phát triển trẻ em. Có kinh nghiệm xử lý các ca bệnh nhi khoa phức tạp, từng công tác tại khoa Hồi sức tích cực Nhi. Được các phụ huynh tin tưởng.', '/uploads/bacsi/bacsi_46_1762280208115.jpg', 336000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(47, 163, 'BS00046', 3, 'GS', 'Chứng chỉ cấp cứu nâng cao, Chứng chỉ đào tạo tại nước ngoài', 30, 'Bác sĩ Sản phụ khoa với 30 năm kinh nghiệm, chuyên về thai sản và chăm sóc sức khỏe sinh sản. Đã hỗ trợ hàng nghìn ca sinh, thành thạo trong xử lý các trường hợp thai nghén có nguy cơ cao. Tận tâm đồng hành cùng các bà mẹ.', '/uploads/bacsi/bacsi_47_1762280220596.jpg', 432000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(48, 164, 'BS00047', 2, 'ThS', 'Chứng chỉ chuyên khoa cấp I, Chứng chỉ chuyên khoa cấp II', 19, 'Bác sĩ Ngoại khoa có 19 năm kinh nghiệm, chuyên về phẫu thuật gan mật, tụy và đường mật. Là thành viên của nhiều hội y khoa uy tín, thường xuyên tham gia các ca phẫu thuật phức tạp và đào tạo bác sĩ trẻ.', '/uploads/bacsi/bacsi_48_1762281758930.jpg', 487000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(49, 165, 'BS00048', 12, 'GS', 'Chứng chỉ đào tạo tại nước ngoài, Chứng chỉ hành nghề Y khoa', 8, 'Bác sĩ Tiêu hóa với 8 năm kinh nghiệm, chuyên chẩn đoán và điều trị viêm loét dạ dày, trào ngược, viêm đại tràng, gan mật. Thành thạo nội soi tiêu hóa chẩn đoán và can thiệp. Luôn tận tâm giúp bệnh nhân cải thiện chức năng tiêu hóa và chất lượng cuộc sống.', '/uploads/bacsi/bacsi_49_1762281735473.jpg', 231000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(50, 166, 'BS00049', 13, 'GS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ đào tạo tại nước ngoài', 5, 'Bác sĩ Hô hấp 5 năm kinh nghiệm, chuyên điều trị dị ứng đường hô hấp, viêm xoang phế quản, giãn phế quản. Thành thạo đọc X-quang, CT ngực và các xét nghiệm chuyên khoa. Luôn tư vấn phòng ngừa và kiểm soát bệnh lý hô hấp hiệu quả.', '/uploads/bacsi/bacsi_50_1762281766281.jpg', 200000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(51, 167, 'BS00050', 6, 'TS', 'Chứng chỉ nội soi tiêu hóa, Chứng chỉ chuyên khoa cấp II', 11, 'Bác sĩ Nhãn khoa với 11 năm kinh nghiệm, chuyên khám và điều trị các bệnh lý về mắt, tật khúc xạ, đục thủy tinh thể. Thành thạo các kỹ thuật phẫu thuật mắt hiện đại bao gồm phẫu thuật Lasik, phaco. Cam kết mang lại thị lực tốt nhất cho bệnh nhân.', '/uploads/bacsi/bacsi_51_1762280228194.jpg', 337000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(52, 168, 'BS00051', 5, 'TS', 'Chứng chỉ cấp cứu nâng cao, Chứng chỉ nội soi tiêu hóa', 5, 'Bác sĩ Da liễu với 5 năm kinh nghiệm, chuyên điều trị mụn trứng cá, nám, tàn nhang và các bệnh lý da liễu thẩm mỹ. Thành thạo các công nghệ laser, peel da và trẻ hóa da hiện đại. Luôn mang lại làn da khỏe đẹp cho khách hàng.', '/uploads/bacsi/bacsi_52_1762280237209.jpg', 341000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(53, 169, 'BS00052', 4, 'BS', 'Chứng chỉ siêu âm tim mạch, Chứng chỉ cấp cứu nâng cao', 11, 'Chuyên gia Nhi khoa với 11 năm làm việc, chuyên sâu về sơ sinh, dinh dưỡng và phát triển trẻ em. Có kinh nghiệm xử lý các ca bệnh nhi khoa phức tạp, từng công tác tại khoa Hồi sức tích cực Nhi. Được các phụ huynh tin tưởng.', '/uploads/bacsi/bacsi_53_1762281772744.jpg', 205000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(54, 170, 'BS00053', 10, 'GS', 'Chứng chỉ hành nghề Y khoa, Chứng chỉ cấp cứu nâng cao', 28, 'Chuyên gia Tim mạch 28 năm, chuyên sâu về can thiệp tim mạch qua da, đặt stent mạch vành, nong van tim. Từng đào tạo tại các trung tâm tim mạch hàng đầu, có nhiều công trình nghiên cứu về bệnh lý tim mạch. Luôn cập nhật phương pháp điều trị tiên tiến.', '/uploads/bacsi/bacsi_54_1762280245619.jpg', 217000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(55, 171, 'BS00054', 16, 'ThS', 'Chứng chỉ nội soi tiêu hóa, Chứng chỉ phẫu thuật nội soi', 17, 'Bác sĩ YHCT 17 năm kinh nghiệm, chuyên châm cứu điều trị đột quỵ, liệt dây thần kinh, giảm cân, cai thuốc lá. Kết hợp nhiều phương pháp trị liệu như cứu, giác, xoa bóp. Luôn áp dụng liệu trình cá nhân hóa phù hợp với thể trạng từng bệnh nhân.', '/uploads/bacsi/bacsi_55_1762280288002.jpg', 332000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(56, 172, 'BS00055', 1, 'BS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ hành nghề Y khoa', 4, 'Bác sĩ giàu kinh nghiệm với 4 năm công tác, thành thạo trong chẩn đoán và điều trị bệnh lý hô hấp, thận và các rối loạn chuyển hóa. Luôn cập nhật kiến thức y khoa mới nhất, tận tâm chăm sóc bệnh nhân với phương châm điều trị toàn diện.', '/uploads/bacsi/bacsi_56_1762281778439.jpg', 455000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(57, 173, 'BS00056', 15, 'BS', 'Chứng chỉ siêu âm tim mạch, Chứng chỉ nội soi tiêu hóa', 12, 'Bác sĩ Thận Tiết niệu 12 năm kinh nghiệm, chuyên phẫu thuật nội soi tiết niệu, điều trị u bàng quang, tuyến tiền liệt. Thành thạo các kỹ thuật can thiệp tối thiểu xâm lấn. Luôn quan tâm đến chất lượng cuộc sống sau điều trị của bệnh nhân.', '/uploads/bacsi/bacsi_57_1762281786408.jpg', 214000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(58, 174, 'BS00057', 13, 'ThS', 'Chứng chỉ chuyên khoa cấp II, Chứng chỉ cấp cứu nâng cao', 28, 'Chuyên gia Hô hấp 28 năm, chuyên sâu về bệnh phổi mô kẽ, ung thư phổi, suy hô hấp. Từng đào tạo về hồi sức hô hấp và các kỹ thuật can thiệp phế quản. Có nhiều công trình nghiên cứu về bệnh lý hô hấp và y học giấc ngủ.', '/uploads/bacsi/bacsi_58_1762280294091.jpg', 209000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(59, 175, 'BS00058', 15, 'TS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ chuyên khoa cấp I', 2, 'Chuyên gia Thận Tiết niệu 2 năm, chuyên sâu về lọc máu, ghép thận, bệnh lý thận mạn. Từng công tác tại khoa Thận nhân tạo, có kinh nghiệm chăm sóc bệnh nhân lọc máu chu kỳ. Luôn cập nhật phương pháp điều trị và chăm sóc thận tiên tiến.', '/uploads/bacsi/bacsi_59_1762281792471.jpg', 355000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(60, 176, 'BS00059', 2, 'TS', 'Chứng chỉ đào tạo tại nước ngoài, Chứng chỉ hành nghề Y khoa', 14, 'Bác sĩ phẫu thuật viên dày dạn với 14 năm kinh nghiệm, chuyên sâu về phẫu thuật nội soi và các can thiệp tối thiểu xâm lấn. Đã thực hiện thành công hàng nghìn ca phẫu thuật, đặc biệt trong lĩnh vực tiêu hóa và ổ bụng.', '/uploads/bacsi/bacsi_60_1762280310724.jpg', 430000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(61, 177, 'BS00060', 9, 'TS', 'Chứng chỉ đào tạo tại nước ngoài, Chứng chỉ chuyên khoa cấp I', 24, 'Chuyên gia Chỉnh hình 24 năm, chuyên sâu về phẫu thuật cột sống, thay khớp háng, khớp gối và điều trị biến dạng xương. Ứng dụng kỹ thuật phẫu thuật tối thiểu xâm lấn, từng tham gia nhiều ca phẫu thuật phức tạp. Được đồng nghiệp và bệnh nhân đánh giá cao.', '/uploads/bacsi/bacsi_61_1762280316459.jpg', 412000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(62, 178, 'BS00061', 2, 'PGS', 'Chứng chỉ cấp cứu nâng cao, Chứng chỉ nội soi tiêu hóa', 2, 'Bác sĩ Ngoại khoa có 2 năm kinh nghiệm, chuyên về phẫu thuật gan mật, tụy và đường mật. Là thành viên của nhiều hội y khoa uy tín, thường xuyên tham gia các ca phẫu thuật phức tạp và đào tạo bác sĩ trẻ.', '/uploads/bacsi/bacsi_62_1762280338363.jpg', 433000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(63, 179, 'BS00062', 14, 'GS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ phẫu thuật nội soi', 13, 'Bác sĩ Nội tiết với 13 năm kinh nghiệm, chuyên điều trị đái tháo đường, bệnh tuyến giáp, loãng xương, rối loạn chuyển hóa. Thành thạo trong việc điều chỉnh liệu trình điều trị cá nhân hóa. Luôn đồng hành cùng bệnh nhân kiểm soát bệnh mãn tính.', '/uploads/bacsi/bacsi_63_1762281801544.jpg', 333000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(64, 180, 'BS00063', 11, 'ThS', 'Chứng chỉ đào tạo tại nước ngoài, Chứng chỉ siêu âm tim mạch', 18, 'Bác sĩ Thần kinh 18 năm kinh nghiệm, chuyên điều trị bệnh lý dây thần kinh ngoại vi, thoát vị đĩa đệm, đau thần kinh tọa. Thành thạo điện cơ đồ và các phương pháp điều trị can thiệp giảm đau. Luôn áp dụng liệu trình điều trị toàn diện và hiệu quả.', '/uploads/bacsi/bacsi_64_1762281805970.jpg', 465000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(65, 181, 'BS00064', 14, 'ThS', 'Chứng chỉ hành nghề Y khoa, Chứng chỉ hành nghề Y khoa', 12, 'Chuyên gia Nội tiết 12 năm, chuyên sâu về bệnh lý tuyến yên, tuyến thượng thận, rối loạn hormone sinh dục. Ứng dụng các xét nghiệm hormone tiên tiến, từng tham gia nhiều nghiên cứu về điều trị bệnh lý nội tiết. Được nhiều bệnh nhân tin tưởng.', '/uploads/bacsi/bacsi_65_1762281810785.jpg', 232000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(66, 182, 'BS00065', 15, 'PGS', 'Chứng chỉ nội soi tiêu hóa, Chứng chỉ cấp cứu nâng cao', 24, 'Chuyên gia Thận Tiết niệu 24 năm, chuyên sâu về lọc máu, ghép thận, bệnh lý thận mạn. Từng công tác tại khoa Thận nhân tạo, có kinh nghiệm chăm sóc bệnh nhân lọc máu chu kỳ. Luôn cập nhật phương pháp điều trị và chăm sóc thận tiên tiến.', '/uploads/bacsi/bacsi_66_1762281818222.jpg', 447000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(67, 183, 'BS00066', 8, 'GS', 'Chứng chỉ siêu âm tim mạch, Chứng chỉ chuyên khoa cấp I', 28, 'Chuyên gia Nha khoa 28 năm, chuyên sâu về phẫu thuật hàm mặt, chỉnh hình răng mặt và implant. Ứng dụng công nghệ CAD/CAM tiên tiến, từng tu nghiệp về nha khoa thẩm mỹ. Được nhiều khách hàng đánh giá cao về chất lượng và thẩm mỹ.', '/uploads/bacsi/bacsi_67_1762281833385.jpg', 410000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(68, 184, 'BS00067', 9, 'TS', 'Chứng chỉ cấp cứu nâng cao, Chứng chỉ đào tạo tại nước ngoài', 26, 'Bác sĩ Chấn thương Chỉnh hình với 26 năm kinh nghiệm, chuyên điều trị gãy xương, chấn thương thể thao, bệnh lý cột sống và khớp. Thành thạo các kỹ thuật phẫu thuật xương khớp, thay khớp nhân tạo. Luôn nỗ lực giúp bệnh nhân phục hồi chức năng vận động.', '/uploads/bacsi/bacsi_68_1762281841482.jpg', 388000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(69, 185, 'BS00068', 8, 'BS', 'Chứng chỉ siêu âm tim mạch, Chứng chỉ hành nghề Y khoa', 4, 'Bác sĩ Răng Hàm Mặt với 4 năm kinh nghiệm, chuyên điều trị sâu răng, viêm tủy, nha chu và phục hình răng. Thành thạo các kỹ thuật làm răng thẩm mỹ, cấy ghép implant, niềng răng. Cam kết mang lại nụ cười đẹp và hàm răng khỏe mạnh.', '/uploads/bacsi/bacsi_69_1762281846200.jpg', 423000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(70, 186, 'BS00069', 4, 'ThS', 'Chứng chỉ cấp cứu nâng cao, Chứng chỉ chuyên khoa cấp II', 5, 'Chuyên gia Nhi khoa với 5 năm làm việc, chuyên sâu về sơ sinh, dinh dưỡng và phát triển trẻ em. Có kinh nghiệm xử lý các ca bệnh nhi khoa phức tạp, từng công tác tại khoa Hồi sức tích cực Nhi. Được các phụ huynh tin tưởng.', '/uploads/bacsi/bacsi_70_1762281852345.jpg', 208000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(71, 187, 'BS00070', 16, 'BS', 'Chứng chỉ cấp cứu nâng cao, Chứng chỉ hành nghề Y khoa', 9, 'Chuyên gia Y học Cổ truyền 9 năm, chuyên sâu về đông y nội khoa, điều trị bằng thảo dược thiên nhiên. Thành thạo các phương pháp chẩn đoán mạch, lưỡi theo y học cổ truyền. Có nhiều bài thuốc gia truyền hiệu quả trong điều trị bệnh mãn tính.', '/uploads/bacsi/bacsi_71_1762281856864.jpg', 206000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(72, 188, 'BS00071', 12, 'GS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ đào tạo tại nước ngoài', 12, 'Chuyên gia Tiêu hóa 12 năm, chuyên sâu về bệnh lý gan mật tụy, xơ gan, viêm gan mãn tính. Ứng dụng các kỹ thuật nội soi tiên tiến, siêu âm nội soi. Từng công tác tại các bệnh viện chuyên khoa, có nhiều kinh nghiệm xử lý ca bệnh phức tạp.', '/uploads/bacsi/bacsi_72_1762281863193.jpg', 467000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(73, 189, 'BS00072', 14, 'TS', 'Chứng chỉ chuyên khoa cấp I, Chứng chỉ đào tạo tại nước ngoài', 24, 'Bác sĩ Nội tiết 24 năm kinh nghiệm, chuyên điều trị béo phì, hội chứng chuyển hóa, rối loạn lipid máu. Thành thạo tư vấn dinh dưỡng và lối sống cho bệnh nhân nội tiết. Luôn áp dụng phương pháp điều trị toàn diện và cá thể hóa.', '/uploads/bacsi/bacsi_73_1762281870249.jpg', 300000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(74, 190, 'BS00073', 1, 'GS', 'Chứng chỉ đào tạo tại nước ngoài, Chứng chỉ hành nghề Y khoa', 14, 'Bác sĩ có hơn 14 năm kinh nghiệm trong lĩnh vực Nội khoa tổng quát, chuyên sâu về chẩn đoán và điều trị các bệnh lý tim mạch, tiểu đường, tăng huyết áp. Từng công tác tại nhiều bệnh viện lớn, có kinh nghiệm xử lý các ca bệnh phức tạp và bệnh mãn tính.', '/uploads/bacsi/bacsi_74_1762280354018.jpg', 452000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(75, 191, 'BS00074', 7, 'ThS', 'Chứng chỉ siêu âm tim mạch, Chứng chỉ phẫu thuật nội soi', 22, 'Chuyên gia TMH 22 năm, chuyên sâu về rối loạn giọng nói, ngáy ngủ và ngưng thở khi ngủ. Ứng dụng các phương pháp điều trị tiên tiến, kết hợp nội khoa và ngoại khoa. Có nhiều công trình nghiên cứu về bệnh lý tai mũi họng và đầu cổ.', '/uploads/bacsi/bacsi_75_1762280378019.jpg', 327000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(76, 192, 'BS00075', 9, 'ThS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ cấp cứu nâng cao', 18, 'Bác sĩ Chấn thương Chỉnh hình 18 năm kinh nghiệm, chuyên về y học thể thao, điều trị chấn thương dây chằng, sụn khớp. Thành thạo nội soi khớp, phẫu thuật vi phẫu bàn tay. Luôn áp dụng phương pháp điều trị và phục hồi chức năng hiện đại nhất.', '/uploads/bacsi/bacsi_76_1762280384946.jpg', 412000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(77, 193, 'BS00076', 7, 'BS', 'Chứng chỉ chuyên khoa cấp II, Chứng chỉ cấp cứu nâng cao', 8, 'Chuyên gia TMH 8 năm, chuyên sâu về rối loạn giọng nói, ngáy ngủ và ngưng thở khi ngủ. Ứng dụng các phương pháp điều trị tiên tiến, kết hợp nội khoa và ngoại khoa. Có nhiều công trình nghiên cứu về bệnh lý tai mũi họng và đầu cổ.', '/uploads/bacsi/bacsi_77_1762281874984.jpg', 460000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(78, 194, 'BS00077', 2, 'TS', 'Chứng chỉ đào tạo tại nước ngoài, Chứng chỉ phẫu thuật nội soi', 7, 'Bác sĩ phẫu thuật viên dày dạn với 7 năm kinh nghiệm, chuyên sâu về phẫu thuật nội soi và các can thiệp tối thiểu xâm lấn. Đã thực hiện thành công hàng nghìn ca phẫu thuật, đặc biệt trong lĩnh vực tiêu hóa và ổ bụng.', '/uploads/bacsi/bacsi_78_1762281888004.jpg', 252000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(79, 195, 'BS00078', 3, 'ThS', 'Chứng chỉ nội soi tiêu hóa, Chứng chỉ chuyên khoa cấp I', 15, 'Chuyên gia hàng đầu về Sản phụ khoa với 15 năm công tác, chuyên sâu về điều trị vô sinh hiếm muộn, u xơ tử cung và các bệnh lý phụ khoa. Ứng dụng thành công nhiều kỹ thuật mới trong điều trị và phẫu thuật nội soi.', '/uploads/bacsi/bacsi_79_1762280391707.jpg', 268000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(80, 196, 'BS00079', 12, 'BS', 'Chứng chỉ cấp cứu nâng cao, Chứng chỉ chuyên khoa cấp II', 17, 'Bác sĩ Tiêu hóa 17 năm kinh nghiệm, chuyên điều trị hội chứng ruột kích thích, bệnh Crohn, viêm loét đại trực tràng. Thành thạo các phương pháp chẩn đoán hình ảnh tiêu hóa. Luôn tư vấn chế độ ăn uống và lối sống phù hợp cho từng bệnh nhân.', '/uploads/bacsi/bacsi_80_1762281898311.jpg', 413000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(81, 197, 'BS00080', 5, 'ThS', 'Chứng chỉ chuyên khoa cấp II, Chứng chỉ đào tạo tại nước ngoài', 2, 'Chuyên gia Da liễu 2 năm, chuyên sâu về điều trị các bệnh viêm da, chàm, vẩy nến và bệnh tự miễn da liễu. Ứng dụng thành công nhiều liệu trình điều trị mới, kết hợp y học cổ truyền và hiện đại. Được nhiều bệnh nhân tin tưởng lựa chọn.', '/uploads/bacsi/bacsi_81_1762280398395.jpg', 347000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(82, 198, 'BS00081', 2, 'BS', 'Chứng chỉ hành nghề Y khoa, Chứng chỉ cấp cứu nâng cao', 9, 'Bác sĩ phẫu thuật viên dày dạn với 9 năm kinh nghiệm, chuyên sâu về phẫu thuật nội soi và các can thiệp tối thiểu xâm lấn. Đã thực hiện thành công hàng nghìn ca phẫu thuật, đặc biệt trong lĩnh vực tiêu hóa và ổ bụng.', '/uploads/bacsi/bacsi_82_1762281916569.jpg', 500000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(83, 199, 'BS00082', 9, 'TS', 'Chứng chỉ siêu âm tim mạch, Chứng chỉ hành nghề Y khoa', 17, 'Bác sĩ Chấn thương Chỉnh hình 17 năm kinh nghiệm, chuyên về y học thể thao, điều trị chấn thương dây chằng, sụn khớp. Thành thạo nội soi khớp, phẫu thuật vi phẫu bàn tay. Luôn áp dụng phương pháp điều trị và phục hồi chức năng hiện đại nhất.', '/uploads/bacsi/bacsi_83_1762280404859.jpg', 218000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(84, 200, 'BS00083', 6, 'TS', 'Chứng chỉ chuyên khoa cấp I, Chứng chỉ chuyên khoa cấp II', 23, 'Bác sĩ Mắt 23 năm kinh nghiệm, chuyên điều trị bệnh lý giác mạc, khô mắt và các bệnh mắt ở trẻ em. Áp dụng công nghệ chẩn đoán hình ảnh tiên tiến, luôn tận tâm với từng bệnh nhân, đặc biệt quan tâm đến phòng ngừa mù lòa.', '/uploads/bacsi/bacsi_84_1762281924942.jpg', 480000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(85, 201, 'BS00084', 6, 'GS', 'Chứng chỉ hành nghề Y khoa, Chứng chỉ nội soi tiêu hóa', 16, 'Bác sĩ Nhãn khoa với 16 năm kinh nghiệm, chuyên khám và điều trị các bệnh lý về mắt, tật khúc xạ, đục thủy tinh thể. Thành thạo các kỹ thuật phẫu thuật mắt hiện đại bao gồm phẫu thuật Lasik, phaco. Cam kết mang lại thị lực tốt nhất cho bệnh nhân.', '/uploads/bacsi/bacsi_85_1762280410907.jpg', 328000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(86, 202, 'BS00085', 1, 'ThS', 'Chứng chỉ đào tạo tại nước ngoài, Chứng chỉ phẫu thuật nội soi', 28, 'Bác sĩ có hơn 28 năm kinh nghiệm trong lĩnh vực Nội khoa tổng quát, chuyên sâu về chẩn đoán và điều trị các bệnh lý tim mạch, tiểu đường, tăng huyết áp. Từng công tác tại nhiều bệnh viện lớn, có kinh nghiệm xử lý các ca bệnh phức tạp và bệnh mãn tính.', '/uploads/bacsi/bacsi_86_1762280418723.jpg', 212000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(87, 203, 'BS00086', 4, 'BS', 'Chứng chỉ hành nghề Y khoa, Chứng chỉ nội soi tiêu hóa', 6, 'Chuyên gia Nhi khoa với 6 năm làm việc, chuyên sâu về sơ sinh, dinh dưỡng và phát triển trẻ em. Có kinh nghiệm xử lý các ca bệnh nhi khoa phức tạp, từng công tác tại khoa Hồi sức tích cực Nhi. Được các phụ huynh tin tưởng.', '/uploads/bacsi/bacsi_87_1762280424978.jpg', 306000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(88, 204, 'BS00087', 7, 'BS', 'Chứng chỉ chuyên khoa cấp I, Chứng chỉ hành nghề Y khoa', 27, 'Bác sĩ TMH giàu kinh nghiệm 27 năm, chuyên điều trị ù tai, chóng mặt, mất thăng bằng và các bệnh lý tai trong. Thành thạo các kỹ thuật phẫu thuật vi phẫu tai, từng đào tạo chuyên sâu về tai thần kinh và cơ sở thính học.', '/uploads/bacsi/bacsi_88_1762281905071.jpg', 324000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(89, 205, 'BS00088', 10, 'TS', 'Chứng chỉ chuyên khoa cấp II, Chứng chỉ phẫu thuật nội soi', 20, 'Chuyên gia Tim mạch 20 năm, chuyên sâu về can thiệp tim mạch qua da, đặt stent mạch vành, nong van tim. Từng đào tạo tại các trung tâm tim mạch hàng đầu, có nhiều công trình nghiên cứu về bệnh lý tim mạch. Luôn cập nhật phương pháp điều trị tiên tiến.', '/uploads/bacsi/bacsi_89_1762281948383.jpg', 492000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(90, 206, 'BS00089', 9, 'PGS', 'Chứng chỉ chuyên khoa cấp II, Chứng chỉ cấp cứu nâng cao', 29, 'Bác sĩ Chấn thương Chỉnh hình 29 năm kinh nghiệm, chuyên về y học thể thao, điều trị chấn thương dây chằng, sụn khớp. Thành thạo nội soi khớp, phẫu thuật vi phẫu bàn tay. Luôn áp dụng phương pháp điều trị và phục hồi chức năng hiện đại nhất.', '/uploads/bacsi/bacsi_90_1762281910696.jpg', 290000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(91, 207, 'BS00090', 1, 'PGS', 'Chứng chỉ nội soi tiêu hóa, Chứng chỉ đào tạo tại nước ngoài', 24, 'Bác sĩ có hơn 24 năm kinh nghiệm trong lĩnh vực Nội khoa tổng quát, chuyên sâu về chẩn đoán và điều trị các bệnh lý tim mạch, tiểu đường, tăng huyết áp. Từng công tác tại nhiều bệnh viện lớn, có kinh nghiệm xử lý các ca bệnh phức tạp và bệnh mãn tính.', '/uploads/bacsi/bacsi_91_1762281954440.jpg', 431000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(92, 208, 'BS00091', 9, 'PGS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ phẫu thuật nội soi', 9, 'Bác sĩ Chấn thương Chỉnh hình với 9 năm kinh nghiệm, chuyên điều trị gãy xương, chấn thương thể thao, bệnh lý cột sống và khớp. Thành thạo các kỹ thuật phẫu thuật xương khớp, thay khớp nhân tạo. Luôn nỗ lực giúp bệnh nhân phục hồi chức năng vận động.', '/uploads/bacsi/bacsi_92_1762281959281.jpg', 263000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(93, 209, 'BS00092', 15, 'GS', 'Chứng chỉ nội soi tiêu hóa, Chứng chỉ cấp cứu nâng cao', 3, 'Bác sĩ Thận Tiết niệu với 3 năm kinh nghiệm, chuyên điều trị sỏi tiết niệu, viêm bàng quang, viêm thận, suy thận. Thành thạo các kỹ thuật nội soi tiết niệu, tán sỏi laser. Luôn tận tâm giúp bệnh nhân giảm đau và phục hồi chức năng thận.', '/uploads/bacsi/bacsi_93_1762280430834.jpg', 425000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(94, 210, 'BS00093', 10, 'TS', 'Chứng chỉ nội soi tiêu hóa, Chứng chỉ chuyên khoa cấp I', 11, 'Chuyên gia Tim mạch 11 năm, chuyên sâu về can thiệp tim mạch qua da, đặt stent mạch vành, nong van tim. Từng đào tạo tại các trung tâm tim mạch hàng đầu, có nhiều công trình nghiên cứu về bệnh lý tim mạch. Luôn cập nhật phương pháp điều trị tiên tiến.', '/uploads/bacsi/bacsi_94_1762318822693.jpg', 442000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(95, 211, 'BS00094', 12, 'BS', 'Chứng chỉ chuyên khoa cấp II, Chứng chỉ hành nghề Y khoa', 19, 'Bác sĩ Tiêu hóa với 19 năm kinh nghiệm, chuyên chẩn đoán và điều trị viêm loét dạ dày, trào ngược, viêm đại tràng, gan mật. Thành thạo nội soi tiêu hóa chẩn đoán và can thiệp. Luôn tận tâm giúp bệnh nhân cải thiện chức năng tiêu hóa và chất lượng cuộc sống.', '/uploads/bacsi/bacsi_95_1762318830114.jpg', 441000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:46', '2025-11-05 05:11:19'),
(96, 212, 'BS00095', 9, 'GS', 'Chứng chỉ đào tạo tại nước ngoài, Chứng chỉ chuyên khoa cấp I', 30, 'Bác sĩ Chấn thương Chỉnh hình 30 năm kinh nghiệm, chuyên về y học thể thao, điều trị chấn thương dây chằng, sụn khớp. Thành thạo nội soi khớp, phẫu thuật vi phẫu bàn tay. Luôn áp dụng phương pháp điều trị và phục hồi chức năng hiện đại nhất.', '/uploads/bacsi/bacsi_96_1762280543250.jpg', 224000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(97, 213, 'BS00096', 12, 'BS', 'Chứng chỉ siêu âm tim mạch, Chứng chỉ nội soi tiêu hóa', 4, 'Chuyên gia Tiêu hóa 4 năm, chuyên sâu về bệnh lý gan mật tụy, xơ gan, viêm gan mãn tính. Ứng dụng các kỹ thuật nội soi tiên tiến, siêu âm nội soi. Từng công tác tại các bệnh viện chuyên khoa, có nhiều kinh nghiệm xử lý ca bệnh phức tạp.', '/uploads/bacsi/bacsi_97_1762318872577.jpg', 293000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(98, 214, 'BS00097', 10, 'PGS', 'Chứng chỉ siêu âm tim mạch, Chứng chỉ nội soi tiêu hóa', 17, 'Bác sĩ Tim mạch với 17 năm kinh nghiệm, chuyên chẩn đoán và điều trị bệnh mạch vành, suy tim, rối loạn nhịp tim. Thành thạo các kỹ thuật siêu âm tim, điện tâm đồ và thông tim chẩn đoán. Luôn tận tâm chăm sóc sức khỏe tim mạch cho bệnh nhân.', '/uploads/bacsi/bacsi_98_1762280552474.jpg', 479000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(99, 215, 'BS00098', 2, 'GS', 'Chứng chỉ nội soi tiêu hóa, Chứng chỉ siêu âm tim mạch', 17, 'Bác sĩ Ngoại khoa có 17 năm kinh nghiệm, chuyên về phẫu thuật gan mật, tụy và đường mật. Là thành viên của nhiều hội y khoa uy tín, thường xuyên tham gia các ca phẫu thuật phức tạp và đào tạo bác sĩ trẻ.', '/uploads/bacsi/bacsi_99_1762318879889.jpg', 258000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(100, 216, 'BS00099', 6, 'GS', 'Chứng chỉ chuyên khoa cấp I, Chứng chỉ siêu âm tim mạch', 2, 'Bác sĩ Nhãn khoa với 2 năm kinh nghiệm, chuyên khám và điều trị các bệnh lý về mắt, tật khúc xạ, đục thủy tinh thể. Thành thạo các kỹ thuật phẫu thuật mắt hiện đại bao gồm phẫu thuật Lasik, phaco. Cam kết mang lại thị lực tốt nhất cho bệnh nhân.', '/uploads/bacsi/bacsi_100_1762280559611.jpg', 267000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(101, 217, 'BS00100', 9, 'GS', 'Chứng chỉ nội soi tiêu hóa, Chứng chỉ hành nghề Y khoa', 11, 'Bác sĩ Chấn thương Chỉnh hình 11 năm kinh nghiệm, chuyên về y học thể thao, điều trị chấn thương dây chằng, sụn khớp. Thành thạo nội soi khớp, phẫu thuật vi phẫu bàn tay. Luôn áp dụng phương pháp điều trị và phục hồi chức năng hiện đại nhất.', '/uploads/bacsi/bacsi_101_1762318887300.jpg', 307000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(102, 218, 'BS00101', 16, 'BS', 'Chứng chỉ hành nghề Y khoa, Chứng chỉ cấp cứu nâng cao', 5, 'Bác sĩ Y học Cổ truyền với 5 năm kinh nghiệm, chuyên châm cứu, bấm huyệt, kéo giãn cột sống điều trị đau nhức xương khớp. Kết hợp y học cổ truyền và hiện đại mang lại hiệu quả điều trị tốt. Luôn tận tâm tìm phương pháp điều trị an toàn, không tác dụng phụ.', '/uploads/bacsi/bacsi_102_1762280579195.jpg', 447000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(103, 219, 'BS00102', 14, 'TS', 'Chứng chỉ hành nghề Y khoa, Chứng chỉ nội soi tiêu hóa', 30, 'Bác sĩ Nội tiết 30 năm kinh nghiệm, chuyên điều trị béo phì, hội chứng chuyển hóa, rối loạn lipid máu. Thành thạo tư vấn dinh dưỡng và lối sống cho bệnh nhân nội tiết. Luôn áp dụng phương pháp điều trị toàn diện và cá thể hóa.', '/uploads/bacsi/bacsi_103_1762280569459.jpg', 346000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(104, 220, 'BS00103', 16, 'TS', 'Chứng chỉ hành nghề Y khoa, Chứng chỉ cấp cứu nâng cao', 16, 'Bác sĩ YHCT 16 năm kinh nghiệm, chuyên châm cứu điều trị đột quỵ, liệt dây thần kinh, giảm cân, cai thuốc lá. Kết hợp nhiều phương pháp trị liệu như cứu, giác, xoa bóp. Luôn áp dụng liệu trình cá nhân hóa phù hợp với thể trạng từng bệnh nhân.', '/uploads/bacsi/bacsi_104_1762318893146.jpg', 447000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(105, 221, 'BS00104', 16, 'GS', 'Chứng chỉ cấp cứu nâng cao, Chứng chỉ cấp cứu nâng cao', 7, 'Bác sĩ YHCT 7 năm kinh nghiệm, chuyên châm cứu điều trị đột quỵ, liệt dây thần kinh, giảm cân, cai thuốc lá. Kết hợp nhiều phương pháp trị liệu như cứu, giác, xoa bóp. Luôn áp dụng liệu trình cá nhân hóa phù hợp với thể trạng từng bệnh nhân.', '/uploads/bacsi/bacsi_105_1762280590659.jpg', 306000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(106, 222, 'BS00105', 4, 'PGS', 'Chứng chỉ đào tạo tại nước ngoài, Chứng chỉ chuyên khoa cấp I', 17, 'Bác sĩ Nhi khoa 17 năm kinh nghiệm, chuyên về bệnh nhiễm khuẩn, dị ứng miễn dịch và nội tiết ở trẻ em. Thành viên nhiều tổ chức nhi khoa trong nước, thường xuyên tham gia các chương trình chăm sóc sức khỏe cộng đồng cho trẻ em.', '/uploads/bacsi/bacsi_106_1762280584858.jpg', 226000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(107, 223, 'BS00106', 4, 'GS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ nội soi tiêu hóa', 23, 'Chuyên gia Nhi khoa với 23 năm làm việc, chuyên sâu về sơ sinh, dinh dưỡng và phát triển trẻ em. Có kinh nghiệm xử lý các ca bệnh nhi khoa phức tạp, từng công tác tại khoa Hồi sức tích cực Nhi. Được các phụ huynh tin tưởng.', '/uploads/bacsi/bacsi_107_1762280596242.jpg', 257000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(108, 224, 'BS00107', 9, 'PGS', 'Chứng chỉ cấp cứu nâng cao, Chứng chỉ siêu âm tim mạch', 6, 'Bác sĩ Chấn thương Chỉnh hình 6 năm kinh nghiệm, chuyên về y học thể thao, điều trị chấn thương dây chằng, sụn khớp. Thành thạo nội soi khớp, phẫu thuật vi phẫu bàn tay. Luôn áp dụng phương pháp điều trị và phục hồi chức năng hiện đại nhất.', '/uploads/bacsi/bacsi_108_1762318900000.jpg', 213000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(109, 225, 'BS00108', 12, 'PGS', 'Chứng chỉ hành nghề Y khoa, Chứng chỉ chuyên khoa cấp II', 13, 'Chuyên gia Tiêu hóa 13 năm, chuyên sâu về bệnh lý gan mật tụy, xơ gan, viêm gan mãn tính. Ứng dụng các kỹ thuật nội soi tiên tiến, siêu âm nội soi. Từng công tác tại các bệnh viện chuyên khoa, có nhiều kinh nghiệm xử lý ca bệnh phức tạp.', '/uploads/bacsi/bacsi_109_1762318904818.jpg', 477000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(110, 226, 'BS00109', 4, 'PGS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ chuyên khoa cấp II', 7, 'Chuyên gia Nhi khoa với 7 năm làm việc, chuyên sâu về sơ sinh, dinh dưỡng và phát triển trẻ em. Có kinh nghiệm xử lý các ca bệnh nhi khoa phức tạp, từng công tác tại khoa Hồi sức tích cực Nhi. Được các phụ huynh tin tưởng.', '/uploads/bacsi/bacsi_110_1762280609395.jpg', 448000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(111, 227, 'BS00110', 9, 'GS', 'Chứng chỉ siêu âm tim mạch, Chứng chỉ chuyên khoa cấp II', 11, 'Bác sĩ Chấn thương Chỉnh hình 11 năm kinh nghiệm, chuyên về y học thể thao, điều trị chấn thương dây chằng, sụn khớp. Thành thạo nội soi khớp, phẫu thuật vi phẫu bàn tay. Luôn áp dụng phương pháp điều trị và phục hồi chức năng hiện đại nhất.', '/uploads/bacsi/bacsi_111_1762319012162.jpg', 340000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(112, 228, 'BS00111', 3, 'PGS', 'Chứng chỉ siêu âm tim mạch, Chứng chỉ hành nghề Y khoa', 11, 'Bác sĩ Sản phụ khoa với 11 năm kinh nghiệm, chuyên về thai sản và chăm sóc sức khỏe sinh sản. Đã hỗ trợ hàng nghìn ca sinh, thành thạo trong xử lý các trường hợp thai nghén có nguy cơ cao. Tận tâm đồng hành cùng các bà mẹ.', '/uploads/bacsi/bacsi_112_1762319017545.jpg', 353000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(113, 229, 'BS00112', 1, 'PGS', 'Chứng chỉ hành nghề Y khoa, Chứng chỉ phẫu thuật nội soi', 27, 'Chuyên gia đầu ngành về Nội khoa với 27 năm làm việc, tiên phong trong việc ứng dụng các phương pháp điều trị hiện đại. Đã tham gia nhiều hội nghị quốc tế, có nhiều công trình nghiên cứu về bệnh lý tiêu hóa, gan mật và các bệnh lý nội tiết.', '/uploads/bacsi/bacsi_113_1762280603426.jpg', 389000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(114, 230, 'BS00113', 15, 'GS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ siêu âm tim mạch', 22, 'Bác sĩ Thận Tiết niệu 22 năm kinh nghiệm, chuyên phẫu thuật nội soi tiết niệu, điều trị u bàng quang, tuyến tiền liệt. Thành thạo các kỹ thuật can thiệp tối thiểu xâm lấn. Luôn quan tâm đến chất lượng cuộc sống sau điều trị của bệnh nhân.', '/uploads/bacsi/bacsi_114_1762319025057.jpg', 236000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19');
INSERT INTO `bacsi` (`id`, `nguoi_dung_id`, `ma_bac_si`, `chuyen_khoa_id`, `hoc_vi`, `chung_chi`, `kinh_nghiem`, `mo_ta`, `anh_dai_dien`, `gia_kham`, `danh_gia_trung_binh`, `so_luot_danh_gia`, `trang_thai`, `ngay_bat_dau`, `ngay_tao`, `ngay_cap_nhat`) VALUES
(115, 231, 'BS00114', 1, 'TS', 'Chứng chỉ hành nghề Y khoa, Chứng chỉ đào tạo tại nước ngoài', 4, 'Bác sĩ giàu kinh nghiệm với 4 năm công tác, thành thạo trong chẩn đoán và điều trị bệnh lý hô hấp, thận và các rối loạn chuyển hóa. Luôn cập nhật kiến thức y khoa mới nhất, tận tâm chăm sóc bệnh nhân với phương châm điều trị toàn diện.', '/uploads/bacsi/bacsi_115_1762280643762.jpg', 315000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(116, 232, 'BS00115', 8, 'ThS', 'Chứng chỉ chuyên khoa cấp I, Chứng chỉ chuyên khoa cấp II', 29, 'Bác sĩ Răng Hàm Mặt với 29 năm kinh nghiệm, chuyên điều trị sâu răng, viêm tủy, nha chu và phục hình răng. Thành thạo các kỹ thuật làm răng thẩm mỹ, cấy ghép implant, niềng răng. Cam kết mang lại nụ cười đẹp và hàm răng khỏe mạnh.', '/uploads/bacsi/bacsi_116_1762280649690.jpg', 477000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(117, 233, 'BS00116', 9, 'PGS', 'Chứng chỉ chuyên khoa cấp I, Chứng chỉ chuyên khoa cấp II', 21, 'Bác sĩ Chấn thương Chỉnh hình với 21 năm kinh nghiệm, chuyên điều trị gãy xương, chấn thương thể thao, bệnh lý cột sống và khớp. Thành thạo các kỹ thuật phẫu thuật xương khớp, thay khớp nhân tạo. Luôn nỗ lực giúp bệnh nhân phục hồi chức năng vận động.', '/uploads/bacsi/bacsi_117_1762280655418.jpg', 343000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(118, 234, 'BS00117', 12, 'GS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ chuyên khoa cấp I', 11, 'Bác sĩ Tiêu hóa 11 năm kinh nghiệm, chuyên điều trị hội chứng ruột kích thích, bệnh Crohn, viêm loét đại trực tràng. Thành thạo các phương pháp chẩn đoán hình ảnh tiêu hóa. Luôn tư vấn chế độ ăn uống và lối sống phù hợp cho từng bệnh nhân.', '/uploads/bacsi/bacsi_118_1762319044897.jpg', 260000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(119, 235, 'BS00118', 12, 'GS', 'Chứng chỉ hành nghề Y khoa, Chứng chỉ nội soi tiêu hóa', 11, 'Bác sĩ Tiêu hóa với 11 năm kinh nghiệm, chuyên chẩn đoán và điều trị viêm loét dạ dày, trào ngược, viêm đại tràng, gan mật. Thành thạo nội soi tiêu hóa chẩn đoán và can thiệp. Luôn tận tâm giúp bệnh nhân cải thiện chức năng tiêu hóa và chất lượng cuộc sống.', '/uploads/bacsi/bacsi_119_1762280893611.jpg', 492000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(120, 236, 'BS00119', 8, 'TS', 'Chứng chỉ chuyên khoa cấp II, Chứng chỉ phẫu thuật nội soi', 30, 'Bác sĩ Nha khoa 30 năm kinh nghiệm, chuyên điều trị tủy, nội nha và bệnh lý nha chu. Thành thạo kỹ thuật tẩy trắng răng, dán sứ veneer, làm răng sứ thẩm mỹ. Luôn tận tâm tư vấn phương án điều trị tối ưu cho từng bệnh nhân.', '/uploads/bacsi/bacsi_120_1762280905466.jpg', 365000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(121, 237, 'BS00120', 16, 'GS', 'Chứng chỉ nội soi tiêu hóa, Chứng chỉ siêu âm tim mạch', 16, 'Chuyên gia Y học Cổ truyền 16 năm, chuyên sâu về đông y nội khoa, điều trị bằng thảo dược thiên nhiên. Thành thạo các phương pháp chẩn đoán mạch, lưỡi theo y học cổ truyền. Có nhiều bài thuốc gia truyền hiệu quả trong điều trị bệnh mãn tính.', '/uploads/bacsi/bacsi_121_1762319051617.jpg', 225000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(122, 238, 'BS00121', 11, 'GS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ cấp cứu nâng cao', 11, 'Bác sĩ Thần kinh 11 năm kinh nghiệm, chuyên điều trị bệnh lý dây thần kinh ngoại vi, thoát vị đĩa đệm, đau thần kinh tọa. Thành thạo điện cơ đồ và các phương pháp điều trị can thiệp giảm đau. Luôn áp dụng liệu trình điều trị toàn diện và hiệu quả.', '/uploads/bacsi/bacsi_122_1762280911161.jpg', 250000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(123, 239, 'BS00122', 16, 'TS', 'Chứng chỉ đào tạo tại nước ngoài, Chứng chỉ hành nghề Y khoa', 26, 'Chuyên gia Y học Cổ truyền 26 năm, chuyên sâu về đông y nội khoa, điều trị bằng thảo dược thiên nhiên. Thành thạo các phương pháp chẩn đoán mạch, lưỡi theo y học cổ truyền. Có nhiều bài thuốc gia truyền hiệu quả trong điều trị bệnh mãn tính.', '/uploads/bacsi/bacsi_123_1762319056169.jpg', 482000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(124, 240, 'BS00123', 15, 'PGS', 'Chứng chỉ đào tạo tại nước ngoài, Chứng chỉ phẫu thuật nội soi', 3, 'Chuyên gia Thận Tiết niệu 3 năm, chuyên sâu về lọc máu, ghép thận, bệnh lý thận mạn. Từng công tác tại khoa Thận nhân tạo, có kinh nghiệm chăm sóc bệnh nhân lọc máu chu kỳ. Luôn cập nhật phương pháp điều trị và chăm sóc thận tiên tiến.', '/uploads/bacsi/bacsi_124_1762319063274.jpg', 246000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:19'),
(125, 241, 'BS00124', 4, 'GS', 'Chứng chỉ siêu âm tim mạch, Chứng chỉ chuyên khoa cấp I', 16, 'Chuyên gia Nhi khoa với 16 năm làm việc, chuyên sâu về sơ sinh, dinh dưỡng và phát triển trẻ em. Có kinh nghiệm xử lý các ca bệnh nhi khoa phức tạp, từng công tác tại khoa Hồi sức tích cực Nhi. Được các phụ huynh tin tưởng.', '/uploads/bacsi/bacsi_125_1762319069104.jpg', 248000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(126, 242, 'BS00125', 11, 'TS', 'Chứng chỉ chuyên khoa cấp I, Chứng chỉ hành nghề Y khoa', 11, 'Bác sĩ Thần kinh với 11 năm kinh nghiệm, chuyên chẩn đoán và điều trị đau đầu, đột quỵ, động kinh, Parkinson. Thành thạo các kỹ thuật thần kinh can thiệp, điện não đồ và đánh giá chức năng thần kinh. Luôn tận tâm với bệnh nhân và gia đình.', '/uploads/bacsi/bacsi_126_1762280919002.jpg', 478000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(127, 243, 'BS00126', 7, 'GS', 'Chứng chỉ cấp cứu nâng cao, Chứng chỉ cấp cứu nâng cao', 23, 'Bác sĩ Tai Mũi Họng với 23 năm kinh nghiệm, chuyên điều trị viêm xoang, viêm amidan, viêm tai giữa và các bệnh lý hô hấp trên. Thành thạo kỹ thuật nội soi chẩn đoán và phẫu thuật nội soi chức năng. Luôn lắng nghe và tư vấn tận tình cho bệnh nhân.', '/uploads/bacsi/bacsi_127_1762319073790.jpg', 409000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(128, 244, 'BS00127', 8, 'BS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ cấp cứu nâng cao', 16, 'Bác sĩ Nha khoa 16 năm kinh nghiệm, chuyên điều trị tủy, nội nha và bệnh lý nha chu. Thành thạo kỹ thuật tẩy trắng răng, dán sứ veneer, làm răng sứ thẩm mỹ. Luôn tận tâm tư vấn phương án điều trị tối ưu cho từng bệnh nhân.', '/uploads/bacsi/bacsi_128_1762319083184.jpg', 328000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(129, 245, 'BS00128', 16, 'PGS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ chuyên khoa cấp I', 20, 'Bác sĩ Y học Cổ truyền với 20 năm kinh nghiệm, chuyên châm cứu, bấm huyệt, kéo giãn cột sống điều trị đau nhức xương khớp. Kết hợp y học cổ truyền và hiện đại mang lại hiệu quả điều trị tốt. Luôn tận tâm tìm phương pháp điều trị an toàn, không tác dụng phụ.', '/uploads/bacsi/bacsi_129_1762319089023.jpg', 226000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(130, 246, 'BS00129', 3, 'PGS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ chuyên khoa cấp II', 3, 'Bác sĩ giàu kinh nghiệm 3 năm trong lĩnh vực Sản phụ khoa, chuyên về chăm sóc thai kỳ, sinh đẻ và sau sinh. Thành thạo các kỹ thuật hỗ trợ sinh sản, luôn cập nhật phương pháp chăm sóc mẹ và bé tiên tiến nhất.', '/uploads/bacsi/bacsi_130_1762280924545.jpg', 273000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(131, 247, 'BS00130', 16, 'GS', 'Chứng chỉ cấp cứu nâng cao, Chứng chỉ phẫu thuật nội soi', 24, 'Bác sĩ YHCT 24 năm kinh nghiệm, chuyên châm cứu điều trị đột quỵ, liệt dây thần kinh, giảm cân, cai thuốc lá. Kết hợp nhiều phương pháp trị liệu như cứu, giác, xoa bóp. Luôn áp dụng liệu trình cá nhân hóa phù hợp với thể trạng từng bệnh nhân.', '/uploads/bacsi/bacsi_131_1762280930331.jpg', 245000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(132, 248, 'BS00131', 2, 'BS', 'Chứng chỉ chuyên khoa cấp II, Chứng chỉ phẫu thuật nội soi', 20, 'Bác sĩ Ngoại khoa có 20 năm kinh nghiệm, chuyên về phẫu thuật gan mật, tụy và đường mật. Là thành viên của nhiều hội y khoa uy tín, thường xuyên tham gia các ca phẫu thuật phức tạp và đào tạo bác sĩ trẻ.', '/uploads/bacsi/bacsi_132_1762319097177.jpg', 338000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(133, 249, 'BS00132', 16, 'PGS', 'Chứng chỉ cấp cứu nâng cao, Chứng chỉ chuyên khoa cấp II', 15, 'Chuyên gia Y học Cổ truyền 15 năm, chuyên sâu về đông y nội khoa, điều trị bằng thảo dược thiên nhiên. Thành thạo các phương pháp chẩn đoán mạch, lưỡi theo y học cổ truyền. Có nhiều bài thuốc gia truyền hiệu quả trong điều trị bệnh mãn tính.', '/uploads/bacsi/bacsi_133_1762319102936.jpg', 422000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(134, 250, 'BS00133', 1, 'GS', 'Chứng chỉ chuyên khoa cấp I, Chứng chỉ chuyên khoa cấp I', 25, 'Bác sĩ có hơn 25 năm kinh nghiệm trong lĩnh vực Nội khoa tổng quát, chuyên sâu về chẩn đoán và điều trị các bệnh lý tim mạch, tiểu đường, tăng huyết áp. Từng công tác tại nhiều bệnh viện lớn, có kinh nghiệm xử lý các ca bệnh phức tạp và bệnh mãn tính.', '/uploads/bacsi/bacsi_134_1762319123488.jpg', 458000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(135, 251, 'BS00134', 16, 'TS', 'Chứng chỉ đào tạo tại nước ngoài, Chứng chỉ nội soi tiêu hóa', 25, 'Bác sĩ YHCT 25 năm kinh nghiệm, chuyên châm cứu điều trị đột quỵ, liệt dây thần kinh, giảm cân, cai thuốc lá. Kết hợp nhiều phương pháp trị liệu như cứu, giác, xoa bóp. Luôn áp dụng liệu trình cá nhân hóa phù hợp với thể trạng từng bệnh nhân.', '/uploads/bacsi/bacsi_135_1762280936001.jpg', 380000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(136, 252, 'BS00135', 16, 'TS', 'Chứng chỉ đào tạo tại nước ngoài, Chứng chỉ siêu âm tim mạch', 5, 'Bác sĩ Y học Cổ truyền với 5 năm kinh nghiệm, chuyên châm cứu, bấm huyệt, kéo giãn cột sống điều trị đau nhức xương khớp. Kết hợp y học cổ truyền và hiện đại mang lại hiệu quả điều trị tốt. Luôn tận tâm tìm phương pháp điều trị an toàn, không tác dụng phụ.', '/uploads/bacsi/bacsi_136_1762319113185.jpg', 407000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(137, 253, 'BS00136', 10, 'TS', 'Chứng chỉ siêu âm tim mạch, Chứng chỉ đào tạo tại nước ngoài', 29, 'Bác sĩ Tim mạch giàu kinh nghiệm 29 năm, chuyên điều trị tăng huyết áp, rối loạn lipid máu, suy tim mạn. Thành thạo đọc và phân tích các xét nghiệm chuyên sâu về tim. Tận tâm tư vấn lối sống khỏe mạnh cho tim mạch, phòng ngừa đột quỵ.', '/uploads/bacsi/bacsi_137_1762280942698.jpg', 231000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(138, 254, 'BS00137', 3, 'TS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ chuyên khoa cấp I', 20, 'Bác sĩ Sản phụ khoa với 20 năm kinh nghiệm, chuyên về thai sản và chăm sóc sức khỏe sinh sản. Đã hỗ trợ hàng nghìn ca sinh, thành thạo trong xử lý các trường hợp thai nghén có nguy cơ cao. Tận tâm đồng hành cùng các bà mẹ.', '/uploads/bacsi/bacsi_138_1762319130169.jpg', 272000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(139, 255, 'BS00138', 5, 'GS', 'Chứng chỉ siêu âm tim mạch, Chứng chỉ đào tạo tại nước ngoài', 13, 'Bác sĩ Da liễu với 13 năm kinh nghiệm, chuyên điều trị mụn trứng cá, nám, tàn nhang và các bệnh lý da liễu thẩm mỹ. Thành thạo các công nghệ laser, peel da và trẻ hóa da hiện đại. Luôn mang lại làn da khỏe đẹp cho khách hàng.', '/uploads/bacsi/bacsi_139_1762281693116.jpg', 231000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(140, 256, 'BS00139', 3, 'GS', 'Chứng chỉ đào tạo tại nước ngoài, Chứng chỉ phẫu thuật nội soi', 9, 'Chuyên gia hàng đầu về Sản phụ khoa với 9 năm công tác, chuyên sâu về điều trị vô sinh hiếm muộn, u xơ tử cung và các bệnh lý phụ khoa. Ứng dụng thành công nhiều kỹ thuật mới trong điều trị và phẫu thuật nội soi.', '/uploads/bacsi/bacsi_140_1762281699735.jpg', 390000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(141, 257, 'BS00140', 15, 'BS', 'Chứng chỉ chuyên khoa cấp I, Chứng chỉ hành nghề Y khoa', 28, 'Bác sĩ Thận Tiết niệu 28 năm kinh nghiệm, chuyên phẫu thuật nội soi tiết niệu, điều trị u bàng quang, tuyến tiền liệt. Thành thạo các kỹ thuật can thiệp tối thiểu xâm lấn. Luôn quan tâm đến chất lượng cuộc sống sau điều trị của bệnh nhân.', '/uploads/bacsi/bacsi_141_1762281705801.jpg', 386000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20'),
(142, 258, 'BS00141', 15, 'ThS', 'Chứng chỉ phẫu thuật nội soi, Chứng chỉ chuyên khoa cấp I', 22, 'Bác sĩ Thận Tiết niệu 22 năm kinh nghiệm, chuyên phẫu thuật nội soi tiết niệu, điều trị u bàng quang, tuyến tiền liệt. Thành thạo các kỹ thuật can thiệp tối thiểu xâm lấn. Luôn quan tâm đến chất lượng cuộc sống sau điều trị của bệnh nhân.', '/uploads/bacsi/bacsi_142_1762281712097.jpg', 281000.00, 0.00, 0, 'Đang làm việc', NULL, '2025-11-04 17:55:47', '2025-11-05 05:11:20');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `benhnhan`
--

CREATE TABLE `benhnhan` (
  `id` int(11) NOT NULL,
  `nguoi_dung_id` int(11) DEFAULT NULL COMMENT 'ID người dùng - NULL nếu là người thân',
  `ma_benh_nhan` varchar(20) NOT NULL,
  `nhom_mau` enum('A','B','AB','O','Không rõ') DEFAULT 'Không rõ',
  `chieu_cao` decimal(5,2) DEFAULT NULL COMMENT 'Đơn vị: cm',
  `can_nang` decimal(5,2) DEFAULT NULL COMMENT 'Đơn vị: kg',
  `tien_su_benh` text DEFAULT NULL,
  `di_ung` text DEFAULT NULL,
  `ghi_chu` text DEFAULT NULL,
  `nguoi_lien_he_khan_cap` varchar(100) DEFAULT NULL,
  `sdt_lien_he_khan_cap` varchar(15) DEFAULT NULL,
  `quan_he_nguoi_lien_he` varchar(50) DEFAULT NULL COMMENT 'Quan hệ của người liên hệ khẩn cấp với bệnh nhân',
  `bao_hiem_y_te` varchar(50) DEFAULT NULL,
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp(),
  `ngay_cap_nhat` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `benhnhan`
--

INSERT INTO `benhnhan` (`id`, `nguoi_dung_id`, `ma_benh_nhan`, `nhom_mau`, `chieu_cao`, `can_nang`, `tien_su_benh`, `di_ung`, `ghi_chu`, `nguoi_lien_he_khan_cap`, `sdt_lien_he_khan_cap`, `quan_he_nguoi_lien_he`, `bao_hiem_y_te`, `ngay_tao`, `ngay_cap_nhat`) VALUES
(1, 1, 'BN-2024-001234', 'A', 170.00, 65.00, NULL, NULL, NULL, 'Nguyễn Thị Hoa', '0987654321', 'Vợ/chồng', 'GD4010012345678', '2025-10-04 16:45:37', '2025-11-02 18:13:19'),
(2, 2, 'BN-2024-001235', 'O', 158.00, 52.00, NULL, NULL, NULL, 'Trần Văn Nam', '0976543210', 'Con', 'GD4010023456789', '2025-10-04 16:45:37', '2025-11-02 18:13:19'),
(3, 3, 'BN-2024-001236', 'B', 175.00, 70.00, NULL, NULL, NULL, 'Lê Thị Mai', '0965432109', 'Anh/chị/em', NULL, '2025-10-04 16:45:37', '2025-11-02 18:13:19'),
(6, 21, 'BN-2025-000004', 'O', NULL, NULL, '', '', NULL, 'Phạm Văn Hùng', '0954321098', 'Cha/mẹ', 'GD4010034567890', '2025-10-04 17:15:58', '2025-11-02 18:13:19'),
(7, 25, 'BN-2025-000025', 'Không rõ', NULL, NULL, NULL, NULL, NULL, 'Hoàng Thị Lan', '0943210987', 'Bạn bè', 'GD4010045678901', '2025-10-13 11:10:23', '2025-11-02 18:13:19'),
(8, 26, 'BN-2025-000026', 'Không rõ', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-13 15:33:44', '2025-10-13 15:33:44'),
(9, 27, 'BN-2025-000027', 'Không rõ', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-13 15:34:30', '2025-10-13 15:34:30'),
(10, 28, 'BN-2025-000028', 'Không rõ', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-13 15:35:15', '2025-10-13 15:35:15'),
(11, 33, 'BN-2025-000033', 'Không rõ', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 01:17:28', '2025-10-18 01:17:28'),
(43, 94, 'BN-000094', 'AB', 164.66, 72.14, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(44, 108, 'BN-000108', 'A', 167.78, 48.80, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(45, 110, 'BN-000110', 'AB', 160.91, 72.98, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(46, 90, 'BN-000090', 'AB', 182.20, 62.37, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(47, 95, 'BN-000095', 'O', 168.56, 83.29, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(48, 103, 'BN-000103', 'O', 167.90, 56.14, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(49, 113, 'BN-000113', 'B', 158.08, 72.08, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(50, 109, 'BN-000109', 'B', 157.33, 59.31, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(51, 96, 'BN-000096', 'A', 171.66, 73.14, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(52, 89, 'BN-000089', 'B', 180.53, 50.79, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(53, 86, 'BN-000086', 'AB', 160.12, 61.78, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(54, 104, 'BN-000104', 'A', 172.57, 71.77, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(55, 111, 'BN-000111', 'O', 172.69, 82.62, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(56, 97, 'BN-000097', 'B', 183.01, 78.85, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(57, 98, 'BN-000098', 'AB', 167.93, 69.62, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(58, 91, 'BN-000091', 'O', 178.54, 48.09, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(59, 99, 'BN-000099', 'O', 155.96, 82.14, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(60, 105, 'BN-000105', 'B', 171.40, 82.89, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(61, 84, 'BN-000084', 'A', 157.89, 70.61, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(62, 87, 'BN-000087', 'O', 182.36, 70.55, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(63, 106, 'BN-000106', 'AB', 168.74, 59.93, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(64, 92, 'BN-000092', 'A', 169.79, 58.80, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(65, 100, 'BN-000100', 'A', 162.38, 52.78, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(66, 85, 'BN-000085', 'B', 162.03, 68.54, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(67, 101, 'BN-000101', 'B', 162.18, 62.28, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(68, 107, 'BN-000107', 'O', 168.23, 81.38, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(69, 93, 'BN-000093', 'B', 161.74, 60.81, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(70, 88, 'BN-000088', 'A', 164.04, 57.87, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(71, 112, 'BN-000112', 'A', 176.14, 67.30, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(72, 102, 'BN-000102', 'AB', 175.20, 72.80, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2025-10-18 04:09:09', '2025-10-18 04:09:09'),
(73, 134, 'BN-2025-000134', 'O', NULL, NULL, '', '', NULL, 'Hữu Hoanh', '0928273732', NULL, NULL, '2025-10-24 17:14:53', '2025-11-07 07:35:58'),
(74, 141, 'BN-2025-000141', 'O', NULL, NULL, '', '', NULL, NULL, NULL, NULL, NULL, '2025-11-03 14:01:17', '2025-11-13 10:11:42'),
(75, 259, 'BN00042', 'A', 179.00, 47.00, 'Tiểu đường type 2', 'Dị ứng bụi', NULL, 'Đặng Thu Nga', '0846661566', 'Bố', 'BHYT7275698021', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(76, 260, 'BN00043', 'A', 174.00, 60.00, 'Tiểu đường type 2', 'Dị ứng Aspirin', NULL, 'Phan Minh Tâm', '0933094975', 'Em', 'BHYT8107843058', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(77, 261, 'BN00044', 'A', 174.00, 84.00, 'Viêm xoang mãn tính', 'Dị ứng bụi', NULL, 'Bùi Gia Kiên', '0592570720', 'Con', 'BHYT7997293090', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(78, 262, 'BN00045', 'A', 174.00, 57.00, 'Không có tiền sử bệnh lý đặc biệt', 'Dị ứng phấn hoa', NULL, 'Ngô Minh Nhung', '0880701525', 'Anh/Chị', 'BHYT1049766184', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(79, 263, 'BN00046', 'O', 160.00, 80.00, 'Viêm xoang mãn tính', 'Dị ứng Penicillin', NULL, 'Nguyễn Văn Trung', '0996138791', 'Mẹ', 'BHYT1146872110', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(80, 264, 'BN00047', 'AB', 154.00, 52.00, 'Viêm gan B đã điều trị', 'Dị ứng bụi', NULL, 'Ngô Hoàng Nam', '0359975618', 'Em', 'BHYT2168427150', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(81, 265, 'BN00048', 'O', 176.00, 66.00, 'Tiểu đường type 2', 'Dị ứng bụi', NULL, 'Dương Khánh Ngọc', '0362442548', 'Mẹ', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(82, 266, 'BN00049', 'Không rõ', 160.00, 69.00, 'Viêm xoang mãn tính', 'Dị ứng Penicillin', NULL, 'Võ Quốc Cường', '0952350077', 'Mẹ', 'BHYT8588487593', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(83, 267, 'BN00050', 'AB', 171.00, 66.00, 'Viêm xoang mãn tính', 'Không có dị ứng', NULL, 'Phan Thành Khoa', '0842619715', 'Con', 'BHYT4793821271', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(84, 268, 'BN00051', 'B', 169.00, 77.00, 'Không có tiền sử bệnh lý đặc biệt', 'Không có dị ứng', NULL, 'Đặng Thanh Hùng', '0934031661', 'Chồng', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(85, 269, 'BN00052', 'O', 165.00, 83.00, 'Không có tiền sử bệnh lý đặc biệt', 'Dị ứng bụi', NULL, 'Đỗ Thu Tâm', '0875532932', 'Mẹ', 'BHYT5044933221', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(86, 270, 'BN00053', 'O', 164.00, 69.00, 'Cao huyết áp', 'Dị ứng phấn hoa', NULL, 'Hoàng Bảo Ngọc', '0834760099', 'Vợ', 'BHYT5506675565', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(87, 271, 'BN00054', 'Không rõ', 176.00, 75.00, 'Cao huyết áp', 'Dị ứng Penicillin', NULL, 'Nguyễn Hữu Trang', '0968057124', 'Chồng', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(88, 272, 'BN00055', 'O', 175.00, 73.00, 'Viêm xoang mãn tính', 'Dị ứng Aspirin', NULL, 'Võ Thị Long', '0346612846', 'Bố', 'BHYT5063164930', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(89, 273, 'BN00056', 'B', 172.00, 73.00, 'Dạ dày - tá tràng', 'Dị ứng Penicillin', NULL, 'Bùi Bảo Chi', '0330991975', 'Con', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(90, 274, 'BN00057', 'O', 154.00, 88.00, 'Suy giáp', 'Không có dị ứng', NULL, 'Vũ Thanh Kiên', '0842935121', 'Anh/Chị', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(91, 275, 'BN00058', 'B', 158.00, 45.00, 'Suy giáp', 'Dị ứng phấn hoa', NULL, 'Đỗ Hữu Anh', '0783871333', 'Mẹ', 'BHYT5878780053', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(92, 276, 'BN00059', 'AB', 166.00, 48.00, 'Suy giáp', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Hồ Thanh Thắng', '0985468673', 'Mẹ', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(93, 277, 'BN00060', 'A', 169.00, 82.00, 'Hen phế quản', 'Không có dị ứng', NULL, 'Huỳnh Bảo Tài', '0868748542', 'Con', 'BHYT2706295712', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(94, 278, 'BN00061', 'O', 161.00, 85.00, 'Tiểu đường type 2', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Đỗ Minh Đạt', '0895117161', 'Con', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(95, 279, 'BN00062', 'Không rõ', 157.00, 86.00, 'Hen phế quản', 'Dị ứng bụi', NULL, 'Hoàng Thu Hải', '0895546975', 'Chồng', 'BHYT5328691942', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(96, 280, 'BN00063', 'AB', 163.00, 76.00, 'Không có tiền sử bệnh lý đặc biệt', 'Dị ứng bụi', NULL, 'Ngô Hoàng Chi', '0894701710', 'Anh/Chị', 'BHYT8358065072', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(97, 281, 'BN00064', 'O', 156.00, 49.00, 'Viêm xoang mãn tính', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Huỳnh Gia Dũng', '0312197851', 'Chồng', 'BHYT3879489779', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(98, 282, 'BN00065', 'Không rõ', 157.00, 52.00, 'Không có tiền sử bệnh lý đặc biệt', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Đỗ Khánh Đạt', '0572827116', 'Bố', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(99, 283, 'BN00066', 'O', 172.00, 57.00, 'Tiểu đường type 2', 'Dị ứng Penicillin', NULL, 'Đỗ Anh Lan', '0960495307', 'Anh/Chị', 'BHYT5636209472', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(100, 284, 'BN00067', 'O', 158.00, 46.00, 'Không có tiền sử bệnh lý đặc biệt', 'Dị ứng Aspirin', NULL, 'Vũ Thanh Ngọc', '0848298422', 'Con', 'BHYT5252788558', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(101, 285, 'BN00068', 'Không rõ', 170.00, 71.00, 'Không có tiền sử bệnh lý đặc biệt', 'Dị ứng Penicillin', NULL, 'Đỗ Gia Thắng', '0962162361', 'Mẹ', 'BHYT1777823315', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(102, 286, 'BN00069', 'AB', 161.00, 47.00, 'Viêm xoang mãn tính', 'Dị ứng phấn hoa', NULL, 'Phan Văn Long', '0963924169', 'Vợ', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(103, 287, 'BN00070', 'O', 151.00, 69.00, 'Tiểu đường type 2', 'Dị ứng bụi', NULL, 'Vũ Văn Mai', '0962051621', 'Con', 'BHYT4468870244', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(104, 288, 'BN00071', 'B', 174.00, 48.00, 'Dạ dày - tá tràng', 'Dị ứng phấn hoa', NULL, 'Lý Gia Phong', '0774077859', 'Con', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(105, 289, 'BN00072', 'B', 164.00, 73.00, 'Suy giáp', 'Không có dị ứng', NULL, 'Đặng Văn Hùng', '0375432567', 'Em', 'BHYT6259193002', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(106, 290, 'BN00073', 'O', 158.00, 59.00, 'Dạ dày - tá tràng', 'Dị ứng phấn hoa', NULL, 'Trần Đức Anh', '0767977762', 'Em', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(107, 291, 'BN00074', 'O', 169.00, 57.00, 'Dạ dày - tá tràng', 'Dị ứng Aspirin', NULL, 'Trần Thanh Tâm', '0928572805', 'Mẹ', 'BHYT5799702507', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(108, 292, 'BN00075', 'AB', 174.00, 61.00, 'Suy giáp', 'Dị ứng Aspirin', NULL, 'Võ Quốc Trung', '0361869604', 'Vợ', 'BHYT6524308662', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(109, 293, 'BN00076', 'AB', 160.00, 60.00, 'Viêm xoang mãn tính', 'Không có dị ứng', NULL, 'Bùi Thu Dũng', '0922032990', 'Anh/Chị', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(110, 294, 'BN00077', 'A', 163.00, 80.00, 'Hen phế quản', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Võ Thu Nhung', '0724311162', 'Con', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(111, 295, 'BN00078', 'O', 171.00, 45.00, 'Dạ dày - tá tràng', 'Dị ứng bụi', NULL, 'Bùi Thu Cường', '0970550521', 'Mẹ', 'BHYT2988726037', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(112, 296, 'BN00079', 'A', 161.00, 89.00, 'Suy giáp', 'Dị ứng phấn hoa', NULL, 'Vũ Thu Linh', '0591403963', 'Vợ', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(113, 297, 'BN00080', 'B', 173.00, 90.00, 'Không có tiền sử bệnh lý đặc biệt', 'Dị ứng bụi', NULL, 'Dương Thị Dung', '0343405931', 'Chồng', 'BHYT4223010036', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(114, 298, 'BN00081', 'A', 152.00, 64.00, 'Cao huyết áp', 'Dị ứng Aspirin', NULL, 'Bùi Minh Lan', '0946716901', 'Chồng', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(115, 299, 'BN00082', 'AB', 179.00, 67.00, 'Viêm gan B đã điều trị', 'Dị ứng Aspirin', NULL, 'Trần Khánh Kiên', '0738781145', 'Chồng', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(116, 300, 'BN00083', 'A', 167.00, 66.00, 'Không có tiền sử bệnh lý đặc biệt', 'Dị ứng hải sản', NULL, 'Đỗ Văn Thắng', '0875383040', 'Anh/Chị', 'BHYT5936663676', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(117, 301, 'BN00084', 'O', 178.00, 50.00, 'Viêm xoang mãn tính', 'Không có dị ứng', NULL, 'Trần Bảo Linh', '0797148508', 'Em', 'BHYT7655862285', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(118, 302, 'BN00085', 'A', 156.00, 45.00, 'Dạ dày - tá tràng', 'Dị ứng Aspirin', NULL, 'Lê Phương Tâm', '0771327666', 'Vợ', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(119, 303, 'BN00086', 'A', 173.00, 78.00, 'Không có tiền sử bệnh lý đặc biệt', 'Dị ứng Aspirin', NULL, 'Dương Bảo Dũng', '0777647375', 'Em', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(120, 304, 'BN00087', 'AB', 169.00, 64.00, 'Tiểu đường type 2', 'Dị ứng Penicillin', NULL, 'Huỳnh Thị Đạt', '0985921976', 'Em', 'BHYT2649737205', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(121, 305, 'BN00088', 'A', 169.00, 68.00, 'Suy giáp', 'Dị ứng Aspirin', NULL, 'Lê Minh Hoa', '0884058510', 'Con', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(122, 306, 'BN00089', 'AB', 169.00, 75.00, 'Viêm xoang mãn tính', 'Dị ứng bụi', NULL, 'Vũ Thu Dũng', '0815722712', 'Chồng', 'BHYT8291965672', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(123, 307, 'BN00090', 'A', 180.00, 85.00, 'Dạ dày - tá tràng', 'Không có dị ứng', NULL, 'Phan Bảo Hương', '0984712554', 'Vợ', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(124, 308, 'BN00091', 'B', 172.00, 71.00, 'Cao huyết áp', 'Dị ứng hải sản', NULL, 'Phan Bảo Yến', '0786236122', 'Bố', 'BHYT9211763524', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(125, 309, 'BN00092', 'A', 158.00, 60.00, 'Cao huyết áp', 'Dị ứng phấn hoa', NULL, 'Nguyễn Minh Mai', '0390766753', 'Con', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(126, 310, 'BN00093', 'A', 162.00, 65.00, 'Cao huyết áp', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Bùi Bảo Bình', '0995911508', 'Vợ', 'BHYT3249285656', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(127, 311, 'BN00094', 'O', 151.00, 56.00, 'Hen phế quản', 'Dị ứng bụi', NULL, 'Lê Bảo Anh', '0883904996', 'Bố', 'BHYT9596905493', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(128, 312, 'BN00095', 'B', 171.00, 81.00, 'Cao huyết áp', 'Không có dị ứng', NULL, 'Dương Thị Trung', '0939569475', 'Vợ', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(129, 313, 'BN00096', 'A', 164.00, 72.00, 'Viêm gan B đã điều trị', 'Dị ứng phấn hoa', NULL, 'Trần Đức Ngọc', '0723379327', 'Em', 'BHYT7450112890', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(130, 314, 'BN00097', 'AB', 151.00, 73.00, 'Cao huyết áp', 'Dị ứng hải sản', NULL, 'Phan Anh Phong', '0595841570', 'Chồng', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(131, 315, 'BN00098', 'AB', 178.00, 77.00, 'Cao huyết áp', 'Dị ứng Penicillin', NULL, 'Nguyễn Thị Hải', '0594066235', 'Chồng', 'BHYT9743035956', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(132, 316, 'BN00099', 'B', 156.00, 68.00, 'Viêm xoang mãn tính', 'Dị ứng bụi', NULL, 'Vũ Khánh Tâm', '0325607743', 'Chồng', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(133, 317, 'BN00100', 'A', 167.00, 75.00, 'Viêm xoang mãn tính', 'Không có dị ứng', NULL, 'Hồ Thị Thảo', '0813423961', 'Con', 'BHYT2333618714', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(134, 318, 'BN00101', 'AB', 177.00, 58.00, 'Viêm gan B đã điều trị', 'Dị ứng Aspirin', NULL, 'Đặng Văn An', '0739173756', 'Con', 'BHYT7655140782', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(135, 319, 'BN00102', 'B', 170.00, 54.00, 'Không có tiền sử bệnh lý đặc biệt', 'Dị ứng Penicillin', NULL, 'Dương Thị Yến', '0974718818', 'Bố', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(136, 320, 'BN00103', 'B', 163.00, 77.00, 'Cao huyết áp', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Nguyễn Văn Vy', '0749974563', 'Bố', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(137, 321, 'BN00104', 'O', 161.00, 72.00, 'Không có tiền sử bệnh lý đặc biệt', 'Dị ứng Penicillin', NULL, 'Dương Gia An', '0369542326', 'Mẹ', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(138, 322, 'BN00105', 'AB', 155.00, 86.00, 'Dạ dày - tá tràng', 'Dị ứng bụi', NULL, 'Hồ Thanh My', '0363298260', 'Anh/Chị', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(139, 323, 'BN00106', 'A', 159.00, 74.00, 'Dạ dày - tá tràng', 'Không có dị ứng', NULL, 'Ngô Bảo Hùng', '0868050156', 'Chồng', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(140, 324, 'BN00107', 'B', 155.00, 60.00, 'Viêm xoang mãn tính', 'Dị ứng phấn hoa', NULL, 'Dương Thị Lan', '0511709821', 'Em', 'BHYT7790072539', '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(141, 325, 'BN00108', 'B', 172.00, 68.00, 'Viêm gan B đã điều trị', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Lý Minh Hà', '0979142602', 'Chồng', NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(142, 326, 'BN00109', 'B', 175.00, 53.00, 'Hen phế quản', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Phan Văn Hà', '0874630624', 'Chồng', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(143, 327, 'BN00110', 'AB', 180.00, 66.00, 'Tiểu đường type 2', 'Dị ứng phấn hoa', NULL, 'Huỳnh Minh Phương', '0853638630', 'Em', 'BHYT4973143243', '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(144, 328, 'BN00111', 'B', 163.00, 49.00, 'Suy giáp', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Võ Bảo My', '0760243824', 'Anh/Chị', 'BHYT6270259456', '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(145, 329, 'BN00112', 'A', 150.00, 75.00, 'Hen phế quản', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Nguyễn Quốc Hằng', '0953681060', 'Con', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(146, 330, 'BN00113', 'A', 152.00, 62.00, 'Cao huyết áp', 'Dị ứng Penicillin', NULL, 'Nguyễn Minh Linh', '0840701714', 'Mẹ', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(147, 331, 'BN00114', 'Không rõ', 178.00, 81.00, 'Suy giáp', 'Dị ứng Penicillin', NULL, 'Đặng Khánh Hương', '0975865199', 'Em', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(148, 332, 'BN00115', 'A', 163.00, 88.00, 'Hen phế quản', 'Dị ứng Aspirin', NULL, 'Phạm Bảo My', '0766466079', 'Anh/Chị', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(149, 333, 'BN00116', 'AB', 171.00, 48.00, 'Viêm xoang mãn tính', 'Dị ứng Penicillin', NULL, 'Đặng Hữu Hằng', '0316993774', 'Mẹ', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(150, 334, 'BN00117', 'Không rõ', 154.00, 60.00, 'Dạ dày - tá tràng', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Phan Gia Hà', '0535268314', 'Em', 'BHYT2860115570', '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(151, 335, 'BN00118', 'B', 165.00, 67.00, 'Viêm xoang mãn tính', 'Dị ứng Aspirin', NULL, 'Dương Thu Kiên', '0850430523', 'Con', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(152, 336, 'BN00119', 'Không rõ', 152.00, 68.00, 'Tiểu đường type 2', 'Dị ứng hải sản', NULL, 'Phạm Thu Kiên', '0912726272', 'Bố', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(153, 337, 'BN00120', 'AB', 180.00, 54.00, 'Suy giáp', 'Dị ứng Penicillin', NULL, 'Huỳnh Phương Tài', '0876261017', 'Chồng', 'BHYT4515336367', '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(154, 338, 'BN00121', 'Không rõ', 180.00, 67.00, 'Tiểu đường type 2', 'Dị ứng Penicillin', NULL, 'Nguyễn Quốc Khoa', '0910907223', 'Con', 'BHYT5637343220', '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(155, 339, 'BN00122', 'A', 152.00, 75.00, 'Không có tiền sử bệnh lý đặc biệt', 'Dị ứng bụi', NULL, 'Huỳnh Phương Bình', '0834126567', 'Chồng', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(156, 340, 'BN00123', 'AB', 178.00, 50.00, 'Viêm gan B đã điều trị', 'Dị ứng Penicillin', NULL, 'Nguyễn Thanh Phương', '0395531162', 'Mẹ', 'BHYT3171629892', '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(157, 341, 'BN00124', 'B', 171.00, 47.00, 'Tiểu đường type 2', 'Dị ứng bụi', NULL, 'Đỗ Hoàng Hùng', '0725910445', 'Vợ', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(158, 342, 'BN00125', 'O', 176.00, 64.00, 'Không có tiền sử bệnh lý đặc biệt', 'Dị ứng phấn hoa', NULL, 'Hoàng Đức Phương', '0351414183', 'Em', 'BHYT1780754202', '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(159, 343, 'BN00126', 'B', 155.00, 87.00, 'Không có tiền sử bệnh lý đặc biệt', 'Dị ứng Penicillin', NULL, 'Hoàng Thu Phương', '0931616023', 'Mẹ', 'BHYT8141391575', '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(160, 344, 'BN00127', 'Không rõ', 173.00, 90.00, 'Dạ dày - tá tràng', 'Dị ứng Aspirin', NULL, 'Lý Minh An', '0545643958', 'Con', 'BHYT3573405192', '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(161, 345, 'BN00128', 'A', 169.00, 59.00, 'Suy giáp', 'Dị ứng bụi', NULL, 'Hồ Đức Nam', '0986195867', 'Con', 'BHYT4366117966', '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(162, 346, 'BN00129', 'Không rõ', 172.00, 77.00, 'Cao huyết áp', 'Dị ứng Penicillin', NULL, 'Trần Thị Hải', '0867150630', 'Con', 'BHYT1965533976', '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(163, 347, 'BN00130', 'AB', 173.00, 55.00, 'Dạ dày - tá tràng', 'Dị ứng Aspirin', NULL, 'Bùi Gia My', '0846936459', 'Anh/Chị', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(164, 348, 'BN00131', 'A', 176.00, 76.00, 'Viêm xoang mãn tính', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Phạm Minh Dung', '0847974057', 'Em', 'BHYT7810161925', '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(165, 349, 'BN00132', 'AB', 170.00, 74.00, 'Suy giáp', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Lý Đức Dung', '0795019691', 'Em', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(166, 350, 'BN00133', 'A', 180.00, 82.00, 'Tiểu đường type 2', 'Dị ứng phấn hoa', NULL, 'Vũ Văn Thắng', '0875488045', 'Chồng', 'BHYT2252706472', '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(167, 351, 'BN00134', 'AB', 157.00, 75.00, 'Cao huyết áp', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Huỳnh Thị Cường', '0568147603', 'Vợ', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(168, 352, 'BN00135', 'AB', 161.00, 82.00, 'Không có tiền sử bệnh lý đặc biệt', 'Dị ứng Aspirin', NULL, 'Nguyễn Thanh Quân', '0843568677', 'Mẹ', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(169, 353, 'BN00136', 'O', 167.00, 47.00, 'Dạ dày - tá tràng', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Bùi Hoàng Quân', '0985247522', 'Bố', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(170, 354, 'BN00137', 'O', 174.00, 86.00, 'Dạ dày - tá tràng', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Lê Minh Long', '0955533278', 'Con', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(171, 355, 'BN00138', 'Không rõ', 162.00, 71.00, 'Dạ dày - tá tràng', 'Dị ứng hải sản', NULL, 'Lý Anh Dung', '0965526848', 'Bố', 'BHYT7606789366', '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(172, 356, 'BN00139', 'AB', 157.00, 65.00, 'Dạ dày - tá tràng', 'Dị ứng các loại kháng sinh nhóm Cephalosporin', NULL, 'Võ Thị Đạt', '0967523440', 'Chồng', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(173, 357, 'BN00140', 'Không rõ', 170.00, 82.00, 'Tiểu đường type 2', 'Dị ứng phấn hoa', NULL, 'Lý Văn Hằng', '0361287148', 'Vợ', NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(174, 358, 'BN00141', 'AB', 175.00, 78.00, 'Tiểu đường type 2', 'Dị ứng bụi', NULL, 'Đỗ Khánh Đạt', '0936635875', 'Em', 'BHYT7541072810', '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(175, NULL, 'BN-FD2C3705', 'Không rõ', NULL, NULL, NULL, NULL, NULL, 'ASSDFWWE', '0239481912', 'Đồng nghiệp', NULL, '2025-11-11 17:30:13', '2025-11-11 17:30:13'),
(176, NULL, 'BN-BA48891D', 'Không rõ', NULL, NULL, NULL, NULL, NULL, 'ASSDFWWE', '0239481912', 'Đồng nghiệp', NULL, '2025-11-11 17:30:15', '2025-11-11 17:30:15'),
(177, NULL, 'BN-435FF7D2', 'Không rõ', NULL, NULL, NULL, NULL, NULL, 'ASSDFWWE', '0239481912', 'Đồng nghiệp', NULL, '2025-11-11 17:30:16', '2025-11-11 17:30:16'),
(178, NULL, 'BN-B54FAE90', 'Không rõ', NULL, NULL, NULL, NULL, NULL, 'ASSDFWWE', '0239481912', 'Đồng nghiệp', NULL, '2025-11-11 17:30:16', '2025-11-11 17:30:16'),
(179, NULL, 'BN-14D953EB', 'Không rõ', NULL, NULL, NULL, NULL, NULL, 'ASSDFWWE', '0239481912', 'Đồng nghiệp', NULL, '2025-11-11 17:30:29', '2025-11-11 17:30:29'),
(180, NULL, 'BN-9CE61BFD', 'Không rõ', NULL, NULL, NULL, NULL, NULL, 'ASSDFWWE', '0239481912', 'Đồng nghiệp', NULL, '2025-11-11 17:30:31', '2025-11-11 17:30:31'),
(181, NULL, 'BN-CFFE5F60', 'Không rõ', NULL, NULL, NULL, NULL, NULL, 'ASSDFWWE', '0239481912', 'Đồng nghiệp', NULL, '2025-11-11 17:30:31', '2025-11-11 17:30:31'),
(182, NULL, 'BN-A7559AA8', 'Không rõ', NULL, NULL, NULL, NULL, NULL, 'ASSDFWWE', '0239481912', 'Đồng nghiệp', NULL, '2025-11-11 17:30:31', '2025-11-11 17:30:31'),
(183, NULL, 'BN-187F2D08', 'Không rõ', NULL, NULL, NULL, NULL, NULL, 'Huỳnh Anh', '0291828111', 'Anh/Chị', NULL, '2025-11-11 17:31:40', '2025-11-11 17:31:40'),
(184, NULL, 'BN-30447301', 'Không rõ', NULL, NULL, NULL, NULL, NULL, 'Huỳnh Anh', '0291828111', 'Anh/Chị', NULL, '2025-11-11 17:33:16', '2025-11-11 17:33:16'),
(185, NULL, 'BN-CA15C174', 'Không rõ', NULL, NULL, NULL, NULL, NULL, 'ANHSGHDJ', '0291726171', 'Con', NULL, '2025-11-11 18:28:25', '2025-11-11 18:28:25'),
(186, 359, 'BN-2025-000359', 'Không rõ', NULL, NULL, NULL, NULL, NULL, 'Xĩn Lâm Sông', '0928172632', 'Vợ/Chồng', NULL, '2025-11-15 17:47:02', '2025-11-15 17:48:22'),
(187, NULL, 'BN-6391E0AF', 'Không rõ', NULL, NULL, NULL, NULL, NULL, 'Đỗ Hậu', '03928472634', 'Mẹ', NULL, '2025-11-15 17:49:47', '2025-11-15 17:49:47');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `cai_dat_he_thong`
--

CREATE TABLE `cai_dat_he_thong` (
  `id` int(11) NOT NULL,
  `khoa` varchar(50) NOT NULL COMMENT 'Khóa cài đặt: hospital_name, email_host, etc.',
  `gia_tri` text NOT NULL COMMENT 'Giá trị cài đặt (có thể là JSON)',
  `mo_ta` varchar(255) DEFAULT NULL COMMENT 'Mô tả cài đặt',
  `ngay_tao` datetime DEFAULT current_timestamp(),
  `ngay_cap_nhat` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `cai_dat_he_thong`
--

INSERT INTO `cai_dat_he_thong` (`id`, `khoa`, `gia_tri`, `mo_ta`, `ngay_tao`, `ngay_cap_nhat`) VALUES
(1, 'hospital_name', 'Bệnh viện Bình Dương', 'Tên bệnh viện', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(2, 'hospital_address', '123 Đường ABC, Phường XYZ, Thành phố Thủ Dầu Một, Bình Dương', 'Địa chỉ bệnh viện', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(3, 'hospital_phone', '0274 123 4567', 'Số điện thoại', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(4, 'hospital_email', 'info@benhvienbinhduong.vn', 'Email liên hệ', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(5, 'hospital_website', 'https://benhvienbinhduong.vn', 'Website', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(6, 'email_host', 'smtp.gmail.com', 'SMTP Host', '2025-10-13 18:41:07', '2025-10-13 18:56:10'),
(7, 'email_port', '587', 'SMTP Port', '2025-10-13 18:41:07', '2025-10-13 18:56:10'),
(8, 'email_user', 'noreply@benhvienbinhduong.vn', 'SMTP Username', '2025-10-13 18:41:07', '2025-10-13 18:56:10'),
(9, 'email_from_name', 'Bệnh viện Bình Dương', 'Tên người gửi', '2025-10-13 18:41:07', '2025-10-13 18:56:10'),
(10, 'email_from_address', 'noreply@benhvienbinhduong.vn', 'Email người gửi', '2025-10-13 18:41:07', '2025-10-13 18:56:10'),
(11, 'payment_methods', '[\"cash\",\"vnpay\",\"momo\"]', 'Phương thức thanh toán', '2025-10-13 18:41:07', '2025-10-13 18:56:10'),
(12, 'vnpay_tmn_code', '', 'VNPay TMN Code', '2025-10-13 18:41:07', '2025-10-13 18:56:10'),
(13, 'momo_partner_code', '', 'MoMo Partner Code', '2025-10-13 18:41:07', '2025-10-13 18:56:10'),
(14, 'timezone', 'Asia/Ho_Chi_Minh', 'Múi giờ', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(15, 'language', 'vi', 'Ngôn ngữ', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(16, 'date_format', 'DD/MM/YYYY', 'Định dạng ngày', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(17, 'time_format', '24h', 'Định dạng giờ', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(18, 'currency', 'VND', 'Đơn vị tiền tệ', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(19, 'appointment_duration', '30', 'Thời gian mỗi ca khám (phút)', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(20, 'max_advance_booking_days', '30', 'Số ngày đặt trước tối đa', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(21, 'min_advance_booking_hours', '2', 'Thời gian đặt trước tối thiểu (giờ)', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(22, 'allow_cancellation', 'true', 'Cho phép hủy lịch', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(23, 'cancellation_hours', '24', 'Thời gian hủy trước (giờ)', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(24, 'enable_email_notification', 'true', 'Bật thông báo email', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(25, 'enable_sms_notification', 'false', 'Bật thông báo SMS', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(26, 'enable_push_notification', 'true', 'Bật thông báo Push', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(27, 'session_timeout', '60', 'Thời gian hết phiên (phút)', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(28, 'password_min_length', '8', 'Độ dài mật khẩu tối thiểu', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(29, 'password_require_special_char', 'true', 'Yêu cầu ký tự đặc biệt', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(30, 'max_login_attempts', '5', 'Số lần đăng nhập sai tối đa', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(31, 'auto_backup', 'true', 'Bật sao lưu tự động', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(32, 'backup_frequency', 'daily', 'Tần suất sao lưu', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(33, 'backup_time', '02:00', 'Thời gian sao lưu', '2025-10-13 18:41:07', '2025-10-13 18:56:15'),
(58, 'enable_s_m_s_notification', 'false', NULL, '2025-10-13 18:41:52', '2025-10-13 18:56:10');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `cai_dat_nhac_nho`
--

CREATE TABLE `cai_dat_nhac_nho` (
  `id` int(11) NOT NULL,
  `kham_dinh_ky_id` int(11) NOT NULL,
  `nhac_truoc_bao_nhieu_ngay` int(11) DEFAULT 7 COMMENT 'Nhắc trước X ngày',
  `gio_gui_thong_bao` time DEFAULT '09:00:00' COMMENT 'Giờ gửi thông báo',
  `gio_gui_email` time DEFAULT '08:00:00' COMMENT 'Giờ gửi email',
  `nhac_lai` tinyint(1) DEFAULT 0 COMMENT 'Có nhắc lại không',
  `tan_suat_nhac_lai` int(11) DEFAULT 3 COMMENT 'Nhắc lại sau X ngày',
  `so_lan_nhac_lai_toi_da` int(11) DEFAULT 3 COMMENT 'Nhắc tối đa X lần',
  `tieu_de_email` varchar(255) DEFAULT NULL,
  `noi_dung_email_mau` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Cài đặt chi tiết về nhắc nhở cho từng chương trình';

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `chi_so_suc_khoe`
--

CREATE TABLE `chi_so_suc_khoe` (
  `id` int(11) NOT NULL,
  `kham_dinh_ky_id` int(11) NOT NULL,
  `dat_lich_id` int(11) DEFAULT NULL COMMENT 'Liên kết với lần khám',
  `ngay_do` date NOT NULL,
  `lan_do_thu` int(11) DEFAULT NULL COMMENT 'Lần đo thứ mấy trong chương trình',
  `can_nang` decimal(5,2) DEFAULT NULL COMMENT 'Cân nặng (kg)',
  `chieu_cao` decimal(5,2) DEFAULT NULL COMMENT 'Chiều cao (cm)',
  `bmi` decimal(4,2) DEFAULT NULL COMMENT 'Chỉ số BMI',
  `huyet_ap_tam_thu` int(11) DEFAULT NULL COMMENT 'Huyết áp tâm thu (mmHg)',
  `huyet_ap_tam_truong` int(11) DEFAULT NULL COMMENT 'Huyết áp tâm trương (mmHg)',
  `nhip_tim` int(11) DEFAULT NULL COMMENT 'Nhịp tim (bpm)',
  `duong_huyet` decimal(5,2) DEFAULT NULL COMMENT 'Đường huyết (mg/dL)',
  `cholesterol` decimal(5,2) DEFAULT NULL COMMENT 'Cholesterol (mg/dL)',
  `hdl` decimal(5,2) DEFAULT NULL COMMENT 'HDL (mg/dL)',
  `ldl` decimal(5,2) DEFAULT NULL COMMENT 'LDL (mg/dL)',
  `triglycerides` decimal(5,2) DEFAULT NULL COMMENT 'Triglycerides (mg/dL)',
  `sgot` decimal(5,2) DEFAULT NULL COMMENT 'SGOT (U/L)',
  `sgpt` decimal(5,2) DEFAULT NULL COMMENT 'SGPT (U/L)',
  `creatinine` decimal(5,2) DEFAULT NULL COMMENT 'Creatinine (mg/dL)',
  `ure` decimal(5,2) DEFAULT NULL COMMENT 'Ure (mg/dL)',
  `chi_so_khac` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Các chỉ số khác dạng JSON' CHECK (json_valid(`chi_so_khac`)),
  `danh_gia_bac_si` text DEFAULT NULL,
  `ket_luan` text DEFAULT NULL,
  `ghi_chu` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Lưu trữ các chỉ số sức khỏe qua mỗi lần khám định kỳ';

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `chuyenkhoa`
--

CREATE TABLE `chuyenkhoa` (
  `id` int(11) NOT NULL,
  `ten_chuyen_khoa` varchar(100) NOT NULL,
  `mo_ta` text DEFAULT NULL,
  `icon` varchar(50) DEFAULT NULL,
  `hinh_anh` varchar(255) DEFAULT NULL,
  `trang_thai` enum('Hoạt động','Tạm ngưng') DEFAULT 'Hoạt động',
  `loai_kham` enum('kham_benh','kham_suc_khoe','tat_ca') DEFAULT 'kham_benh',
  `thu_tu_hien_thi` int(11) DEFAULT 0,
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `chuyenkhoa`
--

INSERT INTO `chuyenkhoa` (`id`, `ten_chuyen_khoa`, `mo_ta`, `icon`, `hinh_anh`, `trang_thai`, `loai_kham`, `thu_tu_hien_thi`, `ngay_tao`) VALUES
(1, 'Tim Mạch', 'Chăm sóc chuyên sâu cho tim mạch, từ tầm soát phòng ngừa đến các thủ thuật tim mạch tiên tiến', '❤️', NULL, 'Hoạt động', 'kham_benh', 1, '2025-10-04 16:45:37'),
(2, 'Thần Kinh', 'Chẩn đoán và điều trị toàn diện các bệnh lý về não, cột sống và hệ thần kinh', '🧠', NULL, 'Hoạt động', 'kham_benh', 2, '2025-10-04 16:45:37'),
(3, 'Nhi Khoa', 'Chăm sóc tận tâm và nhẹ nhàng cho trẻ sơ sinh, trẻ em và thanh thiếu niên', '😊', NULL, 'Hoạt động', 'kham_benh', 3, '2025-10-04 16:45:37'),
(4, 'Chấn Thương Chỉnh Hình', 'Điều trị chuyên sâu các chấn thương và bệnh lý về hệ cơ xương khớp', '🦴', NULL, 'Hoạt động', 'kham_benh', 4, '2025-10-04 16:45:37'),
(5, 'Ung Bướu', 'Chăm sóc ung thư tiên tiến và đầy tình thương, từ chẩn đoán đến hồi phục', '🔬', NULL, 'Hoạt động', 'kham_benh', 5, '2025-10-04 16:45:37'),
(6, 'Y Học Gia Đình', 'Chăm sóc sức khỏe toàn diện cho mọi lứa tuổi, tập trung vào sức khỏe phòng ngừa', '👥', NULL, 'Hoạt động', 'kham_benh', 6, '2025-10-04 16:45:37'),
(7, 'Da Liễu', 'Chẩn đoán và điều trị các bệnh lý về da, móng và tóc', '💆', NULL, 'Hoạt động', 'kham_benh', 7, '2025-10-04 16:45:37'),
(8, 'Mắt', 'Khám và điều trị các bệnh lý về mắt', '👁️', NULL, 'Hoạt động', 'kham_benh', 8, '2025-10-04 16:45:37'),
(9, 'Cơ Xương Khớp', 'Chuyên khoa khám và điều trị các bệnh lý về cơ, xương, khớp', '🦴', NULL, 'Hoạt động', 'kham_benh', 0, '2025-11-03 16:15:19'),
(10, 'Gan Mật', 'Chuyên khoa khám và điều trị các bệnh lý về gan, mật', '🫀', NULL, 'Hoạt động', 'kham_benh', 0, '2025-11-03 16:15:19'),
(11, 'Nội Tiết', 'Chuyên khoa khám và điều trị các bệnh lý về nội tiết, tiểu đường', '⚕️', NULL, 'Hoạt động', 'kham_benh', 0, '2025-11-03 16:15:19'),
(12, 'Phụ Khoa', 'Chuyên khoa khám và điều trị các bệnh lý phụ khoa', '👩‍⚕️', NULL, 'Hoạt động', 'kham_benh', 0, '2025-11-03 16:15:19'),
(13, 'Răng Hàm Mặt', 'Chuyên khoa khám và điều trị các bệnh lý về răng, hàm, mặt', '🦷', NULL, 'Hoạt động', 'kham_benh', 0, '2025-11-03 16:15:19'),
(14, 'Khám Sức Khỏe Tổng Quát', 'Khám sức khỏe tổng quát, định kỳ, xin việc', '🩺', NULL, 'Hoạt động', 'kham_suc_khoe', 0, '2025-11-03 16:15:19'),
(15, 'Giao Thông Vận Tải', 'Khám sức khỏe cho lái xe các loại, cấp giấy phép lái xe', '🚗', NULL, 'Hoạt động', 'kham_suc_khoe', 0, '2025-11-03 16:15:19'),
(16, 'Y Tế Công Cộng', 'Khám sức khỏe cho ngành thực phẩm, dịch vụ ăn uống', '🏥', NULL, 'Hoạt động', 'kham_suc_khoe', 0, '2025-11-03 16:15:19'),
(17, 'Nội Khoa Tổng Quát', 'Khám và điều trị các bệnh nội khoa', NULL, NULL, '', 'kham_benh', 0, '2025-11-13 08:22:59'),
(18, 'Ngoại Khoa', 'Phẫu thuật và điều trị ngoại khoa', NULL, NULL, '', 'kham_benh', 0, '2025-11-13 08:22:59'),
(19, 'Hô Hấp', 'Chuyên khoa hô hấp, phổi', NULL, NULL, '', 'kham_benh', 0, '2025-11-13 08:22:59'),
(20, 'Tiêu Hóa', 'Chuyên khoa tiêu hóa, dạ dày, ruột', NULL, NULL, '', 'kham_benh', 0, '2025-11-13 08:22:59'),
(21, 'Tai Mũi Họng', 'Chuyên khoa Tai Mũi Họng', NULL, NULL, '', 'kham_benh', 0, '2025-11-13 08:22:59'),
(22, 'Thận - Tiết Niệu', 'Chuyên khoa thận và tiết niệu', NULL, NULL, '', 'kham_benh', 0, '2025-11-13 08:22:59'),
(23, 'Xét Nghiệm', 'Xét nghiệm máu, nước tiểu, sinh hóa', NULL, NULL, '', 'kham_benh', 0, '2025-11-13 08:22:59'),
(24, 'Chẩn Đoán Hình Ảnh', 'X-Quang, CT, MRI, Siêu âm', NULL, NULL, '', 'kham_benh', 0, '2025-11-13 08:22:59');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `danhgia`
--

CREATE TABLE `danhgia` (
  `id` int(11) NOT NULL,
  `benh_nhan_id` int(11) NOT NULL,
  `bac_si_id` int(11) NOT NULL,
  `dat_lich_id` int(11) DEFAULT NULL,
  `diem_danh_gia` int(11) NOT NULL CHECK (`diem_danh_gia` between 1 and 5),
  `noi_dung` text DEFAULT NULL,
  `trang_thai` enum('Đang chờ duyệt','Đã duyệt','Bị từ chối') DEFAULT 'Đang chờ duyệt',
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `datlich`
--

CREATE TABLE `datlich` (
  `id` int(11) NOT NULL,
  `ma_dat_lich` varchar(20) DEFAULT NULL,
  `benh_nhan_id` int(11) NOT NULL,
  `bac_si_id` int(11) DEFAULT NULL,
  `chuyen_khoa_id` int(11) NOT NULL,
  `ngay_kham` date DEFAULT NULL,
  `gio_kham` time DEFAULT NULL,
  `phong_kham` varchar(50) DEFAULT NULL,
  `ly_do_kham` text DEFAULT NULL,
  `trieu_chung` text DEFAULT NULL,
  `trang_thai` enum('Chờ xác nhận','Đã xác nhận','Đang khám','Hoàn thành','Đã hủy','Không đến') DEFAULT 'Chờ xác nhận',
  `loai_lich_kham` enum('Khám thường','Khám định kỳ','Khám xin việc','Tái khám') DEFAULT 'Khám thường' COMMENT 'Loại lịch khám để phân biệt mục đích khám',
  `kham_dinh_ky_id` int(11) DEFAULT NULL COMMENT 'ID chương trình khám định kỳ (nếu là khám định kỳ)',
  `kham_xin_viec_id` int(11) DEFAULT NULL COMMENT 'ID hồ sơ khám xin việc (nếu là khám xin việc)',
  `ly_do_huy` text DEFAULT NULL,
  `ghi_chu` text DEFAULT NULL,
  `ngay_dat` timestamp NOT NULL DEFAULT current_timestamp(),
  `ngay_cap_nhat` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `la_tai_kham` tinyint(1) DEFAULT 0 COMMENT 'True nếu đây là lịch tái khám',
  `de_xuat_tai_kham_id` int(11) DEFAULT NULL COMMENT 'ID đề xuất tái khám (nếu là lịch tái khám)',
  `dat_lich_goc_id` int(11) DEFAULT NULL COMMENT 'ID lịch khám gốc (lần khám trước đó)',
  `benh_nhan_ho_ten` varchar(100) DEFAULT NULL COMMENT 'Họ tên người khám',
  `benh_nhan_ngay_sinh` date DEFAULT NULL COMMENT 'Ngày sinh người khám',
  `benh_nhan_gioi_tinh` varchar(10) DEFAULT NULL COMMENT 'Giới tính người khám',
  `benh_nhan_so_dien_thoai` varchar(15) DEFAULT NULL COMMENT 'SĐT người khám',
  `benh_nhan_dia_chi` text DEFAULT NULL COMMENT 'Địa chỉ người khám',
  `benh_nhan_cccd` varchar(12) DEFAULT NULL COMMENT 'CCCD người khám',
  `benh_nhan_bao_hiem` varchar(20) DEFAULT NULL COMMENT 'Số thẻ BHYT',
  `benh_nhan_nguoi_lien_he` varchar(100) DEFAULT NULL COMMENT 'Người liên hệ khẩn cấp',
  `benh_nhan_sdt_lien_he` varchar(15) DEFAULT NULL COMMENT 'SĐT liên hệ khẩn cấp',
  `benh_nhan_quan_he_lien_he` varchar(50) DEFAULT NULL COMMENT 'Quan hệ với người liên hệ',
  `nguoi_than_quan_he` varchar(50) DEFAULT NULL COMMENT 'Quan hệ với người đặt lịch (khi đặt cho người thân)',
  `nguoi_dat_lich_id` int(11) DEFAULT NULL COMMENT 'ID người dùng đăng ký lịch khám (có thể khác với bệnh nhân nếu đặt cho người thân)'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `datlich`
--

INSERT INTO `datlich` (`id`, `ma_dat_lich`, `benh_nhan_id`, `bac_si_id`, `chuyen_khoa_id`, `ngay_kham`, `gio_kham`, `phong_kham`, `ly_do_kham`, `trieu_chung`, `trang_thai`, `loai_lich_kham`, `kham_dinh_ky_id`, `kham_xin_viec_id`, `ly_do_huy`, `ghi_chu`, `ngay_dat`, `ngay_cap_nhat`, `la_tai_kham`, `de_xuat_tai_kham_id`, `dat_lich_goc_id`, `benh_nhan_ho_ten`, `benh_nhan_ngay_sinh`, `benh_nhan_gioi_tinh`, `benh_nhan_so_dien_thoai`, `benh_nhan_dia_chi`, `benh_nhan_cccd`, `benh_nhan_bao_hiem`, `benh_nhan_nguoi_lien_he`, `benh_nhan_sdt_lien_he`, `benh_nhan_quan_he_lien_he`, `nguoi_than_quan_he`, `nguoi_dat_lich_id`) VALUES
(1, 'DL-202510-000001', 6, 1, 1, '2025-10-14', '10:30:00', NULL, '', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-12 08:01:28', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 21),
(2, 'DL-202510-000002', 6, 4, 2, '2025-10-16', '08:30:00', NULL, 'coi tiktok quá 180p', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, 'bệnh nhân bận', NULL, '2025-10-12 08:08:25', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 21),
(3, 'DL-202510-000003', 6, 4, 2, '2025-10-19', '14:30:00', NULL, '', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-12 11:31:39', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 21),
(4, 'DL-202510-000004', 6, 4, 2, '2025-10-19', '10:00:00', NULL, '', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, 'hết bệnh rồi\n', NULL, '2025-10-12 12:05:16', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 21),
(5, 'DL-202510-000005', 1, 4, 2, '2025-10-19', '08:30:00', NULL, 'lướt tiktok quá\n', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-12 15:32:14', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 1),
(6, 'DL-202510-000006', 7, 4, 2, '2025-10-26', '10:30:00', NULL, '', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-17 11:00:32', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 25),
(7, 'DL-TEST-176069912862', 1, 1, 1, '2025-10-17', '08:30:00', NULL, 'Khám tổng quát - Test', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, 'bệnh nhân bận\n', NULL, '2025-10-17 11:05:28', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 1),
(9, 'DL-TEST-176069916255', 1, 1, 1, '2025-10-17', '08:30:00', NULL, 'Khám tổng quát - Test', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-17 11:06:02', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 1),
(11, 'DL-202510-000009', 7, 5, 1, '2025-10-18', '08:30:00', NULL, '', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-17 16:04:25', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 25),
(12, 'DL-202510-000010', 11, 5, 1, '2025-10-19', '08:30:00', NULL, '', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, 'Bệnh nhân hủy lịch', NULL, '2025-10-18 09:34:39', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 33),
(13, 'DL-202510-000011', 6, 5, 1, '2025-10-26', '10:00:00', NULL, '', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-24 11:33:00', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 21),
(14, 'DL-202510-000012', 73, 5, 1, '2025-10-25', '08:30:00', NULL, '', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-24 17:34:44', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(15, 'DL-202510-000013', 73, 5, 1, '2025-10-27', '15:00:00', NULL, '', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-26 12:09:51', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(17, '', 1, 1, 1, '2025-10-31', '08:00:00', NULL, 'Khám tổng quát', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-31 13:11:22', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 1),
(510, 'DL1761934533630806', 8, 3, 3, '2025-10-30', '13:00:00', NULL, 'Khám định kỳ', NULL, 'Hoàn thành', 'Khám định kỳ', NULL, NULL, NULL, NULL, '2025-10-29 18:15:33', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 26),
(511, 'DL1761934628169106', 48, 3, 3, '2025-10-29', '11:00:00', NULL, 'Khám định kỳ', NULL, 'Hoàn thành', 'Khám định kỳ', NULL, NULL, NULL, NULL, '2025-10-28 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 103),
(512, 'DL1761934628280718', 1, 7, 3, '2025-10-26', '13:00:00', NULL, 'Khám định kỳ', NULL, 'Hoàn thành', 'Khám định kỳ', NULL, NULL, NULL, NULL, '2025-10-25 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 1),
(513, 'DL1761934628301809', 9, 3, 3, '2025-10-30', '09:00:00', NULL, 'Khám định kỳ', NULL, 'Hoàn thành', 'Khám định kỳ', NULL, NULL, NULL, NULL, '2025-10-29 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 27),
(514, 'DL1761934628316944', 8, 7, 3, '2025-10-30', '11:00:00', NULL, 'Khám định kỳ', NULL, 'Hoàn thành', 'Khám định kỳ', NULL, NULL, NULL, NULL, '2025-10-29 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 26),
(515, 'DL1761934628331637', 53, 3, 3, '2025-10-31', '16:00:00', NULL, 'Khám định kỳ', NULL, 'Hoàn thành', 'Khám định kỳ', NULL, NULL, NULL, NULL, '2025-10-30 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 86),
(516, 'DL1761934628343247', 53, 7, 3, '2025-10-28', '09:00:00', NULL, 'Khám định kỳ', NULL, 'Hoàn thành', 'Khám định kỳ', NULL, NULL, NULL, NULL, '2025-10-27 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 86),
(517, 'DL1761934628354823', 8, 2, 4, '2025-10-26', '13:00:00', NULL, 'Khám chấn thương', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-25 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 26),
(518, 'DL1761934628365332', 46, 8, 4, '2025-10-28', '11:00:00', NULL, 'Khám chấn thương', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-27 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 90),
(519, 'DL1761934628376831', 52, 2, 4, '2025-10-28', '10:00:00', NULL, 'Khám chấn thương', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-27 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 89),
(520, 'DL1761934628387637', 2, 8, 4, '2025-10-31', '08:00:00', NULL, 'Khám chấn thương', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-30 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 2),
(521, 'DL1761934628397114', 6, 2, 4, '2025-10-29', '10:00:00', NULL, 'Khám chấn thương', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-28 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 21),
(522, 'DL1761934628407511', 46, 9, 17, '2025-10-29', '16:00:00', NULL, 'Tái khám', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-28 18:17:08', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 90),
(523, 'DL1761934628416721', 51, 17, 17, '2025-10-31', '16:00:00', NULL, 'Tái khám', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-30 18:17:08', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 96),
(524, 'DL1761934628429322', 50, 9, 17, '2025-10-30', '12:00:00', NULL, 'Tái khám', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-29 18:17:08', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 109),
(525, 'DL1761934628438146', 11, 17, 17, '2025-10-27', '09:00:00', NULL, 'Tái khám', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-26 18:17:08', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 33),
(526, 'DL1761934628448341', 48, 10, 6, '2025-10-26', '15:00:00', NULL, 'Khám tổng quát', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-25 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 103),
(527, 'DL1761934628461119', 49, 10, 6, '2025-10-28', '10:00:00', NULL, 'Khám tổng quát', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-27 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 113),
(528, 'DL1761934628471159', 48, 10, 6, '2025-10-27', '13:00:00', NULL, 'Khám tổng quát', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-26 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 103),
(529, 'DL1761934628483633', 50, 11, 7, '2025-10-26', '12:00:00', NULL, 'Khám da liễu', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-25 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 109),
(530, 'DL1761934628493408', 53, 11, 7, '2025-10-26', '16:00:00', NULL, 'Khám da liễu', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-10-25 18:17:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 86),
(531, 'DL-202511-000036', 73, 5, 1, '2025-11-01', '08:00:00', NULL, '', NULL, 'Đã hủy', 'Khám thường', NULL, NULL, 'bận', NULL, '2025-10-31 18:40:51', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(532, 'DL-202511-000037', 73, 1, 1, '2025-11-01', '14:00:00', NULL, '', NULL, 'Đã hủy', 'Khám thường', NULL, NULL, 'Bác sĩ bận', NULL, '2025-11-01 06:05:54', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(533, 'DL-202511-000038', 73, 5, 1, '2025-11-02', '09:00:00', NULL, '', NULL, 'Đã xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-01 07:37:35', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(534, 'DL-202511-000039', 73, 5, 1, '2025-11-02', '08:30:00', NULL, '', NULL, '', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-01 17:26:38', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(535, 'DL-202511-000040', 73, 5, 1, '2025-11-02', '08:00:00', NULL, '', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-01 17:52:37', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(536, 'DL-202511-000041', 73, 5, 1, '2025-11-02', '09:30:00', NULL, '', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-02 01:55:21', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(537, 'TK1762059687858', 73, 5, 1, '2025-11-09', '10:30:00', NULL, 'Tái khám theo đề xuất: sdfdsádas', 'sf', 'Đã hủy', 'Tái khám', NULL, NULL, 'Bệnh nhân hủy lịch', 'ádsđá', '2025-11-02 05:01:27', '2025-11-11 18:13:30', 1, 1, 535, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(538, 'TK1762059967531', 73, 5, 1, '2025-11-21', '15:00:00', NULL, 'Tái khám theo đề xuất: ádfdfasdf', '', 'Đã hủy', 'Tái khám', NULL, NULL, 'bận', '', '2025-11-02 05:06:07', '2025-11-11 18:13:30', 1, 2, 535, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(539, 'DL-202511-000044', 73, 5, 1, '2025-11-02', '16:30:00', NULL, '', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-02 06:27:54', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(540, 'TK1762065179645', 73, 5, 1, '2025-11-09', '16:30:00', NULL, 'Tái khám theo đề xuất: cần điều trị thêm', '', 'Đang khám', 'Tái khám', NULL, NULL, 'ss', '', '2025-11-02 06:32:59', '2025-11-11 18:13:30', 1, 6, 539, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(541, 'DL-202511-000046', 73, 5, 1, '2025-11-08', '08:30:00', NULL, '', NULL, 'Đã hủy', 'Khám thường', NULL, NULL, 'a`', NULL, '2025-11-02 17:23:29', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(542, 'DL-202511-000047', 73, 5, 1, '2025-11-04', '08:30:00', NULL, '', NULL, 'Đã hủy', 'Khám thường', NULL, NULL, 'a', NULL, '2025-11-02 17:26:35', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(543, 'DL-202511-000048', 73, 5, 1, '2025-11-04', '08:00:00', NULL, '', NULL, 'Đã hủy', 'Khám thường', NULL, NULL, 's', NULL, '2025-11-02 18:16:10', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(544, 'DL-202511-000049', 73, 4, 2, '2025-11-04', '08:00:00', NULL, '', NULL, 'Đã hủy', 'Khám thường', NULL, NULL, 's', NULL, '2025-11-02 18:19:58', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(545, 'DL-202511-000050', 73, 5, 1, '2025-11-04', '16:30:00', NULL, '', NULL, 'Đã hủy', 'Khám thường', NULL, NULL, 'a', NULL, '2025-11-02 18:25:07', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(546, 'DL-202511-000051', 73, 5, 1, '2025-11-04', '14:00:00', NULL, '', NULL, 'Đã hủy', 'Khám thường', NULL, NULL, 'a', NULL, '2025-11-02 18:37:25', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(547, 'DL-202511-000052', 73, 20, 8, '2025-11-07', '08:00:00', NULL, '', NULL, 'Đã hủy', 'Khám thường', NULL, NULL, 'a', NULL, '2025-11-02 18:40:41', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(548, 'DL-202511-000053', 73, 1, 1, '2025-11-07', '08:30:00', NULL, '', NULL, 'Đã hủy', 'Khám thường', NULL, NULL, 'Bệnh nhân hủy lịch', NULL, '2025-11-02 20:54:23', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(549, 'DL-202511-000054', 73, 4, 2, '2025-11-04', '08:30:00', NULL, '', NULL, 'Đã hủy', 'Khám thường', NULL, NULL, 'Bệnh nhân hủy lịch', NULL, '2025-11-02 20:59:44', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, '1898-01-01', 'Nam', '0987654321', 'ninh hải', '098637281625', NULL, NULL, NULL, NULL, 'Anh/Chị', 134),
(550, 'DL-202511-000055', 73, 18, 6, '2025-11-06', '08:30:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-02 21:03:52', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, '2002-01-01', 'Nữ', '768835624', 'binhduong', '098372842374', NULL, NULL, NULL, NULL, 'Em', 134),
(551, 'DL-202511-000056', 73, 4, 2, '2025-11-08', '09:00:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-03 07:39:08', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, '2001-02-01', 'Nam', '0928216511', 'TDM', '093843903943', NULL, NULL, NULL, NULL, 'Anh/Chị', 134),
(552, 'DL-202511-000057', 73, 3, 3, '2025-11-05', '14:30:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-03 07:43:14', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, '2000-09-01', 'Nữ', '0982615271', 'TDM BD', '098267182983', NULL, NULL, NULL, NULL, 'Em', 134),
(553, 'DL-202511-000058', 73, 2, 4, '2025-11-06', '09:00:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-03 07:54:43', '2025-11-11 18:13:30', 0, NULL, NULL, 'ÂBDC', '2000-02-01', 'Nữ', '0982762718', 'TDM', '091827182928', NULL, NULL, NULL, NULL, 'Em', 134),
(554, 'DL-202511-000059', 73, 10, 6, '2025-11-06', '08:30:00', NULL, '', NULL, 'Đã xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-03 08:59:24', '2025-11-11 18:13:30', 0, NULL, NULL, 'ASDFGZ', '1992-12-12', 'Nữ', '0932718276', 'TDM', '098217283647', NULL, NULL, NULL, NULL, 'Ông', 134),
(555, 'DL-202511-000060', 74, 7, 3, '2025-11-07', '09:00:00', NULL, '', NULL, 'Đã xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-03 14:20:55', '2025-11-11 18:13:30', 0, NULL, NULL, 'Nguyễn Bé Nụ', '2015-02-01', 'Nữ', '0956734523', 'khanh hoa', '095678345234', NULL, NULL, NULL, NULL, 'Con', 141),
(556, 'DL-202511-000061', 74, 1, 1, '2025-11-08', '14:30:00', NULL, 'Khám sức khỏe xin việc tổng quát - gsdf - sdfg', 'Loại khám: Khám sức khỏe xin việc tổng quát\nCông ty: gsdf\nVị trí: sdfg\nĐịa chỉ: sdfg\nEmail HR: gsdf\nSĐT liên hệ: sdgf\nYêu cầu đặc biệt: sdfgsdfg', 'Đã hủy', 'Khám xin việc', NULL, NULL, 'Bệnh nhân hủy lịch', NULL, '2025-11-03 15:18:12', '2025-11-11 18:13:30', 0, NULL, NULL, 'Huỳnh Hữu Hoanhh', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 141),
(557, 'DL-202511-000062', 74, 5, 1, '2025-11-06', '08:30:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-05 11:05:15', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hoanhh', '2003-09-21', 'Nam', '0373502953', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '058203001066', NULL, NULL, NULL, NULL, 'Vợ', 141),
(558, 'DL-202511-000063', 74, 5, 1, '2025-11-07', '09:30:00', NULL, '', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-05 11:11:10', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hoanhh', '2003-09-21', 'Nam', '0373502953', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '058203001066', NULL, NULL, NULL, NULL, NULL, 141),
(559, 'DL-202511-000064', 74, 5, 1, '2025-11-08', '15:00:00', NULL, '', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-05 11:25:27', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hoanhh', '2003-09-21', 'Nam', '0373502953', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '058203001066', NULL, NULL, NULL, NULL, NULL, 141),
(560, 'TK1762357494409', 74, 5, 1, '2025-11-12', '07:00:00', NULL, 'Tái khám theo đề xuất:  cần xem xét thêm ', 'đến buổi sáng đừng ăn gì để xét nghiệm máu', 'Hoàn thành', 'Tái khám', NULL, NULL, NULL, '', '2025-11-05 15:44:54', '2025-11-11 18:13:30', 1, 7, 558, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 141),
(561, 'DL-202511-000066', 74, 5, 1, '2025-11-07', '08:00:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-05 17:51:45', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hoanhh', '2003-09-21', 'Nam', '0373502953', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '058203001066', NULL, NULL, NULL, NULL, NULL, 141),
(562, 'DL-202511-000067', 74, 5, 1, '2025-11-07', '08:00:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-05 17:52:56', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hoanhh', '2003-09-21', 'Nam', '0373502953', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '058203001066', NULL, NULL, NULL, NULL, NULL, 141),
(563, 'DL-202511-000068', 74, 5, 1, '2025-11-07', '08:00:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-05 17:53:34', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hoanhh', '2003-09-21', 'Nam', '0373502953', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '058203001066', NULL, NULL, NULL, NULL, NULL, 141),
(564, 'DL-202511-000069', 74, 5, 1, '2025-11-07', '08:30:00', NULL, '', NULL, 'Đã xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-05 18:21:02', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hoanhh', '2003-09-21', 'Nam', '0373502953', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '058203001066', NULL, NULL, NULL, NULL, NULL, 141),
(565, 'DL-202511-000070', 74, 5, 1, '2025-11-07', '08:30:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-05 18:22:12', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hoanhh', '2003-09-21', 'Nam', '0373502953', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '058203001066', NULL, NULL, NULL, NULL, NULL, 141),
(566, 'DL-202511-000071', 74, 5, 1, '2025-11-07', '08:30:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-05 18:22:29', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hoanhh', '2003-09-21', 'Nam', '0373502953', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '058203001066', NULL, NULL, NULL, NULL, NULL, 141),
(567, 'DL-202511-000072', 73, 5, 1, '2025-11-07', '15:30:00', NULL, '', NULL, 'Hoàn thành', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-07 07:35:58', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hữu Hoanh', '2002-01-01', 'Nữ', '0928273732', 'binhduong', '098372842374', NULL, NULL, NULL, NULL, NULL, 134),
(568, 'TK1762503355005', 73, 5, 1, '2025-11-14', '08:30:00', NULL, 'Tái khám theo đề xuất: cần xem xét để biết thêm ', '', 'Đã xác nhận', 'Tái khám', NULL, NULL, NULL, '', '2025-11-07 08:15:55', '2025-11-11 18:13:30', 1, 8, 567, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 134),
(569, 'KDK1762519850374', 74, 5, 1, '2025-11-08', '08:00:00', NULL, 'Khám định kỳ: Khám tim mạch định kỳ', NULL, 'Chờ xác nhận', 'Khám định kỳ', 8, NULL, NULL, '', '2025-11-07 12:50:50', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 141),
(570, 'DL-202511-000075', 74, 1, 1, '2025-11-08', '09:30:00', NULL, 'Khám sức khỏe lái xe - ABC - TÀI XẾ', 'Loại khám: Khám sức khỏe lái xe\nCông ty: ABC\nVị trí: TÀI XẾ\nĐịa chỉ: ABCD\nEmail HR: AB@gmail.com\nSĐT liên hệ: 0198273821\nYêu cầu đặc biệt:', 'Đã xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-07 16:07:32', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hoanh Huỳnh', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 141),
(571, 'DL-202511-000076', 74, 1, 1, '2025-11-08', '13:30:00', NULL, 'Khám sức khỏe xin việc tổng quát - acd - ádc', 'Loại khám: Khám sức khỏe xin việc tổng quát\nCông ty: acd\nVị trí: ádc\nĐịa chỉ: ddđ\nEmail HR: dddd\nSĐT liên hệ: 029379822\nYêu cầu đặc biệt:', 'Đã hủy', 'Khám xin việc', NULL, NULL, 'cdvzbsdbvzc', NULL, '2025-11-07 16:28:35', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hoanh Huỳnh', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 141),
(572, 'KXV572361', 74, 36, 14, '2025-11-15', '14:30:00', NULL, 'Khám sức khỏe xin việc tổng quát - ássa - âssw', '', 'Chờ xác nhận', 'Khám xin việc', NULL, NULL, NULL, NULL, '2025-11-08 10:42:52', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 141),
(573, 'DL-E856A6CA', 74, 5, 1, '2025-11-10', '08:00:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-09 07:23:12', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hoanh Huỳnh', '2003-09-21', 'Nam', '0373502953', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '039827382938', NULL, NULL, NULL, NULL, NULL, 141),
(574, 'DL-BC68B7F5', 74, 5, 1, '2025-11-10', '08:30:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-09 07:24:53', '2025-11-11 18:13:30', 0, NULL, NULL, 'Huỳnh Thị Bé Nụ', '2014-02-09', 'Nữ', '0928372812', 'Bình Dương', '029384829283', NULL, NULL, NULL, NULL, 'Mẹ', 141),
(575, 'DL-8F62D4A2', 74, 36, 14, '2025-11-10', '08:30:00', NULL, 'Khám sức khỏe giáo viên - Trường Tiểu Học Phú Thọ - Giáo viên', '', 'Chờ xác nhận', 'Khám xin việc', NULL, NULL, NULL, NULL, '2025-11-09 07:27:41', '2025-11-11 18:13:30', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 141),
(576, 'DL-8C5C86AF', 74, 5, 1, '2025-11-12', '08:00:00', NULL, '', NULL, 'Đã hủy', 'Khám thường', NULL, NULL, 'ádf', NULL, '2025-11-09 07:50:39', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hoanh Huỳnh', '2003-09-21', 'Nam', '0373502953', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '039827382938', NULL, NULL, NULL, NULL, NULL, 141),
(577, 'DL-A7384525', 74, 5, 1, '2025-11-12', '08:00:00', NULL, '', NULL, 'Đã xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-09 07:52:21', '2025-11-11 18:29:45', 0, NULL, NULL, 'Hoanh Huỳnh', '2003-09-21', 'Nam', '0373502953', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '039827382938', NULL, NULL, NULL, NULL, NULL, 141),
(578, 'DL-6275ECF6', 74, 5, 1, '2025-11-13', '08:30:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-09 07:59:08', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hoanh Huỳnh', '2003-09-21', 'Nam', '0373502953', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '039827382938', NULL, 'Thảo ', '0924872893', 'Vợ', NULL, 141),
(579, 'DL-063919EF', 74, 5, 1, '2025-11-12', '08:30:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-10 16:56:51', '2025-11-11 18:13:30', 0, NULL, NULL, 'Huỳnh Hạnh', '2001-01-01', 'Nam', '0281632712', 'BINH DƯƠNG', '029387273829', NULL, 'Hoanh Huỳnh', '0373502953', 'Chính chủ', 'Mẹ', 141),
(580, 'DL-3A7C0DBE', 74, 5, 1, '2025-11-12', '16:30:00', NULL, 'Nhói ngực trái thường nhói mạnh ', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-11 16:28:23', '2025-11-11 18:13:30', 0, NULL, NULL, 'Đỗ Thị Tấm', '2001-02-10', 'Nữ', '0928176271', 'SÀI GÒN', '039283728821', NULL, 'Hoanh Huỳnh', '0373502953', 'Chính chủ', 'Bà', 141),
(581, 'DL-5A52B59E', 74, 5, 1, '2025-11-27', '16:30:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-11 16:43:35', '2025-11-11 18:13:30', 0, NULL, NULL, 'Trần Thị Cám', '2011-11-11', 'Nữ', '0967355673', 'THỦ DẦU MỘT', NULL, NULL, 'Trần Nở', '02381928192', 'Mẹ', 'Khác', 141),
(582, 'DL-E9612AA8', 74, 5, 1, '2025-11-20', '16:30:00', NULL, '', NULL, 'Đã xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-11 17:10:13', '2025-11-11 18:29:13', 0, NULL, NULL, 'Trần Thị Cám', '2001-02-01', 'Nữ', '0291872821', 'Bình Tân', '098345634652', NULL, 'Trần Cha', '0945673545', 'Bố', 'Khác', 141),
(583, 'DL-51C1ED28', 175, 5, 1, '2025-11-19', '09:00:00', NULL, '', NULL, 'Đã xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-11 17:30:13', '2025-11-11 18:06:34', 0, NULL, NULL, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, NULL, NULL, NULL, NULL, 'Khác', NULL),
(584, 'DL-EB5B58A5', 176, 5, 1, '2025-11-19', '09:00:00', NULL, '', NULL, 'Đã xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-11 17:30:15', '2025-11-11 18:18:59', 0, NULL, NULL, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, NULL, NULL, NULL, NULL, 'Khác', NULL),
(585, 'DL-6237E80A', 177, 5, 1, '2025-11-19', '09:00:00', NULL, '', NULL, 'Đã xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-11 17:30:16', '2025-11-11 18:25:05', 0, NULL, NULL, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, NULL, NULL, NULL, NULL, 'Khác', NULL),
(586, 'DL-42346848', 179, 5, 1, '2025-11-19', '08:30:00', NULL, '', NULL, 'Đã xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-11 17:30:29', '2025-11-11 18:08:02', 0, NULL, NULL, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, NULL, NULL, NULL, NULL, 'Khác', NULL),
(587, 'DL-705CA753', 180, 5, 1, '2025-11-19', '08:30:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-11 17:30:31', '2025-11-11 17:30:31', 0, NULL, NULL, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, NULL, NULL, NULL, NULL, 'Khác', NULL),
(588, 'DL-4C9D8201', 181, 5, 1, '2025-11-19', '08:30:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-11 17:30:31', '2025-11-11 17:30:31', 0, NULL, NULL, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, NULL, NULL, NULL, NULL, 'Khác', NULL),
(589, 'DL-4F0CE7BC', 183, 5, 1, '2025-11-24', '08:00:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-11 17:31:40', '2025-11-11 17:31:40', 0, NULL, NULL, 'Huỳnh Nhân', '2001-10-10', 'Nam', '0298718271', 'Tân Uyên', NULL, NULL, NULL, NULL, NULL, 'Khác', NULL),
(590, 'DL-F0E709BD', 184, 5, 1, '2025-11-24', '08:00:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-11 17:33:16', '2025-11-11 17:33:16', 0, NULL, NULL, 'Huỳnh Nhân', '2001-10-10', 'Nam', '0298718271', 'Tân Uyên', NULL, NULL, NULL, NULL, NULL, 'Khác', NULL),
(591, 'DL-F2778439', 74, 5, 1, '2025-11-17', '08:00:00', NULL, '', NULL, 'Đã xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-11 17:58:55', '2025-11-11 18:13:30', 0, NULL, NULL, 'Hoanh Huỳnh', '2003-09-21', 'Nam', '0373502953', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '039827382938', NULL, NULL, NULL, NULL, NULL, 141),
(592, 'DL-7B8F6C57', 185, 5, 1, '2025-11-19', '10:30:00', NULL, '', NULL, 'Đã xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-11 18:28:25', '2025-11-11 18:28:41', 0, NULL, NULL, 'QWERT', '2000-11-22', 'Nam', '0918726181', 'DĨ AN', NULL, NULL, NULL, NULL, NULL, 'Khác', 141),
(593, 'DL-B98224AC', 74, 120, 8, '2025-11-15', '08:00:00', NULL, 'Khám định kỳ: Khám mắt định kỳ', NULL, 'Đã xác nhận', 'Khám định kỳ', 14, NULL, NULL, '', '2025-11-12 02:18:02', '2025-11-12 02:18:46', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(594, 'DL-B73F88F7', 74, 39, 15, '2025-11-21', '14:00:00', NULL, 'Khám sức khỏe lái xe - ABCD - ABCDSSD', '', 'Đã xác nhận', 'Khám xin việc', NULL, NULL, NULL, NULL, '2025-11-12 02:39:47', '2025-11-12 02:40:13', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(595, 'DL-15E31403', 74, 36, 14, '2025-11-14', '14:30:00', NULL, 'Khám sức khỏe xin việc tổng quát - AAA - AAA', '', 'Chờ xác nhận', 'Khám xin việc', NULL, NULL, NULL, NULL, '2025-11-12 04:23:29', '2025-11-12 04:23:29', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 141),
(596, 'DL2511120065', 141, NULL, 17, NULL, NULL, NULL, NULL, NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-55284D21', '2025-11-12 12:11:10', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(597, 'DL2511132419', 141, NULL, 17, NULL, NULL, NULL, NULL, NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-2A41B9DE', '2025-11-13 01:28:01', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(598, 'DL2511134742', 141, NULL, 17, NULL, NULL, NULL, NULL, NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-ADAFB0EE', '2025-11-13 02:04:37', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(599, 'DL2511139055', 74, NULL, 17, NULL, NULL, NULL, NULL, NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-94E67F0A', '2025-11-13 02:16:20', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(600, 'DL2511134625', 74, NULL, 17, '2025-11-23', '14:30:00', NULL, NULL, NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-77C323B7', '2025-11-13 05:25:38', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(601, 'DL2511131012', 74, NULL, 17, NULL, NULL, NULL, NULL, NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-A4446507', '2025-11-13 06:55:01', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(602, 'DL2511133390', 74, NULL, 17, NULL, NULL, NULL, NULL, NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-EB71654D', '2025-11-13 06:55:52', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(603, 'DL2511139475', 74, NULL, 17, NULL, NULL, NULL, NULL, NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-95D68A5E', '2025-11-13 07:04:59', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(604, 'DL2511139264', 74, NULL, 17, NULL, NULL, NULL, NULL, NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-4EF2C11F', '2025-11-13 07:07:58', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(605, 'DL2511134450', 74, NULL, 17, '2025-11-30', '16:00:00', NULL, NULL, NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-E1DB0C80', '2025-11-13 08:17:43', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(606, 'DL2511134907', 74, NULL, 17, '2025-11-30', '15:30:00', NULL, NULL, NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-B2BC6A1F', '2025-11-13 08:19:49', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(607, 'DL2511134260', 74, NULL, 17, '2025-11-29', '16:00:00', NULL, NULL, NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-CBF278EF', '2025-11-13 08:23:54', '2025-11-13 08:26:37', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(608, 'DL2511130793', 74, NULL, 5, '2025-11-15', '16:00:00', NULL, NULL, NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-85D2B552', '2025-11-13 08:27:28', '2025-11-13 08:27:28', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(609, 'DL2511138031', 74, NULL, 5, '2025-11-16', '15:30:00', NULL, NULL, NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-1BF7F24E', '2025-11-13 08:30:04', '2025-11-13 08:30:04', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(610, 'DL2511135977', 74, NULL, 17, '2025-12-07', '15:00:00', NULL, NULL, NULL, 'Đã xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-AD92F0C5', '2025-11-13 08:32:29', '2025-11-13 09:38:45', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(611, 'DL2511134189', 74, NULL, 17, '2025-11-29', '15:30:00', NULL, NULL, NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, 'Thanh toán online - Mã: TT-FD7DC707', '2025-11-13 09:00:26', '2025-11-13 09:00:26', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(612, 'DL-FC7C17B3', 74, 122, 11, '2025-11-28', '08:00:00', NULL, 'Khám định kỳ: Khám tiểu đường định kỳ', NULL, 'Chờ xác nhận', 'Khám định kỳ', 15, NULL, NULL, '', '2025-11-13 09:42:53', '2025-11-13 09:42:53', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(613, 'DL-A33DCEAB', 74, 5, 1, '2025-11-19', '08:00:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-13 10:11:42', '2025-11-13 10:11:42', 0, NULL, NULL, 'Hoanh Huỳnh', '2003-09-21', 'Nam', '0373502953', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '039827382938', NULL, NULL, NULL, NULL, NULL, 141),
(615, 'DL-43B44FF6', 187, 5, 1, '2025-11-19', '10:30:00', NULL, '', NULL, 'Chờ xác nhận', 'Khám thường', NULL, NULL, NULL, NULL, '2025-11-15 17:49:47', '2025-11-15 17:49:47', 0, NULL, NULL, 'Đỗ Thị Lan', '2012-01-01', 'Nữ', '0392836452', 'TDM', NULL, NULL, NULL, NULL, NULL, 'Khác', 359),
(636, 'DL-1DB1AFB5', 186, 5, 1, '2025-11-23', '08:00:00', NULL, 'Khám định kỳ: Khám tim mạch định kỳ', NULL, 'Chờ xác nhận', 'Khám định kỳ', 36, NULL, NULL, '', '2025-11-16 05:56:43', '2025-11-16 05:56:43', 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 359);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `dexuattaikham`
--

CREATE TABLE `dexuattaikham` (
  `id` int(11) NOT NULL,
  `ho_so_benh_an_id` int(11) NOT NULL,
  `dat_lich_goc_id` int(11) NOT NULL,
  `benh_nhan_id` int(11) NOT NULL,
  `bac_si_id` int(11) NOT NULL,
  `chuyen_khoa_id` int(11) NOT NULL,
  `ngay_de_xuat` date NOT NULL COMMENT 'Ngày đề xuất tái khám (recommended date)',
  `khoang_thoi_gian` varchar(50) DEFAULT NULL COMMENT 'VD: "7 ngày", "2 tuần", "1 tháng"',
  `ly_do_tai_kham` text NOT NULL COMMENT 'Lý do bác sĩ đề xuất tái khám',
  `chan_doan_lien_quan` text DEFAULT NULL COMMENT 'Chẩn đoán liên quan từ lần khám trước',
  `luu_y` text DEFAULT NULL COMMENT 'Lưu ý của bác sĩ cho lần tái khám',
  `muc_do_khan` enum('Thấp','Trung bình','Cao','Khẩn cấp') DEFAULT 'Trung bình' COMMENT 'Mức độ khẩn cấp',
  `trang_thai` enum('Đang chờ','Đã đặt lịch','Đã hoàn thành','Đã hủy') DEFAULT 'Đang chờ',
  `dat_lich_tai_kham_id` int(11) DEFAULT NULL COMMENT 'ID của lịch tái khám (khi bệnh nhân đã đặt)',
  `ngay_tao` datetime DEFAULT current_timestamp(),
  `ngay_cap_nhat` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `ghi_chu` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Bảng đề xuất tái khám từ bác sĩ';

--
-- Đang đổ dữ liệu cho bảng `dexuattaikham`
--

INSERT INTO `dexuattaikham` (`id`, `ho_so_benh_an_id`, `dat_lich_goc_id`, `benh_nhan_id`, `bac_si_id`, `chuyen_khoa_id`, `ngay_de_xuat`, `khoang_thoi_gian`, `ly_do_tai_kham`, `chan_doan_lien_quan`, `luu_y`, `muc_do_khan`, `trang_thai`, `dat_lich_tai_kham_id`, `ngay_tao`, `ngay_cap_nhat`, `ghi_chu`) VALUES
(1, 6, 535, 73, 5, 1, '2025-11-02', '', 'sdfds', 'kjhjhkjhk', 'sf', 'Trung bình', 'Đã đặt lịch', 537, '2025-11-02 11:14:36', '2025-11-02 12:01:27', NULL),
(2, 6, 535, 73, 5, 1, '2025-11-02', '', 'ádf', 'kjhjhkjhk', '', 'Trung bình', 'Đã đặt lịch', 538, '2025-11-02 11:15:07', '2025-11-02 12:06:07', NULL),
(3, 6, 535, 73, 5, 1, '2025-11-02', '', 'zdas', 'kjhjhkjhk', '', 'Trung bình', 'Đang chờ', NULL, '2025-11-02 11:15:18', '2025-11-02 11:15:18', NULL),
(4, 6, 535, 73, 5, 1, '2025-11-02', '1 tuần', 'ades', 'kjhjhkjhk', '', 'Trung bình', 'Đang chờ', NULL, '2025-11-02 11:20:16', '2025-11-02 11:20:16', NULL),
(5, 6, 535, 73, 5, 1, '2025-11-02', '1 tuần', 'ấd', 'kjhjhkjhk', '', 'Trung bình', 'Đang chờ', NULL, '2025-11-02 11:26:28', '2025-11-02 11:26:28', NULL),
(6, 7, 539, 73, 5, 1, '2025-11-02', '1 tuần', 'cần điều trị thêm', 'sốt xuất huyêt', '', 'Thấp', 'Đã đặt lịch', 540, '2025-11-02 13:32:14', '2025-11-02 13:32:59', NULL),
(7, 8, 558, 74, 5, 1, '2025-11-05', '1 tuần', ' cần xem xét thêm ', 'tim đập nhanh', 'đến buổi sáng đừng ăn gì để xét nghiệm máu', 'Trung bình', 'Đã đặt lịch', 560, '2025-11-05 18:15:13', '2025-11-05 22:44:54', NULL),
(8, 9, 567, 73, 5, 1, '2025-11-07', '1 tuần', 'cần xem xét để biết thêm ', 'ABCC', '', 'Cao', 'Đã đặt lịch', 568, '2025-11-07 15:09:16', '2025-11-07 15:15:55', NULL),
(9, 11, 560, 74, 5, 1, '2025-11-09', '2 tuần', 'ABCDSZCB', 'ABCD', '', 'Cao', 'Đang chờ', NULL, '2025-11-09 15:42:31', '2025-11-09 15:42:31', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `dichvu`
--

CREATE TABLE `dichvu` (
  `id` int(11) NOT NULL,
  `ten_dich_vu` varchar(200) NOT NULL,
  `chuyen_khoa_id` int(11) DEFAULT NULL,
  `mo_ta` text DEFAULT NULL,
  `gia_dich_vu` decimal(10,2) NOT NULL DEFAULT 0.00,
  `thoi_gian_thuc_hien` int(11) DEFAULT NULL COMMENT 'Thời gian thực hiện (phút)',
  `trang_thai` enum('Hoạt động','Tạm ngưng') DEFAULT 'Hoạt động',
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp(),
  `ngay_cap_nhat` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `dichvu`
--

INSERT INTO `dichvu` (`id`, `ten_dich_vu`, `chuyen_khoa_id`, `mo_ta`, `gia_dich_vu`, `thoi_gian_thuc_hien`, `trang_thai`, `ngay_tao`, `ngay_cap_nhat`) VALUES
(1, 'Khám tổng quát', NULL, NULL, 200000.00, 30, 'Hoạt động', '2025-10-04 16:45:37', '2025-10-04 16:45:37'),
(2, 'Điện tim', 1, NULL, 150000.00, 20, 'Hoạt động', '2025-10-04 16:45:37', '2025-10-04 16:45:37'),
(3, 'Siêu âm tim', 1, NULL, 500000.00, 40, 'Hoạt động', '2025-10-04 16:45:37', '2025-10-04 16:45:37'),
(4, 'X-quang xương khớp', 4, NULL, 200000.00, 30, 'Hoạt động', '2025-10-04 16:45:37', '2025-10-04 16:45:37'),
(5, 'Xét nghiệm máu tổng quát', NULL, NULL, 150000.00, 15, 'Hoạt động', '2025-10-04 16:45:37', '2025-10-04 16:45:37');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `dich_vu_goi_kham`
--

CREATE TABLE `dich_vu_goi_kham` (
  `id` int(11) NOT NULL,
  `goi_kham_id` int(11) NOT NULL,
  `dich_vu_id` int(11) NOT NULL,
  `thu_tu` int(11) DEFAULT 0 COMMENT 'Thứ tự hiển thị',
  `bat_buoc` tinyint(1) DEFAULT 1 COMMENT 'Dịch vụ bắt buộc hay tùy chọn',
  `ghi_chu` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Chi tiết dịch vụ trong từng gói khám định kỳ';

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `donthuoc`
--

CREATE TABLE `donthuoc` (
  `id` int(11) NOT NULL,
  `ho_so_benh_an_id` int(11) NOT NULL,
  `benh_nhan_id` int(11) NOT NULL,
  `bac_si_id` int(11) NOT NULL,
  `ngay_ke_don` datetime NOT NULL,
  `chan_doan` text DEFAULT NULL,
  `loi_dan` text DEFAULT NULL,
  `tong_tien` decimal(10,2) DEFAULT 0.00,
  `trang_thai` enum('Chưa mua','Đã mua','Đã hủy') DEFAULT 'Chưa mua',
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `donthuoc`
--

INSERT INTO `donthuoc` (`id`, `ho_so_benh_an_id`, `benh_nhan_id`, `bac_si_id`, `ngay_ke_don`, `chan_doan`, `loi_dan`, `tong_tien`, `trang_thai`, `ngay_tao`) VALUES
(1, 1, 1, 1, '2025-09-15 09:30:00', 'Cảm cúm', 'Uống thuốc khi sốt. Nghỉ ngơi nhiều.', 30000.00, 'Đã mua', '2025-10-12 13:01:13'),
(2, 2, 1, 1, '2025-10-01 14:30:00', 'Viêm dạ dày', 'Uống thuốc trước bữa ăn 30 phút.', 120000.00, 'Đã mua', '2025-10-12 13:01:13'),
(3, 3, 1, 2, '2025-10-08 09:00:00', 'Khám định kỳ', 'Uống đều đặn mỗi ngày.', 50000.00, 'Chưa mua', '2025-10-12 13:01:13'),
(4, 4, 2, 3, '2025-10-05 10:30:00', 'Viêm họng', 'Cho trẻ uống đúng liều.', 40000.00, 'Đã mua', '2025-10-12 13:01:13'),
(5, 5, 3, 2, '2025-10-10 16:00:00', 'Đau lưng', 'Uống sau ăn.', 80000.00, 'Chưa mua', '2025-10-12 13:01:13');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `donthuocitem`
--

CREATE TABLE `donthuocitem` (
  `id` int(11) NOT NULL,
  `don_thuoc_id` int(11) NOT NULL,
  `thuoc_id` int(11) NOT NULL,
  `so_luong` int(11) NOT NULL,
  `lieu_luong` varchar(100) NOT NULL COMMENT 'VD: 1 viên/lần, 2 lần/ngày',
  `cach_dung` text DEFAULT NULL,
  `thoi_gian_dung` varchar(100) DEFAULT NULL COMMENT 'VD: Sau ăn, trước khi ngủ',
  `ghi_chu` text DEFAULT NULL,
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `donthuocitem`
--

INSERT INTO `donthuocitem` (`id`, `don_thuoc_id`, `thuoc_id`, `so_luong`, `lieu_luong`, `cach_dung`, `thoi_gian_dung`, `ghi_chu`, `ngay_tao`) VALUES
(1, 1, 1, 20, '1-2 viên/lần', 'Uống khi sốt >38.5°C', 'Bất kỳ', 'Cách nhau ít nhất 4-6 giờ. Tối đa 8 viên/ngày', '2025-10-12 13:01:13'),
(2, 2, 4, 28, '1 viên x 2 lần/ngày', 'Uống với nước', 'Trước ăn 30 phút', 'Sáng - tối', '2025-10-12 13:01:13'),
(3, 2, 2, 56, '2 viên x 2 lần/ngày', 'Uống với nước', 'Sau ăn', 'Điều trị diệt HP, sáng - tối', '2025-10-12 13:01:13'),
(4, 3, 3, 30, '1 viên/ngày', 'Uống với nước', 'Sau bữa ăn sáng', 'Bổ sung vitamin', '2025-10-12 13:01:13'),
(5, 4, 1, 10, '1 viên/lần khi sốt', 'Uống với nước ấm', 'Khi sốt >38°C', 'Cho trẻ, tối đa 4 viên/ngày', '2025-10-12 13:01:13'),
(6, 5, 1, 30, '1-2 viên x 3 lần/ngày', 'Uống với nước', 'Sau các bữa ăn', 'Giảm đau, chống viêm', '2025-10-12 13:01:13');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `goi_kham_chuyen_khoa`
--

CREATE TABLE `goi_kham_chuyen_khoa` (
  `id` int(11) NOT NULL,
  `goi_kham_id` int(11) NOT NULL,
  `chuyen_khoa_id` int(11) NOT NULL,
  `thu_tu` int(11) DEFAULT 1,
  `bat_buoc` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `goi_kham_chuyen_khoa`
--

INSERT INTO `goi_kham_chuyen_khoa` (`id`, `goi_kham_id`, `chuyen_khoa_id`, `thu_tu`, `bat_buoc`, `created_at`, `updated_at`) VALUES
(30, 1, 17, 1, 1, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(31, 1, 1, 2, 1, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(32, 1, 20, 3, 0, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(33, 1, 19, 4, 0, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(34, 1, 22, 5, 0, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(35, 2, 8, 1, 1, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(36, 2, 2, 2, 1, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(37, 2, 1, 3, 0, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(38, 2, 21, 4, 0, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(39, 3, 17, 1, 1, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(40, 3, 19, 2, 1, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(41, 3, 1, 3, 0, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(42, 3, 20, 4, 0, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(43, 3, 2, 5, 0, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(44, 4, 17, 1, 1, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(45, 4, 18, 2, 1, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(46, 4, 1, 3, 0, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(47, 4, 20, 4, 0, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(48, 4, 2, 5, 0, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(49, 4, 11, 6, 0, '2025-11-13 08:23:07', '2025-11-13 08:23:07'),
(50, 4, 7, 7, 0, '2025-11-13 08:23:07', '2025-11-13 08:23:07');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `goi_kham_dinh_ky`
--

CREATE TABLE `goi_kham_dinh_ky` (
  `id` int(11) NOT NULL,
  `ten_goi` varchar(200) NOT NULL,
  `mo_ta` text DEFAULT NULL,
  `loai_kham` enum('Khám sức khỏe tổng quát','Khám tim mạch định kỳ','Khám tiểu đường định kỳ','Khám gan mật định kỳ','Khám phụ khoa định kỳ','Khám nhi định kỳ','Khám mắt định kỳ','Khám răng định kỳ','Khám da liễu định kỳ','Khám xương khớp định kỳ','Khám ung thư định kỳ') NOT NULL,
  `gia_goi` decimal(10,2) NOT NULL,
  `chu_ky_mac_dinh` int(11) NOT NULL COMMENT 'Chu kỳ mặc định (tháng)',
  `danh_sach_dich_vu` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Danh sách ID dịch vụ trong gói' CHECK (json_valid(`danh_sach_dich_vu`)),
  `trang_thai` enum('Hoạt động','Ngừng hoạt động') DEFAULT 'Hoạt động',
  `chuyen_khoa_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `gia_goi_3_thang` decimal(10,2) DEFAULT NULL COMMENT 'Giá gói 3 tháng',
  `gia_goi_6_thang` decimal(10,2) DEFAULT NULL COMMENT 'Giá gói 6 tháng',
  `gia_goi_12_thang` decimal(10,2) DEFAULT NULL COMMENT 'Giá gói 12 tháng',
  `yeu_cau_thanh_toan_truoc` tinyint(1) DEFAULT 1 COMMENT 'Bắt buộc thanh toán online trước',
  `mo_ta_gia` text DEFAULT NULL COMMENT 'Mô tả chi tiết về giá và ưu đãi'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Bảng gói khám sức khỏe định kỳ';

--
-- Đang đổ dữ liệu cho bảng `goi_kham_dinh_ky`
--

INSERT INTO `goi_kham_dinh_ky` (`id`, `ten_goi`, `mo_ta`, `loai_kham`, `gia_goi`, `chu_ky_mac_dinh`, `danh_sach_dich_vu`, `trang_thai`, `chuyen_khoa_id`, `created_at`, `updated_at`, `gia_goi_3_thang`, `gia_goi_6_thang`, `gia_goi_12_thang`, `yeu_cau_thanh_toan_truoc`, `mo_ta_gia`) VALUES
(1, 'Gói khám sức khỏe tổng quát cơ bản', 'Khám tổng quát, xét nghiệm máu, nước tiểu, đo huyết áp, đo chiều cao cân nặng', 'Khám sức khỏe tổng quát', 500000.00, 6, '[1,2,3,4]', 'Hoạt động', NULL, '2025-11-03 14:30:37', '2025-11-03 14:30:37', NULL, NULL, NULL, 1, NULL),
(2, 'Gói khám sức khỏe tổng quát nâng cao', 'Bao gồm khám cơ bản + siêu âm tổng quát, X-quang phổi, điện tim', 'Khám sức khỏe tổng quát', 1200000.00, 6, '[1,2,3,4,5,6,7]', 'Hoạt động', NULL, '2025-11-03 14:30:37', '2025-11-03 14:30:37', NULL, NULL, NULL, 1, NULL),
(3, 'Gói khám tim mạch định kỳ', 'Khám tim mạch, điện tim, siêu âm tim, xét nghiệm lipid máu', 'Khám tim mạch định kỳ', 800000.00, 3, '[5,8,9]', 'Hoạt động', 1, '2025-11-03 14:30:37', '2025-11-03 14:30:37', NULL, NULL, NULL, 1, NULL),
(4, 'Gói khám tiểu đường định kỳ', 'Đo đường huyết, HbA1c, chức năng thận, khám mắt đáy, khám thần kinh', 'Khám tiểu đường định kỳ', 600000.00, 3, '[10,11,12]', 'Hoạt động', NULL, '2025-11-03 14:30:37', '2025-11-03 14:30:37', NULL, NULL, NULL, 1, NULL),
(5, 'Gói khám gan mật định kỳ', 'Siêu âm gan mật, xét nghiệm chức năng gan, marker viêm gan', 'Khám gan mật định kỳ', 700000.00, 6, '[13,14,15]', 'Hoạt động', NULL, '2025-11-03 14:30:37', '2025-11-03 14:30:37', NULL, NULL, NULL, 1, NULL),
(6, 'Gói khám phụ khoa định kỳ', 'Khám phụ khoa, siêu âm vú, tầm soát ung thư cổ tử cung', 'Khám phụ khoa định kỳ', 650000.00, 6, '[16,17,18]', 'Hoạt động', NULL, '2025-11-03 14:30:37', '2025-11-03 14:30:37', NULL, NULL, NULL, 1, NULL),
(7, 'Gói khám nhi định kỳ (0-5 tuổi)', 'Khám phát triển, tiêm phòng, tư vấn dinh dưỡng', 'Khám nhi định kỳ', 300000.00, 3, '[19,20]', 'Hoạt động', 3, '2025-11-03 14:30:37', '2025-11-03 14:30:37', NULL, NULL, NULL, 1, NULL),
(8, 'Gói khám mắt định kỳ', 'Đo thị lực, đo nhãn áp, khám đáy mắt', 'Khám mắt định kỳ', 400000.00, 12, '[21,22]', 'Hoạt động', NULL, '2025-11-03 14:30:37', '2025-11-03 14:30:37', NULL, NULL, NULL, 1, NULL),
(9, 'Gói khám răng định kỳ', 'Khám răng miệng, lấy cao răng, đánh bóng răng', 'Khám răng định kỳ', 350000.00, 6, '[23,24]', 'Hoạt động', NULL, '2025-11-03 14:30:37', '2025-11-03 14:30:37', NULL, NULL, NULL, 1, NULL),
(10, 'Gói tầm soát ung thư', 'Xét nghiệm marker ung thư, siêu âm tổng quát, nội soi', 'Khám ung thư định kỳ', 2500000.00, 12, '[25,26,27]', 'Hoạt động', NULL, '2025-11-03 14:30:37', '2025-11-03 14:30:37', NULL, NULL, NULL, 1, NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `goi_kham_xin_viec`
--

CREATE TABLE `goi_kham_xin_viec` (
  `id` int(11) NOT NULL,
  `ten_goi` varchar(255) NOT NULL COMMENT 'T??n g??i kh??m',
  `mo_ta` text DEFAULT NULL COMMENT 'M?? t??? chi ti???t g??i kh??m',
  `gia_goi` decimal(10,2) NOT NULL DEFAULT 0.00 COMMENT 'Gi?? g??i kh??m c??? ?????nh',
  `yeu_cau_thanh_toan_truoc` tinyint(1) DEFAULT 1 COMMENT 'B???t bu???c thanh to??n online tr?????c',
  `mo_ta_gia` text DEFAULT NULL COMMENT 'M?? t??? chi ti???t v??? gi?? v?? ??u ????i',
  `noi_dung_kham` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Danh s??ch c??c h???ng m???c kh??m trong g??i' CHECK (json_valid(`noi_dung_kham`)),
  `loai_hinh` enum('Tổng quát','Lái xe','Xuất khẩu lao động','Khác') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT 'Tổng quát',
  `trang_thai` enum('Hoạt động','Tạm dừng') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT 'Hoạt động',
  `thu_tu_hien_thi` int(11) DEFAULT 0,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci COMMENT='B???ng g??i kh??m xin vi???c';

--
-- Đang đổ dữ liệu cho bảng `goi_kham_xin_viec`
--

INSERT INTO `goi_kham_xin_viec` (`id`, `ten_goi`, `mo_ta`, `gia_goi`, `yeu_cau_thanh_toan_truoc`, `mo_ta_gia`, `noi_dung_kham`, `loai_hinh`, `trang_thai`, `thu_tu_hien_thi`, `created_at`, `updated_at`) VALUES
(1, 'Gói Khám Sức Khỏe Tổng Quát', 'Gói khám sức khỏe tổng quát cho xin việc, phù hợp với hầu hết các vị trí văn phòng', 500000.00, 1, NULL, '[\"Khám nội khoa\",\"Khám ngoại khoa\",\"Khám mắt\",\"Khám tai mũi họng\",\"Đo huyết áp\",\"Cân nặng, chiều cao\",\"Xét nghiệm máu cơ bản\",\"Xét nghiệm nước tiểu\"]', 'Tổng quát', 'Hoạt động', 1, '2025-11-13 13:23:24', '2025-11-13 13:24:40'),
(2, 'Gói Khám Lái Xe', 'Gói khám sức khỏe để xin giấy phép lái xe (A1, A2, B1, B2)', 300000.00, 1, NULL, '[\"Khám nội khoa\",\"Khám mắt (thị lực, màu sắc)\",\"Khám tai mũi họng\",\"Khám thần kinh\",\"Đo huyết áp\",\"Cân nặng, chiều cao\",\"Xét nghiệm máu\",\"Xét nghiệm ma túy\"]', 'Lái xe', 'Hoạt động', 2, '2025-11-13 13:23:24', '2025-11-13 13:24:40'),
(3, 'Gói Xuất Khẩu Lao Động', 'Gói khám sức khỏe để đi xuất khẩu lao động (Nhật Bản, Hàn Quốc, Đài Loan)', 1000000.00, 1, NULL, '[\"Khám nội khoa tổng quát\",\"Khám ngoại khoa\",\"Khám mắt\",\"Khám tai mũi họng\",\"Khám răng hàm mặt\",\"Khám da liễu\",\"Đo huyết áp, nhịp tim\",\"Xét nghiệm máu tổng quát\",\"Xét nghiệm HIV\",\"Xét nghiệm viêm gan B, C\",\"X-quang phổi\",\"Siêu âm bụng\",\"Điện tim\"]', 'Xuất khẩu lao động', 'Hoạt động', 3, '2025-11-13 13:23:24', '2025-11-13 13:24:40'),
(4, 'Gói Khám Đặc Biệt', 'Gói khám sức khỏe theo yêu cầu riêng của công ty', 800000.00, 1, NULL, '[\"Khám theo yêu cầu của công ty\",\"Xét nghiệm theo yêu cầu\",\"Tư vấn riêng\"]', 'Khác', 'Hoạt động', 4, '2025-11-13 13:23:24', '2025-11-13 13:24:40'),
(99, 'TEST GOI', NULL, 100000.00, 1, NULL, NULL, '', '', 0, '2025-11-13 13:24:09', '2025-11-13 13:24:09'),
(100, 'Gói Khám Doanh Nghiệp', 'Gói khám tổng quát dành cho nhân viên công ty, bao gồm các chuyên khoa cơ bản', 1500000.00, 1, NULL, NULL, 'Tổng quát', '', 0, '2025-11-13 15:16:49', '2025-11-13 15:16:49'),
(101, 'Tên gói', 'Mô tả', 2000000.00, 1, NULL, NULL, 'Tổng quát', '', 0, '2025-11-13 15:17:17', '2025-11-13 15:17:17');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `hoadonitem`
--

CREATE TABLE `hoadonitem` (
  `id` int(11) NOT NULL,
  `thanh_toan_id` int(11) NOT NULL,
  `loai_dich_vu` enum('Khám bệnh','Xét nghiệm','Thuốc','Dịch vụ khác') NOT NULL,
  `ten_dich_vu` varchar(200) NOT NULL,
  `so_luong` int(11) NOT NULL DEFAULT 1,
  `don_gia` decimal(10,2) NOT NULL,
  `thanh_tien` decimal(10,2) NOT NULL,
  `ghi_chu` text DEFAULT NULL,
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `hosobenhan`
--

CREATE TABLE `hosobenhan` (
  `id` int(11) NOT NULL,
  `dat_lich_id` int(11) DEFAULT NULL,
  `benh_nhan_id` int(11) NOT NULL,
  `bac_si_id` int(11) NOT NULL,
  `ngay_kham` datetime NOT NULL,
  `chan_doan` text NOT NULL,
  `trieu_chung` text DEFAULT NULL,
  `huyet_ap` varchar(20) DEFAULT NULL COMMENT 'VD: 120/80',
  `nhip_tim` int(11) DEFAULT NULL COMMENT 'Nhịp/phút',
  `nhiet_do` decimal(4,2) DEFAULT NULL COMMENT 'Độ C',
  `can_nang` decimal(5,2) DEFAULT NULL COMMENT 'kg',
  `chieu_cao` decimal(5,2) DEFAULT NULL COMMENT 'cm',
  `ket_qua_xet_nghiem` text DEFAULT NULL,
  `hinh_anh_ket_qua` text DEFAULT NULL COMMENT 'JSON lưu đường dẫn hình ảnh',
  `ke_hoach_dieu_tri` text DEFAULT NULL,
  `loi_khuyen` text DEFAULT NULL,
  `hen_tai_kham` date DEFAULT NULL,
  `ghi_chu` text DEFAULT NULL,
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp(),
  `ngay_cap_nhat` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `hosobenhan`
--

INSERT INTO `hosobenhan` (`id`, `dat_lich_id`, `benh_nhan_id`, `bac_si_id`, `ngay_kham`, `chan_doan`, `trieu_chung`, `huyet_ap`, `nhip_tim`, `nhiet_do`, `can_nang`, `chieu_cao`, `ket_qua_xet_nghiem`, `hinh_anh_ket_qua`, `ke_hoach_dieu_tri`, `loi_khuyen`, `hen_tai_kham`, `ghi_chu`, `ngay_tao`, `ngay_cap_nhat`) VALUES
(1, NULL, 1, 1, '2025-09-15 09:00:00', 'Nhiễm virus cảm cúm thông thường', 'Sốt, ho, đau họng, mệt mỏi', '120/80', 78, 38.50, 65.00, 165.00, 'Test nhanh COVID-19: Âm tính\nCông thức máu: Bình thường', NULL, 'Nghỉ ngơi tại nhà\nUống nhiều nước\nThuốc hạ sốt khi cần\nTái khám nếu không khỏi sau 5 ngày', 'Không tự ý mua kháng sinh\nCách ly để tránh lây lan\nTái khám ngay nếu sốt cao >39°C kéo dài', '2025-09-20', NULL, '2025-10-12 13:01:13', '2025-10-12 13:01:13'),
(2, NULL, 1, 1, '2025-10-01 14:00:00', 'Viêm dạ dày - loét dạ dày', 'Đau thượng vị, ợ nóng, khó tiêu', '125/82', 72, 36.80, 66.00, 165.00, 'Nội soi dạ dày: Viêm niêm mạc dạ dày mức độ nhẹ\nTest HP: Dương tính', NULL, 'Uống thuốc ức chế bơm proton\nChế độ ăn nhẹ, ít cay nóng\nTránh stress\nTái khám sau 2 tuần', 'Ăn nhiều bữa, mỗi bữa ít\nTránh cà phê, rượu bia, thuốc lá\nUống thuốc trước bữa ăn 30 phút\nTái khám đúng hẹn', '2025-10-15', NULL, '2025-10-12 13:01:13', '2025-10-12 13:01:13'),
(3, NULL, 1, 2, '2025-10-08 08:30:00', 'Sức khỏe tốt, cần bổ sung vitamin', 'Không có triệu chứng bất thường', '118/75', 70, 36.60, 65.00, 165.00, 'Xét nghiệm máu tổng quát: Bình thường\nGlucose: 5.2 mmol/L (Bình thường)\nCholesterol: 4.8 mmol/L (Bình thường)\nVitamin D: 18 ng/mL (Thiếu - Nên > 30)', NULL, 'Bổ sung Vitamin C và D\nDuy trì lối sống lành mạnh\nTập thể dục đều đặn\nKhám sức khỏe định kỳ 6 tháng/lần', 'Sức khỏe tốt. Tiếp tục duy trì.', NULL, NULL, '2025-10-12 13:01:13', '2025-10-12 13:01:13'),
(4, NULL, 2, 3, '2025-10-05 10:00:00', 'Viêm họng cấp do virus', 'Sốt nhẹ, đau họng, nuốt đau', NULL, 95, 37.80, 52.00, 158.00, 'Test Strep A: Âm tính\nGiọng nói khàn, họng đỏ', NULL, 'Thuốc giảm đau, hạ sốt\nNghỉ ngơi, uống nhiều nước ấm\nHạn chế nói nhiều', 'Cho trẻ uống nước ấm\nTránh đồ lạnh, đồ cay\nGiữ ấm cổ họng\nTái khám sau 3 ngày nếu không khỏi', '2025-10-08', NULL, '2025-10-12 13:01:13', '2025-10-12 13:01:13'),
(5, NULL, 3, 2, '2025-10-10 15:30:00', 'Đau lưng do thoái hóa cột sống nhẹ', 'Đau lưng khi ngồi lâu, cứng vùng thắt lưng', '130/85', 75, 36.70, 70.00, 175.00, 'X-quang cột sống thắt lưng: Thoái hóa nhẹ đốt sống L4-L5\nKhông có gãy xương', NULL, 'Thuốc giảm đau, chống viêm\nVật lý trị liệu\nTập yoga, bơi lội\nTránh ngồi lâu, nâng vật nặng', 'Ngủ nệm cứng\nGiữ tư thế ngồi đúng\nTập thể dục nhẹ nhàng hàng ngày\nGiảm cân nếu thừa cân', '2025-10-24', NULL, '2025-10-12 13:01:13', '2025-10-12 13:01:13'),
(6, 535, 73, 5, '2025-11-02 07:00:00', 'kjhjhkjhk', 'hjvhjghjghjg', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'jkgjkg', NULL, NULL, 'kljkljkj', '2025-11-02 04:08:44', '2025-11-02 04:08:44'),
(7, 539, 73, 5, '2025-11-02 07:00:00', 'sốt xuất huyêt', 'sốt cao', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'abs', NULL, NULL, '', '2025-11-02 06:29:12', '2025-11-02 06:29:12'),
(8, 558, 74, 5, '2025-11-07 07:00:00', 'tim đập nhanh', 'tim đập khá nhanh', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'uống thuốc theo dõi \ntuần sau tái khám ', NULL, NULL, '', '2025-11-05 11:13:38', '2025-11-05 11:13:38'),
(9, 567, 73, 5, '2025-11-07 07:00:00', 'ABCC', 'ABC', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'CẦN ĐIỀU TRỊ THÊM ', NULL, NULL, '', '2025-11-07 07:41:27', '2025-11-07 07:41:27'),
(10, 559, 74, 5, '2025-11-08 07:00:00', 'khỏe', 'khỏe', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'khỏe\n', NULL, NULL, '', '2025-11-07 12:17:17', '2025-11-07 12:17:17'),
(11, 560, 74, 5, '2025-11-12 07:00:00', 'ABCD', 'đến buổi sáng đừng ăn gì để xét nghiệm máu', NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'ABCDSSS', NULL, NULL, '', '2025-11-09 08:42:09', '2025-11-09 08:42:09');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `kham_dinh_ky`
--

CREATE TABLE `kham_dinh_ky` (
  `id` int(11) NOT NULL,
  `benh_nhan_id` int(11) NOT NULL,
  `loai_kham_dinh_ky` enum('Khám sức khỏe tổng quát','Khám tim mạch định kỳ','Khám tiểu đường định kỳ','Khám gan mật định kỳ','Khám phụ khoa định kỳ','Khám nhi định kỳ','Khám mắt định kỳ','Khám răng định kỳ','Khám da liễu định kỳ','Khám xương khớp định kỳ','Khám ung thư định kỳ') NOT NULL,
  `chu_ky` int(11) NOT NULL COMMENT 'Chu kỳ khám: 1, 3, 6, 12 tháng',
  `ngay_bat_dau` date NOT NULL COMMENT 'Ngày bắt đầu chương trình khám định kỳ',
  `ngay_ket_thuc` date DEFAULT NULL COMMENT 'Ngày kết thúc (nếu có)',
  `ngay_kham_tiep_theo` date DEFAULT NULL COMMENT 'Ngày khám tiếp theo được tự động tính',
  `chuyen_khoa_id` int(11) DEFAULT NULL COMMENT 'Chuyên khoa ưu tiên (không bắt buộc)',
  `bac_si_id` int(11) DEFAULT NULL COMMENT 'Bác sĩ ưu tiên (không bắt buộc)',
  `trang_thai` enum('Đang hoạt động','Tạm dừng','Đã hoàn thành','Đã hủy') DEFAULT 'Đang hoạt động',
  `so_lan_da_kham` int(11) DEFAULT 0 COMMENT 'Số lần đã khám trong chu kỳ',
  `ngay_kham_gan_nhat` date DEFAULT NULL COMMENT 'Ngày khám gần nhất',
  `ghi_chu` text DEFAULT NULL,
  `ly_do_huy` text DEFAULT NULL COMMENT 'Lý do tạm dừng hoặc hủy',
  `goi_kham_id` int(11) DEFAULT NULL COMMENT 'ID của gói khám nếu chọn gói',
  `gia_goi` decimal(10,2) DEFAULT NULL COMMENT 'Giá gói khám',
  `nhan_thong_bao` tinyint(1) DEFAULT 1 COMMENT 'Nhận thông báo nhắc lịch khám',
  `nhan_email` tinyint(1) DEFAULT 1 COMMENT 'Nhận email nhắc nhở',
  `nhan_sms` tinyint(1) DEFAULT 0 COMMENT 'Nhận SMS nhắc nhở',
  `tu_dong_dat_lich` tinyint(1) DEFAULT 0 COMMENT 'Tự động đặt lịch khi đến hạn',
  `tu_dong_gia_han` tinyint(1) DEFAULT 0 COMMENT 'Tự động gia hạn khi hết thời gian',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Bảng quản lý khám sức khỏe định kỳ';

--
-- Đang đổ dữ liệu cho bảng `kham_dinh_ky`
--

INSERT INTO `kham_dinh_ky` (`id`, `benh_nhan_id`, `loai_kham_dinh_ky`, `chu_ky`, `ngay_bat_dau`, `ngay_ket_thuc`, `ngay_kham_tiep_theo`, `chuyen_khoa_id`, `bac_si_id`, `trang_thai`, `so_lan_da_kham`, `ngay_kham_gan_nhat`, `ghi_chu`, `ly_do_huy`, `goi_kham_id`, `gia_goi`, `nhan_thong_bao`, `nhan_email`, `nhan_sms`, `tu_dong_dat_lich`, `tu_dong_gia_han`, `created_at`, `updated_at`) VALUES
(3, 74, 'Khám sức khỏe tổng quát', 6, '2025-11-09', '0000-00-00', '2026-05-09', NULL, 38, 'Đã hủy', 0, NULL, '', NULL, NULL, NULL, 1, 1, 0, 0, 0, '2025-11-03 17:49:46', '2025-11-03 18:27:52'),
(4, 74, 'Khám sức khỏe tổng quát', 6, '2025-11-13', '0000-00-00', '2026-05-13', NULL, 37, 'Đã hủy', 0, NULL, '', NULL, NULL, NULL, 1, 1, 0, 0, 0, '2025-11-03 18:28:07', '2025-11-03 18:28:10'),
(5, 74, 'Khám tim mạch định kỳ', 1, '2025-11-08', '2025-12-08', '2025-12-08', NULL, 5, 'Đã hủy', 0, NULL, '', NULL, NULL, NULL, 1, 1, 0, 0, 0, '2025-11-07 11:53:48', '2025-11-07 12:17:31'),
(6, 74, 'Khám tim mạch định kỳ', 6, '2025-11-09', '2025-12-09', '2026-05-09', NULL, 5, 'Đã hủy', 0, NULL, '', NULL, NULL, NULL, 1, 1, 0, 0, 0, '2025-11-07 12:17:55', '2025-11-07 12:38:35'),
(7, 74, 'Khám tim mạch định kỳ', 1, '2025-11-09', '2025-12-09', '2025-12-09', NULL, 5, 'Đã hủy', 0, NULL, '', NULL, NULL, NULL, 1, 1, 0, 0, 0, '2025-11-07 12:39:06', '2025-11-07 12:46:03'),
(8, 74, 'Khám tim mạch định kỳ', 1, '2025-11-08', '2025-12-08', '2025-12-08', NULL, 5, 'Đã hủy', 0, NULL, '', NULL, NULL, NULL, 1, 1, 0, 0, 0, '2025-11-07 12:47:17', '2025-11-07 13:21:08'),
(9, 74, 'Khám tim mạch định kỳ', 1, '2025-11-08', '2025-12-08', '2025-12-08', NULL, 5, 'Đã hủy', 0, NULL, '', NULL, NULL, NULL, 1, 1, 0, 0, 0, '2025-11-07 13:21:43', '2025-11-09 07:25:20'),
(10, 74, 'Khám tim mạch định kỳ', 1, '2025-11-11', '2025-12-11', '2025-12-11', NULL, 5, 'Đã hủy', 0, NULL, '', NULL, NULL, NULL, 1, 1, 0, 0, 0, '2025-11-09 07:26:01', '2025-11-12 01:53:59'),
(11, 74, 'Khám tim mạch định kỳ', 1, '2025-11-14', '2025-12-14', '2025-12-14', NULL, 5, 'Đã hủy', 0, NULL, '', NULL, NULL, NULL, 1, 1, 0, 0, 0, '2025-11-12 01:54:41', '2025-11-12 02:05:22'),
(12, 74, 'Khám tim mạch định kỳ', 1, '2025-11-20', '2025-12-20', '2025-12-20', NULL, 5, 'Đã hủy', 0, NULL, '', NULL, NULL, NULL, 1, 1, 0, 0, 0, '2025-11-12 02:05:45', '2025-11-12 02:38:59'),
(13, 74, 'Khám gan mật định kỳ', 6, '2025-11-29', '2025-12-29', '2026-05-29', NULL, 137, 'Đã hủy', 0, NULL, '', NULL, NULL, NULL, 1, 1, 0, 0, 0, '2025-11-12 02:12:21', '2025-11-12 02:39:01'),
(14, 74, 'Khám mắt định kỳ', 6, '2025-11-15', '2025-12-15', '2026-05-15', NULL, 120, 'Đã hủy', 0, NULL, '', NULL, NULL, NULL, 1, 1, 0, 0, 0, '2025-11-12 02:18:02', '2025-11-13 09:43:00'),
(15, 74, 'Khám tiểu đường định kỳ', 1, '2025-11-28', '2025-12-28', '2025-12-28', NULL, 122, 'Đang hoạt động', 0, NULL, '', NULL, NULL, NULL, 1, 1, 0, 0, 0, '2025-11-13 09:42:53', '2025-11-13 09:42:53'),
(36, 186, 'Khám tim mạch định kỳ', 1, '2025-11-23', '2025-12-23', '2025-12-23', NULL, 5, 'Đang hoạt động', 0, NULL, '', NULL, NULL, NULL, 1, 1, 0, 0, 0, '2025-11-16 05:56:43', '2025-11-16 05:56:46');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `kham_xin_viec`
--

CREATE TABLE `kham_xin_viec` (
  `id` int(11) NOT NULL,
  `dat_lich_id` int(11) NOT NULL,
  `benh_nhan_id` int(11) NOT NULL,
  `loai_kham` varchar(255) NOT NULL COMMENT 'Loại khám: tổng quát, lái xe, xuất khẩu lao động...',
  `cong_ty_tuyen_dung` varchar(255) NOT NULL COMMENT 'Tên công ty đang tuyển dụng',
  `vi_tri_ung_tuyen` varchar(255) NOT NULL COMMENT 'Vị trí/chức danh ứng tuyển',
  `dia_chi_cong_ty` varchar(500) DEFAULT NULL COMMENT 'Địa chỉ công ty',
  `email_hr` varchar(255) DEFAULT NULL COMMENT 'Email phòng nhân sự để gửi kết quả',
  `sdt_lien_he` varchar(20) DEFAULT NULL COMMENT 'SĐT liên hệ của công ty/HR',
  `yeu_cau_dac_biet` text DEFAULT NULL COMMENT 'Các yêu cầu đặc biệt: xét nghiệm ma túy, HIV, etc.',
  `ket_qua_kham` text DEFAULT NULL COMMENT 'Kết quả chi tiết từ bác sĩ',
  `dat_yeu_cau` enum('Đạt','Không đạt','Chưa có kết quả') DEFAULT 'Chưa có kết quả' COMMENT 'Kết luận cuối cùng',
  `ghi_chu_bac_si` text DEFAULT NULL COMMENT 'Ghi chú của bác sĩ khám',
  `ly_do_khong_dat` text DEFAULT NULL COMMENT 'Lý do không đạt (nếu có)',
  `file_ket_qua` varchar(500) DEFAULT NULL COMMENT 'Đường dẫn file PDF kết quả khám',
  `file_giay_kham_suc_khoe` varchar(500) DEFAULT NULL COMMENT 'Đường dẫn giấy khám sức khỏe đã ký',
  `da_gui_email_hr` tinyint(1) DEFAULT 0 COMMENT 'Đã gửi email kết quả cho HR chưa',
  `ngay_gui_email` datetime DEFAULT NULL COMMENT 'Ngày giờ gửi email kết quả',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Lưu thông tin chi tiết khám sức khỏe xin việc';

--
-- Đang đổ dữ liệu cho bảng `kham_xin_viec`
--

INSERT INTO `kham_xin_viec` (`id`, `dat_lich_id`, `benh_nhan_id`, `loai_kham`, `cong_ty_tuyen_dung`, `vi_tri_ung_tuyen`, `dia_chi_cong_ty`, `email_hr`, `sdt_lien_he`, `yeu_cau_dac_biet`, `ket_qua_kham`, `dat_yeu_cau`, `ghi_chu_bac_si`, `ly_do_khong_dat`, `file_ket_qua`, `file_giay_kham_suc_khoe`, `da_gui_email_hr`, `ngay_gui_email`, `created_at`, `updated_at`) VALUES
(1, 572, 74, 'Khám sức khỏe xin việc tổng quát', 'ássa', 'âssw', 'âss', 'aawqw', '0192893781', '', NULL, 'Chưa có kết quả', NULL, NULL, NULL, NULL, 0, NULL, '2025-11-08 10:42:52', '2025-11-08 10:42:52'),
(2, 575, 74, 'Khám sức khỏe giáo viên', 'Trường Tiểu Học Phú Thọ', 'Giáo viên', 'Lê Hồng Phong Phú Thọ TDM ', 'hr12@gmail.com', '0928371812', '', NULL, 'Chưa có kết quả', NULL, NULL, NULL, NULL, 0, NULL, '2025-11-09 07:27:41', '2025-11-09 07:27:41'),
(3, 594, 74, 'Khám sức khỏe lái xe', 'ABCD', 'ABCDSSD', 'ABCD-ASHJDH', 'HR@gmail.com', '0389289223', '', NULL, 'Chưa có kết quả', NULL, NULL, NULL, NULL, 0, NULL, '2025-11-12 02:39:47', '2025-11-12 02:39:47'),
(4, 596, 141, 'Khám sức khỏe xin việc tổng quát', 'aaa', 'aa', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-55284D21', NULL, NULL, NULL, 0, NULL, '2025-11-12 12:11:10', '2025-11-12 12:11:10'),
(5, 597, 141, 'Khám sức khỏe xin việc tổng quát', 'aaahoanhas', 'aaahonh', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-2A41B9DE', NULL, NULL, NULL, 0, NULL, '2025-11-13 01:28:01', '2025-11-13 01:28:01'),
(6, 598, 141, 'Khám sức khỏe xin việc tổng quát', 'HOÁNHHA', 'HSOIANSH', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-ADAFB0EE', NULL, NULL, NULL, 0, NULL, '2025-11-13 02:04:37', '2025-11-13 02:04:37'),
(7, 599, 74, 'Khám sức khỏe xin việc tổng quát', 'HOANHNE', 'HOANH', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-94E67F0A', NULL, NULL, NULL, 0, NULL, '2025-11-13 02:16:20', '2025-11-13 02:16:20'),
(8, 600, 74, 'Khám sức khỏe xin việc tổng quát', 'aaaaa', 'aaaaaz', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-77C323B7', NULL, NULL, NULL, 0, NULL, '2025-11-13 05:25:38', '2025-11-13 05:25:38'),
(9, 601, 74, 'Khám sức khỏe xin việc tổng quát', 'Chưa cung cấp', 'Chưa cung cấp', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-A4446507', NULL, NULL, NULL, 0, NULL, '2025-11-13 06:55:01', '2025-11-13 06:55:01'),
(10, 602, 74, 'Khám sức khỏe xin việc tổng quát', 'Chưa cung cấp', 'Chưa cung cấp', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-EB71654D', NULL, NULL, NULL, 0, NULL, '2025-11-13 06:55:52', '2025-11-13 06:55:52'),
(11, 603, 74, 'Khám sức khỏe xin việc tổng quát', 'Chưa cung cấp', 'Chưa cung cấp', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-95D68A5E', NULL, NULL, NULL, 0, NULL, '2025-11-13 07:04:59', '2025-11-13 07:04:59'),
(12, 604, 74, 'Khám sức khỏe xin việc tổng quát', 'Chưa cung cấp', 'Chưa cung cấp', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-4EF2C11F', NULL, NULL, NULL, 0, NULL, '2025-11-13 07:07:58', '2025-11-13 07:07:58'),
(13, 605, 74, 'Khám sức khỏe xin việc tổng quát', 'aa', 'aa', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-E1DB0C80', NULL, NULL, NULL, 0, NULL, '2025-11-13 08:17:43', '2025-11-13 08:17:43'),
(14, 606, 74, 'Khám sức khỏe xin việc tổng quát', 'zzzzz', 'zzzz', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-B2BC6A1F', NULL, NULL, NULL, 0, NULL, '2025-11-13 08:19:49', '2025-11-13 08:19:49'),
(15, 607, 74, 'Khám sức khỏe xin việc tổng quát', 'zzaza', 'zzzaa', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-CBF278EF', NULL, NULL, NULL, 0, NULL, '2025-11-13 08:23:54', '2025-11-13 08:23:54'),
(16, 608, 74, 'Khám sức khỏe xin việc tổng quát', 'zád', 'zád', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-85D2B552', NULL, NULL, NULL, 0, NULL, '2025-11-13 08:27:28', '2025-11-13 08:27:28'),
(17, 609, 74, 'Khám sức khỏe xin việc tổng quát', 'zzzaa', 'zzzzzz', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-1BF7F24E', NULL, NULL, NULL, 0, NULL, '2025-11-13 08:30:04', '2025-11-13 08:30:04'),
(18, 610, 74, 'Khám sức khỏe xin việc tổng quát', 'aaaaaz', 'aaaaz', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-AD92F0C5', NULL, NULL, NULL, 0, NULL, '2025-11-13 08:32:29', '2025-11-13 08:32:29'),
(19, 611, 74, 'Khám sức khỏe xin việc tổng quát', 'hoándh', 'nhân viên', NULL, NULL, NULL, NULL, NULL, 'Chưa có kết quả', 'Thanh toán online - Mã: TT-FD7DC707', NULL, NULL, NULL, 0, NULL, '2025-11-13 09:00:26', '2025-11-13 09:00:26');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `lichlamviec`
--

CREATE TABLE `lichlamviec` (
  `id` int(11) NOT NULL,
  `bac_si_id` int(11) NOT NULL,
  `ngay_lam_viec` date NOT NULL,
  `ca_lam_viec` enum('Sáng','Chiều','Cả ngày') DEFAULT 'Cả ngày',
  `gio_bat_dau` time NOT NULL,
  `gio_ket_thuc` time NOT NULL,
  `phong_kham` varchar(50) DEFAULT NULL,
  `so_benh_nhan_toi_da` int(11) DEFAULT 20,
  `ghi_chu` text DEFAULT NULL,
  `trang_thai` enum('Đang làm việc','Nghỉ phép','Nghỉ bệnh','Công tác','Đã hủy') DEFAULT 'Đang làm việc',
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `lichlamviec`
--

INSERT INTO `lichlamviec` (`id`, `bac_si_id`, `ngay_lam_viec`, `ca_lam_viec`, `gio_bat_dau`, `gio_ket_thuc`, `phong_kham`, `so_benh_nhan_toi_da`, `ghi_chu`, `trang_thai`, `ngay_tao`) VALUES
(1, 1, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(2, 1, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(3, 1, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(4, 1, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(5, 1, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(6, 1, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(7, 1, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(8, 1, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(9, 1, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(10, 1, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(11, 1, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(12, 1, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(13, 1, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(14, 1, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(15, 1, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(16, 1, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(17, 1, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(18, 1, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(19, 1, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(20, 1, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(21, 1, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(22, 1, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(23, 2, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(24, 2, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(25, 2, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(26, 2, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(27, 2, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(28, 2, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(29, 2, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(30, 2, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(31, 2, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(32, 2, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(33, 2, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(34, 2, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(35, 2, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(36, 2, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(37, 2, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(38, 2, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(39, 2, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(40, 2, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(41, 2, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(42, 2, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(43, 2, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(44, 2, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(45, 3, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(46, 3, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(47, 3, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(48, 3, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(49, 3, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(50, 3, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(51, 3, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(52, 3, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(53, 3, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(54, 3, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(55, 3, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(56, 3, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(57, 3, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(58, 3, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(59, 3, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(60, 3, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(61, 3, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(62, 3, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(63, 3, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(64, 3, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(65, 3, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(66, 3, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(67, 4, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(68, 4, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(69, 4, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(70, 4, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(71, 4, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(72, 4, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(73, 4, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(74, 4, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(75, 4, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(76, 4, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(77, 4, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(78, 4, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(79, 4, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(80, 4, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(81, 4, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(82, 4, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(83, 4, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(84, 4, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(85, 4, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(86, 4, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(87, 4, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(88, 4, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(89, 5, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(90, 5, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(91, 5, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(92, 5, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(93, 5, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(94, 5, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(95, 5, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(96, 5, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(97, 5, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(98, 5, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(99, 5, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(100, 5, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(101, 5, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(102, 5, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(103, 5, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(104, 5, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(105, 5, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(106, 5, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(107, 5, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(108, 5, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(109, 5, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(110, 5, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(111, 7, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(112, 7, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(113, 7, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(114, 7, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(115, 7, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(116, 7, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(117, 7, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(118, 7, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(119, 7, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(120, 7, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(121, 7, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(122, 7, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(123, 7, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(124, 7, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(125, 7, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(126, 7, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(127, 7, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(128, 7, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(129, 7, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(130, 7, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(131, 7, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(132, 7, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(133, 8, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(134, 8, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(135, 8, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(136, 8, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(137, 8, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(138, 8, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(139, 8, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(140, 8, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(141, 8, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(142, 8, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(143, 8, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(144, 8, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(145, 8, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(146, 8, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(147, 8, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(148, 8, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:12'),
(149, 8, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(150, 8, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(151, 8, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(152, 8, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(153, 8, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(154, 8, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(155, 9, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(156, 9, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(157, 9, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(158, 9, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(159, 9, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(160, 9, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(161, 9, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(162, 9, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(163, 9, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(164, 9, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(165, 9, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(166, 9, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(167, 9, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(168, 9, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(169, 9, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(170, 9, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(171, 9, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(172, 9, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(173, 9, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(174, 9, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(175, 9, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(176, 9, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(177, 10, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(178, 10, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(179, 10, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(180, 10, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(181, 10, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(182, 10, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(183, 10, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(184, 10, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(185, 10, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(186, 10, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(187, 10, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(188, 10, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(189, 10, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(190, 10, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(191, 10, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(192, 10, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(193, 10, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(194, 10, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(195, 10, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(196, 10, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(197, 10, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(198, 10, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(199, 11, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(200, 11, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(201, 11, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(202, 11, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(203, 11, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(204, 11, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(205, 11, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(206, 11, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(207, 11, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(208, 11, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(209, 11, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(210, 11, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(211, 11, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(212, 11, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(213, 11, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(214, 11, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(215, 11, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(216, 11, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(217, 11, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(218, 11, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(219, 11, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(220, 11, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(221, 12, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(222, 12, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(223, 12, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(224, 12, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(225, 12, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(226, 12, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(227, 12, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(228, 12, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(229, 12, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(230, 12, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(231, 12, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(232, 12, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(233, 12, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(234, 12, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(235, 12, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(236, 12, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(237, 12, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(238, 12, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(239, 12, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(240, 12, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(241, 12, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(242, 12, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(243, 13, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(244, 13, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(245, 13, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(246, 13, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(247, 13, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(248, 13, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(249, 13, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(250, 13, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(251, 13, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(252, 13, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(253, 13, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(254, 13, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(255, 13, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(256, 13, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(257, 13, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(258, 13, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(259, 13, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(260, 13, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(261, 13, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(262, 13, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(263, 13, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(264, 13, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(265, 14, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(266, 14, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(267, 14, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(268, 14, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(269, 14, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(270, 14, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(271, 14, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(272, 14, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(273, 14, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(274, 14, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(275, 14, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(276, 14, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(277, 14, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(278, 14, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(279, 14, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(280, 14, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(281, 14, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(282, 14, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(283, 14, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(284, 14, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(285, 14, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(286, 14, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(287, 15, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(288, 15, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(289, 15, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(290, 15, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(291, 15, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(292, 15, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(293, 15, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(294, 15, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(295, 15, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(296, 15, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(297, 15, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(298, 15, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(299, 15, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(300, 15, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(301, 15, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(302, 15, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(303, 15, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(304, 15, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(305, 15, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(306, 15, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(307, 15, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(308, 15, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(309, 16, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(310, 16, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(311, 16, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(312, 16, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(313, 16, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(314, 16, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(315, 16, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(316, 16, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(317, 16, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(318, 16, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(319, 16, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(320, 16, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(321, 16, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(322, 16, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(323, 16, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(324, 16, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(325, 16, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(326, 16, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(327, 16, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(328, 16, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(329, 16, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(330, 16, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(331, 17, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(332, 17, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(333, 17, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(334, 17, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(335, 17, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(336, 17, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(337, 17, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(338, 17, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(339, 17, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(340, 17, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(341, 17, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(342, 17, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(343, 17, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(344, 17, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(345, 17, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(346, 17, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(347, 17, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(348, 17, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(349, 17, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(350, 17, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(351, 17, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(352, 17, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(353, 18, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(354, 18, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(355, 18, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(356, 18, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(357, 18, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(358, 18, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(359, 18, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(360, 18, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(361, 18, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(362, 18, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(363, 18, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(364, 18, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(365, 18, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(366, 18, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(367, 18, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(368, 18, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(369, 18, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(370, 18, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(371, 18, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(372, 18, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(373, 18, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(374, 18, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(375, 19, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(376, 19, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(377, 19, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(378, 19, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(379, 19, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(380, 19, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(381, 19, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(382, 19, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(383, 19, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(384, 19, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(385, 19, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(386, 19, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(387, 19, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(388, 19, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(389, 19, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(390, 19, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(391, 19, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(392, 19, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(393, 19, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:13'),
(394, 19, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(395, 19, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(396, 19, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(397, 20, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(398, 20, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(399, 20, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(400, 20, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(401, 20, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(402, 20, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(403, 20, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(404, 20, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(405, 20, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(406, 20, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(407, 20, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(408, 20, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(409, 20, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(410, 20, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(411, 20, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(412, 20, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(413, 20, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(414, 20, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(415, 20, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(416, 20, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(417, 20, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(418, 20, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(419, 21, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(420, 21, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(421, 21, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(422, 21, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(423, 21, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(424, 21, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(425, 21, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(426, 21, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(427, 21, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(428, 21, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(429, 21, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(430, 21, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(431, 21, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(432, 21, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(433, 21, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(434, 21, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(435, 21, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(436, 21, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(437, 21, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(438, 21, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(439, 21, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14');
INSERT INTO `lichlamviec` (`id`, `bac_si_id`, `ngay_lam_viec`, `ca_lam_viec`, `gio_bat_dau`, `gio_ket_thuc`, `phong_kham`, `so_benh_nhan_toi_da`, `ghi_chu`, `trang_thai`, `ngay_tao`) VALUES
(440, 21, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(441, 22, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(442, 22, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(443, 22, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(444, 22, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(445, 22, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(446, 22, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(447, 22, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(448, 22, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(449, 22, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(450, 22, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(451, 22, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(452, 22, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(453, 22, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(454, 22, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(455, 22, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(456, 22, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(457, 22, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(458, 22, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(459, 22, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(460, 22, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(461, 22, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(462, 22, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(463, 23, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(464, 23, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(465, 23, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(466, 23, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(467, 23, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(468, 23, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(469, 23, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(470, 23, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(471, 23, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(472, 23, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(473, 23, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(474, 23, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(475, 23, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(476, 23, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(477, 23, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(478, 23, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(479, 23, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(480, 23, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(481, 23, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(482, 23, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(483, 23, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(484, 23, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(485, 24, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(486, 24, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(487, 24, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(488, 24, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(489, 24, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(490, 24, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(491, 24, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(492, 24, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(493, 24, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(494, 24, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(495, 24, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(496, 24, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(497, 24, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(498, 24, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(499, 24, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(500, 24, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(501, 24, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(502, 24, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(503, 24, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(504, 24, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(505, 24, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(506, 24, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(507, 25, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(508, 25, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(509, 25, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(510, 25, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(511, 25, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(512, 25, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(513, 25, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(514, 25, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(515, 25, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(516, 25, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(517, 25, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(518, 25, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(519, 25, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(520, 25, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(521, 25, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(522, 25, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(523, 25, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(524, 25, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(525, 25, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(526, 25, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(527, 25, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(528, 25, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(529, 26, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(530, 26, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(531, 26, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(532, 26, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(533, 26, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(534, 26, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(535, 26, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(536, 26, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(537, 26, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(538, 26, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(539, 26, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(540, 26, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(541, 26, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(542, 26, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(543, 26, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(544, 26, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(545, 26, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(546, 26, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(547, 26, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(548, 26, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(549, 26, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(550, 26, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(551, 27, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(552, 27, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(553, 27, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(554, 27, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(555, 27, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(556, 27, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(557, 27, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(558, 27, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(559, 27, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(560, 27, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(561, 27, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(562, 27, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(563, 27, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(564, 27, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(565, 27, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(566, 27, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(567, 27, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(568, 27, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(569, 27, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(570, 27, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(571, 27, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(572, 27, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(573, 28, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(574, 28, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(575, 28, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(576, 28, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(577, 28, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(578, 28, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(579, 28, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(580, 28, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(581, 28, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(582, 28, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(583, 28, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(584, 28, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(585, 28, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(586, 28, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(587, 28, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(588, 28, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(589, 28, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(590, 28, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(591, 28, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(592, 28, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(593, 28, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(594, 28, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(595, 29, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(596, 29, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(597, 29, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(598, 29, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(599, 29, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(600, 29, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(601, 29, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(602, 29, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(603, 29, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(604, 29, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(605, 29, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(606, 29, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(607, 29, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(608, 29, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(609, 29, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(610, 29, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(611, 29, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(612, 29, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(613, 29, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(614, 29, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(615, 29, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(616, 29, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(617, 30, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(618, 30, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(619, 30, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(620, 30, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(621, 30, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(622, 30, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:14'),
(623, 30, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(624, 30, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(625, 30, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(626, 30, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(627, 30, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(628, 30, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(629, 30, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(630, 30, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(631, 30, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(632, 30, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(633, 30, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(634, 30, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(635, 30, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(636, 30, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(637, 30, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(638, 30, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(639, 31, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(640, 31, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(641, 31, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(642, 31, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(643, 31, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(644, 31, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(645, 31, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(646, 31, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(647, 31, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(648, 31, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(649, 31, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(650, 31, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(651, 31, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(652, 31, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(653, 31, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(654, 31, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(655, 31, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(656, 31, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(657, 31, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(658, 31, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(659, 31, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(660, 31, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(661, 32, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(662, 32, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(663, 32, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(664, 32, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(665, 32, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(666, 32, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(667, 32, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(668, 32, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(669, 32, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(670, 32, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(671, 32, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(672, 32, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(673, 32, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(674, 32, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(675, 32, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(676, 32, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(677, 32, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(678, 32, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(679, 32, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(680, 32, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(681, 32, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(682, 32, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(683, 33, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(684, 33, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(685, 33, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(686, 33, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(687, 33, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(688, 33, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(689, 33, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(690, 33, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(691, 33, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(692, 33, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(693, 33, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(694, 33, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(695, 33, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(696, 33, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(697, 33, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(698, 33, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(699, 33, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(700, 33, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(701, 33, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(702, 33, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(703, 33, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(704, 33, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(705, 34, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(706, 34, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(707, 34, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(708, 34, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(709, 34, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(710, 34, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(711, 34, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(712, 34, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(713, 34, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(714, 34, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(715, 34, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(716, 34, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(717, 34, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(718, 34, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(719, 34, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(720, 34, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(721, 34, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(722, 34, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(723, 34, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(724, 34, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(725, 34, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(726, 34, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(727, 35, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(728, 35, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(729, 35, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(730, 35, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(731, 35, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(732, 35, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(733, 35, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(734, 35, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:15'),
(735, 35, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(736, 35, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(737, 35, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(738, 35, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(739, 35, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(740, 35, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(741, 35, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(742, 35, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(743, 35, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(744, 35, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(745, 35, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(746, 35, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(747, 35, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(748, 35, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(749, 36, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(750, 36, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(751, 36, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(752, 36, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(753, 36, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(754, 36, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(755, 36, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(756, 36, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(757, 36, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(758, 36, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(759, 36, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(760, 36, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(761, 36, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(762, 36, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(763, 36, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(764, 36, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(765, 36, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(766, 36, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(767, 36, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(768, 36, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(769, 36, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(770, 36, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(771, 37, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(772, 37, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(773, 37, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(774, 37, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(775, 37, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(776, 37, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(777, 37, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(778, 37, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(779, 37, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(780, 37, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(781, 37, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(782, 37, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(783, 37, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(784, 37, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(785, 37, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(786, 37, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(787, 37, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(788, 37, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(789, 37, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(790, 37, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(791, 37, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(792, 37, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(793, 38, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(794, 38, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(795, 38, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(796, 38, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(797, 38, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(798, 38, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(799, 38, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(800, 38, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(801, 38, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(802, 38, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(803, 38, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(804, 38, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(805, 38, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(806, 38, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(807, 38, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(808, 38, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(809, 38, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(810, 38, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(811, 38, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(812, 38, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(813, 38, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(814, 38, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(815, 39, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(816, 39, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(817, 39, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(818, 39, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(819, 39, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(820, 39, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(821, 39, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(822, 39, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(823, 39, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(824, 39, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(825, 39, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(826, 39, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(827, 39, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(828, 39, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(829, 39, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(830, 39, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(831, 39, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(832, 39, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(833, 39, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(834, 39, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(835, 39, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(836, 39, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(837, 40, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(838, 40, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(839, 40, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(840, 40, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(841, 40, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(842, 40, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(843, 40, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(844, 40, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(845, 40, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(846, 40, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(847, 40, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(848, 40, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(849, 40, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(850, 40, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(851, 40, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(852, 40, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(853, 40, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(854, 40, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(855, 40, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(856, 40, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(857, 40, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(858, 40, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(859, 41, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(860, 41, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(861, 41, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(862, 41, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(863, 41, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(864, 41, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(865, 41, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(866, 41, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(867, 41, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(868, 41, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(869, 41, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(870, 41, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(871, 41, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(872, 41, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(873, 41, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(874, 41, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(875, 41, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16');
INSERT INTO `lichlamviec` (`id`, `bac_si_id`, `ngay_lam_viec`, `ca_lam_viec`, `gio_bat_dau`, `gio_ket_thuc`, `phong_kham`, `so_benh_nhan_toi_da`, `ghi_chu`, `trang_thai`, `ngay_tao`) VALUES
(876, 41, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(877, 41, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(878, 41, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(879, 41, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(880, 41, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(881, 42, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(882, 42, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(883, 42, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(884, 42, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(885, 42, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(886, 42, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(887, 42, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(888, 42, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(889, 42, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(890, 42, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(891, 42, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(892, 42, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(893, 42, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(894, 42, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(895, 42, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(896, 42, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(897, 42, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(898, 42, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(899, 42, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(900, 42, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(901, 42, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(902, 42, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(903, 43, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(904, 43, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(905, 43, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(906, 43, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(907, 43, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(908, 43, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(909, 43, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(910, 43, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(911, 43, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(912, 43, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(913, 43, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(914, 43, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(915, 43, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(916, 43, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(917, 43, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(918, 43, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(919, 43, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(920, 43, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(921, 43, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(922, 43, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(923, 43, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(924, 43, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(925, 44, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(926, 44, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(927, 44, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(928, 44, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(929, 44, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(930, 44, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(931, 44, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(932, 44, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(933, 44, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(934, 44, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(935, 44, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(936, 44, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(937, 44, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(938, 44, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(939, 44, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(940, 44, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(941, 44, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(942, 44, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(943, 44, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(944, 44, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(945, 44, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(946, 44, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(947, 45, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(948, 45, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(949, 45, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(950, 45, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(951, 45, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(952, 45, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(953, 45, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(954, 45, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(955, 45, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(956, 45, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(957, 45, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(958, 45, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(959, 45, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(960, 45, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(961, 45, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(962, 45, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(963, 45, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:16'),
(964, 45, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(965, 45, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(966, 45, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(967, 45, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(968, 45, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(969, 46, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(970, 46, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(971, 46, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(972, 46, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(973, 46, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(974, 46, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(975, 46, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(976, 46, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(977, 46, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(978, 46, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(979, 46, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(980, 46, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(981, 46, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(982, 46, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(983, 46, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(984, 46, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(985, 46, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(986, 46, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(987, 46, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(988, 46, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(989, 46, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(990, 46, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(991, 47, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(992, 47, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(993, 47, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(994, 47, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(995, 47, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(996, 47, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(997, 47, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(998, 47, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(999, 47, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1000, 47, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1001, 47, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1002, 47, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1003, 47, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1004, 47, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1005, 47, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1006, 47, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1007, 47, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1008, 47, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1009, 47, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1010, 47, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1011, 47, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1012, 47, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1013, 48, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1014, 48, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1015, 48, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1016, 48, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1017, 48, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1018, 48, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1019, 48, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1020, 48, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1021, 48, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1022, 48, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1023, 48, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1024, 48, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1025, 48, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1026, 48, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1027, 48, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1028, 48, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1029, 48, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1030, 48, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1031, 48, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1032, 48, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1033, 48, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1034, 48, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1035, 49, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1036, 49, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1037, 49, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1038, 49, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1039, 49, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1040, 49, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1041, 49, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1042, 49, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1043, 49, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1044, 49, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1045, 49, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1046, 49, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1047, 49, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1048, 49, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1049, 49, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1050, 49, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1051, 49, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1052, 49, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1053, 49, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1054, 49, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1055, 49, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1056, 49, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1057, 50, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1058, 50, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1059, 50, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1060, 50, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1061, 50, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1062, 50, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1063, 50, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1064, 50, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1065, 50, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1066, 50, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1067, 50, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1068, 50, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1069, 50, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1070, 50, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1071, 50, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1072, 50, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1073, 50, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1074, 50, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1075, 50, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1076, 50, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1077, 50, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1078, 50, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1079, 51, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1080, 51, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1081, 51, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1082, 51, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1083, 51, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1084, 51, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1085, 51, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1086, 51, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1087, 51, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1088, 51, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1089, 51, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1090, 51, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1091, 51, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1092, 51, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1093, 51, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1094, 51, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1095, 51, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1096, 51, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1097, 51, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1098, 51, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1099, 51, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1100, 51, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1101, 52, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1102, 52, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1103, 52, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1104, 52, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1105, 52, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1106, 52, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1107, 52, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1108, 52, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1109, 52, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1110, 52, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1111, 52, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1112, 52, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1113, 52, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1114, 52, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1115, 52, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1116, 52, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1117, 52, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1118, 52, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1119, 52, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1120, 52, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1121, 52, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1122, 52, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1123, 53, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1124, 53, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1125, 53, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1126, 53, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1127, 53, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1128, 53, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1129, 53, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1130, 53, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1131, 53, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1132, 53, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1133, 53, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1134, 53, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1135, 53, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1136, 53, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1137, 53, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1138, 53, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1139, 53, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1140, 53, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1141, 53, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1142, 53, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1143, 53, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1144, 53, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1145, 54, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1146, 54, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1147, 54, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1148, 54, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1149, 54, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1150, 54, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1151, 54, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1152, 54, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1153, 54, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1154, 54, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1155, 54, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1156, 54, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1157, 54, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1158, 54, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1159, 54, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1160, 54, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1161, 54, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1162, 54, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1163, 54, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1164, 54, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1165, 54, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1166, 54, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1167, 55, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:17'),
(1168, 55, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1169, 55, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1170, 55, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1171, 55, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1172, 55, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1173, 55, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1174, 55, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1175, 55, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1176, 55, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1177, 55, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1178, 55, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1179, 55, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1180, 55, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1181, 55, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1182, 55, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1183, 55, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1184, 55, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1185, 55, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1186, 55, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1187, 55, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1188, 55, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1189, 56, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1190, 56, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1191, 56, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1192, 56, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1193, 56, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1194, 56, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1195, 56, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1196, 56, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1197, 56, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1198, 56, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1199, 56, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1200, 56, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1201, 56, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1202, 56, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1203, 56, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1204, 56, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1205, 56, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1206, 56, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1207, 56, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1208, 56, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1209, 56, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1210, 56, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1211, 57, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1212, 57, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1213, 57, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1214, 57, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1215, 57, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1216, 57, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1217, 57, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1218, 57, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1219, 57, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1220, 57, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1221, 57, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1222, 57, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1223, 57, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1224, 57, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1225, 57, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1226, 57, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1227, 57, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1228, 57, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1229, 57, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1230, 57, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1231, 57, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1232, 57, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1233, 58, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1234, 58, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1235, 58, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1236, 58, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1237, 58, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1238, 58, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1239, 58, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1240, 58, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1241, 58, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1242, 58, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1243, 58, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1244, 58, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1245, 58, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1246, 58, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1247, 58, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1248, 58, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1249, 58, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1250, 58, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1251, 58, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1252, 58, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1253, 58, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1254, 58, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1255, 59, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1256, 59, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1257, 59, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1258, 59, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1259, 59, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1260, 59, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1261, 59, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1262, 59, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1263, 59, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1264, 59, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1265, 59, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1266, 59, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1267, 59, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1268, 59, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1269, 59, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1270, 59, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1271, 59, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1272, 59, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1273, 59, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1274, 59, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1275, 59, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1276, 59, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1277, 60, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1278, 60, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1279, 60, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1280, 60, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1281, 60, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1282, 60, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1283, 60, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1284, 60, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1285, 60, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1286, 60, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1287, 60, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1288, 60, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1289, 60, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1290, 60, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1291, 60, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1292, 60, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1293, 60, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1294, 60, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1295, 60, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1296, 60, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1297, 60, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1298, 60, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1299, 61, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1300, 61, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1301, 61, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1302, 61, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1303, 61, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1304, 61, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1305, 61, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1306, 61, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1307, 61, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1308, 61, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1309, 61, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18');
INSERT INTO `lichlamviec` (`id`, `bac_si_id`, `ngay_lam_viec`, `ca_lam_viec`, `gio_bat_dau`, `gio_ket_thuc`, `phong_kham`, `so_benh_nhan_toi_da`, `ghi_chu`, `trang_thai`, `ngay_tao`) VALUES
(1310, 61, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1311, 61, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1312, 61, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1313, 61, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1314, 61, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1315, 61, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1316, 61, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1317, 61, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1318, 61, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1319, 61, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1320, 61, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1321, 62, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1322, 62, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1323, 62, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1324, 62, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1325, 62, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1326, 62, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1327, 62, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1328, 62, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1329, 62, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1330, 62, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1331, 62, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1332, 62, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1333, 62, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1334, 62, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1335, 62, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1336, 62, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1337, 62, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1338, 62, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1339, 62, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1340, 62, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1341, 62, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1342, 62, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1343, 63, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1344, 63, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1345, 63, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1346, 63, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1347, 63, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1348, 63, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1349, 63, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1350, 63, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1351, 63, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1352, 63, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1353, 63, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1354, 63, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1355, 63, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1356, 63, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1357, 63, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1358, 63, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1359, 63, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1360, 63, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1361, 63, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1362, 63, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1363, 63, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1364, 63, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1365, 64, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1366, 64, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1367, 64, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1368, 64, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1369, 64, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1370, 64, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1371, 64, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1372, 64, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1373, 64, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:18'),
(1374, 64, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1375, 64, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1376, 64, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1377, 64, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1378, 64, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1379, 64, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1380, 64, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1381, 64, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1382, 64, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1383, 64, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1384, 64, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1385, 64, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1386, 64, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1387, 65, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1388, 65, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1389, 65, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1390, 65, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1391, 65, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1392, 65, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1393, 65, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1394, 65, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1395, 65, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1396, 65, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1397, 65, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1398, 65, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1399, 65, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1400, 65, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1401, 65, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1402, 65, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1403, 65, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1404, 65, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1405, 65, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1406, 65, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1407, 65, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1408, 65, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1409, 66, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1410, 66, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1411, 66, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1412, 66, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1413, 66, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1414, 66, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1415, 66, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1416, 66, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1417, 66, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1418, 66, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1419, 66, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1420, 66, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1421, 66, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1422, 66, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1423, 66, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1424, 66, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1425, 66, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1426, 66, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1427, 66, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1428, 66, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1429, 66, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1430, 66, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1431, 67, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1432, 67, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1433, 67, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1434, 67, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1435, 67, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1436, 67, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1437, 67, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1438, 67, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1439, 67, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1440, 67, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1441, 67, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1442, 67, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1443, 67, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1444, 67, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1445, 67, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1446, 67, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1447, 67, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1448, 67, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1449, 67, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1450, 67, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1451, 67, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1452, 67, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1453, 68, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1454, 68, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1455, 68, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1456, 68, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1457, 68, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1458, 68, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1459, 68, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1460, 68, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1461, 68, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1462, 68, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1463, 68, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1464, 68, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1465, 68, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1466, 68, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1467, 68, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1468, 68, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1469, 68, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1470, 68, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1471, 68, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1472, 68, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1473, 68, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1474, 68, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1475, 69, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1476, 69, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1477, 69, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1478, 69, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1479, 69, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1480, 69, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1481, 69, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1482, 69, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1483, 69, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1484, 69, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1485, 69, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1486, 69, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1487, 69, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1488, 69, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1489, 69, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1490, 69, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1491, 69, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1492, 69, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1493, 69, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1494, 69, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1495, 69, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1496, 69, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1497, 70, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1498, 70, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1499, 70, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1500, 70, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1501, 70, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1502, 70, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1503, 70, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1504, 70, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1505, 70, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1506, 70, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1507, 70, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1508, 70, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1509, 70, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1510, 70, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1511, 70, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1512, 70, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1513, 70, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1514, 70, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1515, 70, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1516, 70, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1517, 70, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1518, 70, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1519, 71, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1520, 71, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1521, 71, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1522, 71, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1523, 71, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1524, 71, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1525, 71, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1526, 71, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1527, 71, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1528, 71, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1529, 71, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1530, 71, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1531, 71, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:19'),
(1532, 71, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1533, 71, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1534, 71, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1535, 71, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1536, 71, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1537, 71, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1538, 71, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1539, 71, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1540, 71, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1541, 72, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1542, 72, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1543, 72, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1544, 72, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1545, 72, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1546, 72, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1547, 72, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1548, 72, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1549, 72, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1550, 72, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1551, 72, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1552, 72, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1553, 72, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1554, 72, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1555, 72, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1556, 72, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1557, 72, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1558, 72, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1559, 72, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1560, 72, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1561, 72, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1562, 72, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1563, 73, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1564, 73, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1565, 73, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1566, 73, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1567, 73, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1568, 73, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1569, 73, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1570, 73, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1571, 73, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1572, 73, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1573, 73, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1574, 73, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1575, 73, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1576, 73, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1577, 73, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1578, 73, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1579, 73, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1580, 73, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1581, 73, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1582, 73, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1583, 73, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1584, 73, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1585, 74, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1586, 74, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1587, 74, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1588, 74, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1589, 74, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1590, 74, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1591, 74, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1592, 74, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1593, 74, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1594, 74, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1595, 74, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1596, 74, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1597, 74, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1598, 74, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1599, 74, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1600, 74, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1601, 74, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1602, 74, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1603, 74, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1604, 74, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1605, 74, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1606, 74, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1607, 75, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1608, 75, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1609, 75, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1610, 75, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1611, 75, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1612, 75, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1613, 75, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1614, 75, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1615, 75, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1616, 75, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1617, 75, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1618, 75, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1619, 75, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1620, 75, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1621, 75, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1622, 75, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1623, 75, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1624, 75, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1625, 75, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1626, 75, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1627, 75, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1628, 75, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1629, 76, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1630, 76, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1631, 76, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1632, 76, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1633, 76, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1634, 76, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1635, 76, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1636, 76, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1637, 76, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1638, 76, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1639, 76, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1640, 76, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1641, 76, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1642, 76, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1643, 76, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1644, 76, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1645, 76, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1646, 76, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1647, 76, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1648, 76, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1649, 76, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1650, 76, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1651, 77, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1652, 77, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1653, 77, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1654, 77, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1655, 77, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1656, 77, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1657, 77, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1658, 77, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1659, 77, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1660, 77, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1661, 77, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1662, 77, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1663, 77, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1664, 77, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1665, 77, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1666, 77, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1667, 77, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1668, 77, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1669, 77, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1670, 77, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1671, 77, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1672, 77, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1673, 78, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1674, 78, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1675, 78, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1676, 78, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1677, 78, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1678, 78, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1679, 78, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1680, 78, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1681, 78, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1682, 78, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1683, 78, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1684, 78, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1685, 78, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1686, 78, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1687, 78, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1688, 78, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1689, 78, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1690, 78, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1691, 78, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1692, 78, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1693, 78, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1694, 78, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1695, 79, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1696, 79, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1697, 79, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1698, 79, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1699, 79, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1700, 79, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1701, 79, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1702, 79, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1703, 79, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1704, 79, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1705, 79, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1706, 79, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1707, 79, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1708, 79, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1709, 79, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1710, 79, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1711, 79, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1712, 79, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1713, 79, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1714, 79, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1715, 79, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1716, 79, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1717, 80, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1718, 80, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1719, 80, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1720, 80, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1721, 80, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1722, 80, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:20'),
(1723, 80, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1724, 80, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1725, 80, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1726, 80, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1727, 80, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1728, 80, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1729, 80, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1730, 80, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1731, 80, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1732, 80, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1733, 80, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1734, 80, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1735, 80, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1736, 80, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1737, 80, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1738, 80, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1739, 81, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1740, 81, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1741, 81, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1742, 81, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21');
INSERT INTO `lichlamviec` (`id`, `bac_si_id`, `ngay_lam_viec`, `ca_lam_viec`, `gio_bat_dau`, `gio_ket_thuc`, `phong_kham`, `so_benh_nhan_toi_da`, `ghi_chu`, `trang_thai`, `ngay_tao`) VALUES
(1743, 81, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1744, 81, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1745, 81, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1746, 81, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1747, 81, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1748, 81, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1749, 81, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1750, 81, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1751, 81, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1752, 81, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1753, 81, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1754, 81, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1755, 81, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1756, 81, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1757, 81, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1758, 81, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1759, 81, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1760, 81, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1761, 82, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1762, 82, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1763, 82, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1764, 82, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1765, 82, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1766, 82, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1767, 82, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1768, 82, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1769, 82, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1770, 82, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1771, 82, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1772, 82, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1773, 82, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1774, 82, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1775, 82, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1776, 82, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1777, 82, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1778, 82, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1779, 82, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1780, 82, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1781, 82, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1782, 82, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1783, 83, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1784, 83, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1785, 83, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1786, 83, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1787, 83, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1788, 83, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1789, 83, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1790, 83, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1791, 83, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1792, 83, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1793, 83, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1794, 83, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1795, 83, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1796, 83, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1797, 83, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1798, 83, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1799, 83, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1800, 83, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1801, 83, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1802, 83, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1803, 83, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1804, 83, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1805, 84, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1806, 84, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1807, 84, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1808, 84, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1809, 84, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1810, 84, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1811, 84, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1812, 84, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1813, 84, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1814, 84, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1815, 84, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1816, 84, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1817, 84, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1818, 84, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1819, 84, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1820, 84, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1821, 84, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1822, 84, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1823, 84, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1824, 84, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1825, 84, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1826, 84, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1827, 85, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1828, 85, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1829, 85, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1830, 85, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1831, 85, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1832, 85, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1833, 85, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1834, 85, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1835, 85, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1836, 85, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1837, 85, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1838, 85, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1839, 85, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1840, 85, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1841, 85, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1842, 85, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1843, 85, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1844, 85, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1845, 85, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1846, 85, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1847, 85, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1848, 85, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1849, 86, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1850, 86, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1851, 86, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1852, 86, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1853, 86, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1854, 86, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1855, 86, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1856, 86, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1857, 86, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1858, 86, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1859, 86, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1860, 86, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1861, 86, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1862, 86, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1863, 86, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1864, 86, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1865, 86, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1866, 86, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1867, 86, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1868, 86, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1869, 86, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1870, 86, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1871, 87, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1872, 87, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1873, 87, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1874, 87, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1875, 87, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1876, 87, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1877, 87, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1878, 87, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1879, 87, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1880, 87, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1881, 87, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1882, 87, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1883, 87, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1884, 87, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1885, 87, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1886, 87, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1887, 87, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1888, 87, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1889, 87, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1890, 87, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1891, 87, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1892, 87, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1893, 88, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1894, 88, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1895, 88, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1896, 88, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1897, 88, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1898, 88, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1899, 88, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1900, 88, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1901, 88, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1902, 88, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1903, 88, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1904, 88, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1905, 88, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1906, 88, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1907, 88, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1908, 88, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1909, 88, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1910, 88, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:21'),
(1911, 88, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1912, 88, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1913, 88, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1914, 88, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1915, 89, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1916, 89, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1917, 89, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1918, 89, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1919, 89, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1920, 89, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1921, 89, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1922, 89, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1923, 89, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1924, 89, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1925, 89, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1926, 89, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1927, 89, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1928, 89, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1929, 89, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1930, 89, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1931, 89, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1932, 89, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1933, 89, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1934, 89, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1935, 89, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1936, 89, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1937, 90, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1938, 90, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1939, 90, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1940, 90, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1941, 90, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1942, 90, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1943, 90, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1944, 90, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1945, 90, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1946, 90, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1947, 90, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1948, 90, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1949, 90, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1950, 90, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1951, 90, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1952, 90, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1953, 90, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1954, 90, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1955, 90, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1956, 90, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1957, 90, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1958, 90, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1959, 91, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1960, 91, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1961, 91, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1962, 91, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1963, 91, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1964, 91, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1965, 91, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1966, 91, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1967, 91, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1968, 91, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1969, 91, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1970, 91, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1971, 91, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1972, 91, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1973, 91, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1974, 91, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1975, 91, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1976, 91, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1977, 91, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1978, 91, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1979, 91, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1980, 91, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1981, 92, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1982, 92, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1983, 92, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1984, 92, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1985, 92, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1986, 92, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1987, 92, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1988, 92, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1989, 92, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1990, 92, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1991, 92, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1992, 92, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1993, 92, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1994, 92, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1995, 92, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1996, 92, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1997, 92, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1998, 92, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(1999, 92, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2000, 92, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2001, 92, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2002, 92, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2003, 93, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2004, 93, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2005, 93, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2006, 93, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2007, 93, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2008, 93, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2009, 93, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2010, 93, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2011, 93, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2012, 93, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2013, 93, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2014, 93, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2015, 93, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2016, 93, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2017, 93, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2018, 93, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2019, 93, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2020, 93, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2021, 93, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2022, 93, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2023, 93, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2024, 93, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2025, 94, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2026, 94, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2027, 94, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2028, 94, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2029, 94, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2030, 94, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2031, 94, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2032, 94, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2033, 94, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2034, 94, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2035, 94, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2036, 94, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2037, 94, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2038, 94, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2039, 94, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2040, 94, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2041, 94, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2042, 94, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2043, 94, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2044, 94, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2045, 94, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2046, 94, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2047, 95, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2048, 95, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2049, 95, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2050, 95, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2051, 95, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2052, 95, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2053, 95, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2054, 95, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2055, 95, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2056, 95, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2057, 95, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2058, 95, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2059, 95, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2060, 95, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2061, 95, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2062, 95, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2063, 95, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2064, 95, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2065, 95, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2066, 95, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2067, 95, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2068, 95, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2069, 96, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2070, 96, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2071, 96, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2072, 96, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2073, 96, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2074, 96, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2075, 96, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2076, 96, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2077, 96, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2078, 96, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2079, 96, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2080, 96, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2081, 96, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2082, 96, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2083, 96, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2084, 96, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2085, 96, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2086, 96, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2087, 96, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2088, 96, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2089, 96, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2090, 96, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2091, 97, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2092, 97, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2093, 97, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2094, 97, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2095, 97, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2096, 97, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2097, 97, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2098, 97, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2099, 97, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2100, 97, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2101, 97, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2102, 97, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2103, 97, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2104, 97, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2105, 97, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2106, 97, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2107, 97, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2108, 97, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:22'),
(2109, 97, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2110, 97, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2111, 97, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2112, 97, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2113, 98, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2114, 98, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2115, 98, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2116, 98, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2117, 98, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2118, 98, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2119, 98, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2120, 98, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2121, 98, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2122, 98, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2123, 98, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2124, 98, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2125, 98, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2126, 98, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2127, 98, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2128, 98, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2129, 98, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2130, 98, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2131, 98, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2132, 98, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2133, 98, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2134, 98, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2135, 99, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2136, 99, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2137, 99, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2138, 99, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2139, 99, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2140, 99, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2141, 99, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2142, 99, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2143, 99, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2144, 99, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2145, 99, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2146, 99, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2147, 99, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2148, 99, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2149, 99, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2150, 99, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2151, 99, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2152, 99, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2153, 99, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2154, 99, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2155, 99, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2156, 99, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2157, 100, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2158, 100, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2159, 100, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2160, 100, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2161, 100, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2162, 100, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2163, 100, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2164, 100, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2165, 100, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2166, 100, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2167, 100, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2168, 100, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2169, 100, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2170, 100, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2171, 100, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2172, 100, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2173, 100, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2174, 100, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23');
INSERT INTO `lichlamviec` (`id`, `bac_si_id`, `ngay_lam_viec`, `ca_lam_viec`, `gio_bat_dau`, `gio_ket_thuc`, `phong_kham`, `so_benh_nhan_toi_da`, `ghi_chu`, `trang_thai`, `ngay_tao`) VALUES
(2175, 100, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2176, 100, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2177, 100, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2178, 100, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2179, 101, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2180, 101, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2181, 101, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2182, 101, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2183, 101, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2184, 101, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2185, 101, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2186, 101, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2187, 101, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2188, 101, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2189, 101, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2190, 101, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2191, 101, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2192, 101, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2193, 101, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2194, 101, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2195, 101, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2196, 101, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2197, 101, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2198, 101, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2199, 101, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2200, 101, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2201, 102, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2202, 102, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2203, 102, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2204, 102, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2205, 102, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2206, 102, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2207, 102, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2208, 102, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2209, 102, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2210, 102, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2211, 102, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2212, 102, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2213, 102, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2214, 102, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2215, 102, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2216, 102, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2217, 102, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2218, 102, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2219, 102, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2220, 102, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2221, 102, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2222, 102, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2223, 103, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2224, 103, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2225, 103, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2226, 103, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2227, 103, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2228, 103, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2229, 103, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2230, 103, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2231, 103, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2232, 103, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2233, 103, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2234, 103, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2235, 103, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2236, 103, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2237, 103, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2238, 103, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2239, 103, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2240, 103, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2241, 103, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2242, 103, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2243, 103, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2244, 103, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2245, 104, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2246, 104, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2247, 104, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2248, 104, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2249, 104, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2250, 104, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2251, 104, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2252, 104, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2253, 104, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2254, 104, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2255, 104, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2256, 104, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2257, 104, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2258, 104, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2259, 104, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2260, 104, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2261, 104, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2262, 104, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2263, 104, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2264, 104, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2265, 104, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2266, 104, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2267, 105, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2268, 105, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2269, 105, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2270, 105, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2271, 105, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2272, 105, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2273, 105, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2274, 105, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2275, 105, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2276, 105, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2277, 105, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2278, 105, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2279, 105, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2280, 105, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2281, 105, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2282, 105, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2283, 105, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2284, 105, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2285, 105, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2286, 105, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2287, 105, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2288, 105, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2289, 106, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2290, 106, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2291, 106, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2292, 106, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2293, 106, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2294, 106, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2295, 106, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2296, 106, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2297, 106, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2298, 106, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2299, 106, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2300, 106, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2301, 106, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2302, 106, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2303, 106, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2304, 106, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2305, 106, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2306, 106, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2307, 106, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2308, 106, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2309, 106, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2310, 106, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2311, 107, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2312, 107, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2313, 107, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2314, 107, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2315, 107, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2316, 107, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2317, 107, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2318, 107, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2319, 107, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2320, 107, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2321, 107, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2322, 107, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2323, 107, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:23'),
(2324, 107, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2325, 107, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2326, 107, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2327, 107, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2328, 107, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2329, 107, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2330, 107, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2331, 107, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2332, 107, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2333, 108, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2334, 108, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2335, 108, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2336, 108, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2337, 108, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2338, 108, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2339, 108, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2340, 108, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2341, 108, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2342, 108, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2343, 108, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2344, 108, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2345, 108, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2346, 108, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2347, 108, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2348, 108, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2349, 108, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2350, 108, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2351, 108, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2352, 108, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2353, 108, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2354, 108, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2355, 109, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2356, 109, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2357, 109, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2358, 109, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2359, 109, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2360, 109, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2361, 109, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2362, 109, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2363, 109, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2364, 109, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2365, 109, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2366, 109, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2367, 109, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2368, 109, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2369, 109, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2370, 109, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2371, 109, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2372, 109, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2373, 109, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2374, 109, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2375, 109, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2376, 109, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2377, 110, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2378, 110, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2379, 110, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2380, 110, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2381, 110, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2382, 110, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2383, 110, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2384, 110, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2385, 110, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2386, 110, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2387, 110, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2388, 110, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2389, 110, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2390, 110, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2391, 110, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2392, 110, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2393, 110, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2394, 110, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2395, 110, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2396, 110, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2397, 110, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2398, 110, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2399, 111, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2400, 111, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2401, 111, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2402, 111, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2403, 111, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2404, 111, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2405, 111, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2406, 111, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2407, 111, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2408, 111, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2409, 111, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2410, 111, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2411, 111, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2412, 111, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2413, 111, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2414, 111, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2415, 111, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2416, 111, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2417, 111, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2418, 111, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2419, 111, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2420, 111, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2421, 112, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2422, 112, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2423, 112, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2424, 112, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2425, 112, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2426, 112, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2427, 112, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2428, 112, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2429, 112, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2430, 112, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2431, 112, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2432, 112, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2433, 112, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2434, 112, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2435, 112, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2436, 112, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2437, 112, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2438, 112, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2439, 112, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2440, 112, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2441, 112, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2442, 112, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2443, 113, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2444, 113, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2445, 113, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2446, 113, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2447, 113, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2448, 113, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2449, 113, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2450, 113, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2451, 113, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2452, 113, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2453, 113, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2454, 113, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2455, 113, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2456, 113, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2457, 113, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2458, 113, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2459, 113, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2460, 113, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2461, 113, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2462, 113, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2463, 113, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2464, 113, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2465, 114, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2466, 114, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2467, 114, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2468, 114, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2469, 114, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2470, 114, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2471, 114, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2472, 114, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2473, 114, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2474, 114, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2475, 114, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2476, 114, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2477, 114, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2478, 114, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2479, 114, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2480, 114, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2481, 114, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2482, 114, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2483, 114, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2484, 114, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2485, 114, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2486, 114, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2487, 115, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2488, 115, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2489, 115, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2490, 115, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2491, 115, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2492, 115, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2493, 115, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2494, 115, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2495, 115, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2496, 115, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2497, 115, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2498, 115, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2499, 115, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2500, 115, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2501, 115, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:24'),
(2502, 115, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2503, 115, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2504, 115, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2505, 115, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2506, 115, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2507, 115, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2508, 115, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2509, 116, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2510, 116, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2511, 116, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2512, 116, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2513, 116, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2514, 116, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2515, 116, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2516, 116, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2517, 116, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2518, 116, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2519, 116, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2520, 116, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2521, 116, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2522, 116, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2523, 116, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2524, 116, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2525, 116, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2526, 116, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2527, 116, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2528, 116, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2529, 116, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2530, 116, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2531, 117, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2532, 117, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2533, 117, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2534, 117, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2535, 117, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2536, 117, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2537, 117, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2538, 117, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2539, 117, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2540, 117, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2541, 117, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2542, 117, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2543, 117, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2544, 117, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2545, 117, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2546, 117, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2547, 117, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2548, 117, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2549, 117, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2550, 117, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2551, 117, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2552, 117, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2553, 118, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2554, 118, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2555, 118, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2556, 118, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2557, 118, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2558, 118, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2559, 118, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2560, 118, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2561, 118, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2562, 118, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2563, 118, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2564, 118, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2565, 118, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2566, 118, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2567, 118, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2568, 118, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2569, 118, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2570, 118, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2571, 118, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2572, 118, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2573, 118, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2574, 118, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2575, 119, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2576, 119, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2577, 119, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2578, 119, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2579, 119, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2580, 119, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2581, 119, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2582, 119, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2583, 119, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2584, 119, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2585, 119, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2586, 119, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2587, 119, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2588, 119, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2589, 119, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2590, 119, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2591, 119, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2592, 119, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2593, 119, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2594, 119, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2595, 119, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2596, 119, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2597, 120, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2598, 120, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2599, 120, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2600, 120, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2601, 120, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2602, 120, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2603, 120, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25');
INSERT INTO `lichlamviec` (`id`, `bac_si_id`, `ngay_lam_viec`, `ca_lam_viec`, `gio_bat_dau`, `gio_ket_thuc`, `phong_kham`, `so_benh_nhan_toi_da`, `ghi_chu`, `trang_thai`, `ngay_tao`) VALUES
(2604, 120, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2605, 120, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2606, 120, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2607, 120, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2608, 120, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2609, 120, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2610, 120, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2611, 120, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2612, 120, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2613, 120, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2614, 120, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2615, 120, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2616, 120, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2617, 120, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2618, 120, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2619, 121, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2620, 121, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2621, 121, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2622, 121, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2623, 121, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2624, 121, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2625, 121, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2626, 121, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2627, 121, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2628, 121, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2629, 121, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2630, 121, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2631, 121, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2632, 121, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2633, 121, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2634, 121, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2635, 121, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2636, 121, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2637, 121, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2638, 121, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2639, 121, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2640, 121, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2641, 122, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2642, 122, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2643, 122, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2644, 122, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2645, 122, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2646, 122, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2647, 122, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2648, 122, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2649, 122, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2650, 122, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2651, 122, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2652, 122, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2653, 122, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2654, 122, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2655, 122, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2656, 122, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2657, 122, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2658, 122, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2659, 122, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2660, 122, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2661, 122, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2662, 122, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2663, 123, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2664, 123, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2665, 123, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2666, 123, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2667, 123, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2668, 123, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2669, 123, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2670, 123, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2671, 123, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2672, 123, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:25'),
(2673, 123, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2674, 123, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2675, 123, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2676, 123, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2677, 123, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2678, 123, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2679, 123, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2680, 123, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2681, 123, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2682, 123, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2683, 123, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2684, 123, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2685, 124, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2686, 124, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2687, 124, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2688, 124, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2689, 124, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2690, 124, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2691, 124, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2692, 124, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2693, 124, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2694, 124, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2695, 124, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2696, 124, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2697, 124, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2698, 124, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2699, 124, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2700, 124, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2701, 124, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2702, 124, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2703, 124, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2704, 124, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2705, 124, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2706, 124, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2707, 125, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2708, 125, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2709, 125, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2710, 125, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2711, 125, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2712, 125, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2713, 125, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2714, 125, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2715, 125, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2716, 125, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2717, 125, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2718, 125, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2719, 125, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2720, 125, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2721, 125, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2722, 125, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2723, 125, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2724, 125, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2725, 125, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2726, 125, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2727, 125, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2728, 125, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2729, 126, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2730, 126, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2731, 126, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2732, 126, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2733, 126, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2734, 126, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2735, 126, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2736, 126, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2737, 126, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2738, 126, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2739, 126, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2740, 126, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2741, 126, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2742, 126, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2743, 126, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2744, 126, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2745, 126, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2746, 126, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2747, 126, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2748, 126, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2749, 126, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2750, 126, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2751, 127, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2752, 127, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2753, 127, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2754, 127, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2755, 127, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2756, 127, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2757, 127, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2758, 127, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2759, 127, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2760, 127, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2761, 127, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2762, 127, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2763, 127, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2764, 127, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2765, 127, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2766, 127, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2767, 127, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2768, 127, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2769, 127, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2770, 127, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2771, 127, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2772, 127, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2773, 128, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2774, 128, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2775, 128, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2776, 128, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2777, 128, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2778, 128, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2779, 128, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2780, 128, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2781, 128, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2782, 128, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2783, 128, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2784, 128, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2785, 128, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2786, 128, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2787, 128, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2788, 128, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2789, 128, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2790, 128, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2791, 128, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2792, 128, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2793, 128, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2794, 128, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2795, 129, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2796, 129, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2797, 129, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2798, 129, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2799, 129, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2800, 129, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2801, 129, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2802, 129, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2803, 129, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2804, 129, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2805, 129, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2806, 129, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2807, 129, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2808, 129, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2809, 129, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2810, 129, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2811, 129, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2812, 129, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2813, 129, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2814, 129, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2815, 129, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2816, 129, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2817, 130, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2818, 130, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2819, 130, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2820, 130, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2821, 130, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2822, 130, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2823, 130, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2824, 130, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2825, 130, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2826, 130, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2827, 130, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2828, 130, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2829, 130, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2830, 130, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2831, 130, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2832, 130, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2833, 130, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2834, 130, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2835, 130, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2836, 130, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2837, 130, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2838, 130, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2839, 131, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2840, 131, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2841, 131, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2842, 131, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2843, 131, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2844, 131, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2845, 131, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2846, 131, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2847, 131, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2848, 131, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2849, 131, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2850, 131, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2851, 131, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2852, 131, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2853, 131, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2854, 131, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2855, 131, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2856, 131, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2857, 131, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2858, 131, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2859, 131, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2860, 131, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2861, 132, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2862, 132, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2863, 132, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2864, 132, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2865, 132, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2866, 132, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2867, 132, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2868, 132, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2869, 132, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2870, 132, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2871, 132, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2872, 132, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2873, 132, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2874, 132, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2875, 132, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2876, 132, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2877, 132, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2878, 132, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2879, 132, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2880, 132, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2881, 132, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2882, 132, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2883, 133, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2884, 133, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2885, 133, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2886, 133, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2887, 133, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2888, 133, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2889, 133, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2890, 133, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2891, 133, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2892, 133, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2893, 133, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:26'),
(2894, 133, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2895, 133, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2896, 133, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2897, 133, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2898, 133, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2899, 133, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2900, 133, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2901, 133, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2902, 133, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2903, 133, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2904, 133, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2905, 134, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2906, 134, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2907, 134, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2908, 134, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2909, 134, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2910, 134, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2911, 134, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2912, 134, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2913, 134, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2914, 134, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2915, 134, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2916, 134, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2917, 134, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2918, 134, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2919, 134, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2920, 134, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2921, 134, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2922, 134, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2923, 134, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2924, 134, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2925, 134, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2926, 134, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2927, 135, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2928, 135, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2929, 135, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2930, 135, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2931, 135, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2932, 135, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2933, 135, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2934, 135, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2935, 135, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2936, 135, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2937, 135, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2938, 135, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2939, 135, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2940, 135, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2941, 135, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2942, 135, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2943, 135, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2944, 135, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2945, 135, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2946, 135, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2947, 135, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2948, 135, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2949, 136, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2950, 136, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2951, 136, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2952, 136, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2953, 136, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2954, 136, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2955, 136, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2956, 136, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2957, 136, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2958, 136, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2959, 136, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2960, 136, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2961, 136, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2962, 136, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2963, 136, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2964, 136, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2965, 136, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2966, 136, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2967, 136, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2968, 136, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2969, 136, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2970, 136, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2971, 137, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2972, 137, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2973, 137, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2974, 137, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2975, 137, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2976, 137, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2977, 137, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2978, 137, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2979, 137, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2980, 137, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2981, 137, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2982, 137, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2983, 137, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2984, 137, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2985, 137, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2986, 137, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2987, 137, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2988, 137, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2989, 137, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2990, 137, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2991, 137, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2992, 137, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2993, 138, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2994, 138, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2995, 138, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2996, 138, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2997, 138, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2998, 138, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(2999, 138, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3000, 138, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3001, 138, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3002, 138, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3003, 138, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3004, 138, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3005, 138, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3006, 138, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3007, 138, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3008, 138, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3009, 138, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3010, 138, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3011, 138, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3012, 138, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3013, 138, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3014, 138, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3015, 139, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3016, 139, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3017, 139, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3018, 139, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3019, 139, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3020, 139, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3021, 139, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3022, 139, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3023, 139, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3024, 139, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3025, 139, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3026, 139, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3027, 139, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3028, 139, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3029, 139, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3030, 139, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3031, 139, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3032, 139, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27');
INSERT INTO `lichlamviec` (`id`, `bac_si_id`, `ngay_lam_viec`, `ca_lam_viec`, `gio_bat_dau`, `gio_ket_thuc`, `phong_kham`, `so_benh_nhan_toi_da`, `ghi_chu`, `trang_thai`, `ngay_tao`) VALUES
(3033, 139, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3034, 139, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3035, 139, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3036, 139, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3037, 140, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3038, 140, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3039, 140, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3040, 140, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3041, 140, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3042, 140, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3043, 140, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3044, 140, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3045, 140, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3046, 140, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3047, 140, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3048, 140, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3049, 140, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3050, 140, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3051, 140, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3052, 140, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3053, 140, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3054, 140, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3055, 140, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3056, 140, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3057, 140, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3058, 140, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3059, 141, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3060, 141, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3061, 141, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3062, 141, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3063, 141, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3064, 141, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3065, 141, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3066, 141, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3067, 141, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3068, 141, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3069, 141, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3070, 141, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3071, 141, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3072, 141, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3073, 141, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3074, 141, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3075, 141, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3076, 141, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3077, 141, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3078, 141, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3079, 141, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3080, 141, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3081, 142, '2025-11-10', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3082, 142, '2025-11-11', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3083, 142, '2025-11-12', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3084, 142, '2025-11-13', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3085, 142, '2025-11-14', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3086, 142, '2025-11-17', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3087, 142, '2025-11-18', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3088, 142, '2025-11-19', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3089, 142, '2025-11-20', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3090, 142, '2025-11-21', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3091, 142, '2025-11-24', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3092, 142, '2025-11-25', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3093, 142, '2025-11-26', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3094, 142, '2025-11-27', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3095, 142, '2025-11-28', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:27'),
(3096, 142, '2025-12-01', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:28'),
(3097, 142, '2025-12-02', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:28'),
(3098, 142, '2025-12-03', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:28'),
(3099, 142, '2025-12-04', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:28'),
(3100, 142, '2025-12-05', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:28'),
(3101, 142, '2025-12-08', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:28'),
(3102, 142, '2025-12-09', 'Cả ngày', '08:00:00', '17:00:00', NULL, 20, NULL, 'Đang làm việc', '2025-11-09 07:03:28');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `lichsu`
--

CREATE TABLE `lichsu` (
  `id` int(11) NOT NULL,
  `nguoi_dung_id` int(11) DEFAULT NULL,
  `hanh_dong` varchar(100) NOT NULL,
  `bang` varchar(50) DEFAULT NULL,
  `ban_ghi_id` int(11) DEFAULT NULL,
  `du_lieu_cu` text DEFAULT NULL COMMENT 'JSON data',
  `du_lieu_moi` text DEFAULT NULL COMMENT 'JSON data',
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` varchar(255) DEFAULT NULL,
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `lich_kham_tu_dong`
--

CREATE TABLE `lich_kham_tu_dong` (
  `id` int(11) NOT NULL,
  `kham_dinh_ky_id` int(11) NOT NULL,
  `ngay_kham_du_kien` date NOT NULL COMMENT 'Ngày dự kiến khám',
  `lan_kham_thu` int(11) NOT NULL COMMENT 'Lần khám thứ mấy trong chương trình',
  `trang_thai` enum('Chưa đặt lịch','Đã nhắc nhở','Đã đặt lịch','Đã khám','Đã bỏ qua','Quá hạn') DEFAULT 'Chưa đặt lịch',
  `dat_lich_id` int(11) DEFAULT NULL,
  `da_gui_thong_bao` tinyint(1) DEFAULT 0,
  `ngay_gui_thong_bao` timestamp NULL DEFAULT NULL,
  `da_gui_email` tinyint(1) DEFAULT 0,
  `ngay_gui_email` timestamp NULL DEFAULT NULL,
  `ghi_chu` text DEFAULT NULL,
  `ly_do_bo_qua` text DEFAULT NULL COMMENT 'Lý do bỏ qua lần khám này',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Lịch khám tự động được tạo theo chu kỳ';

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `lich_su_kham_dinh_ky`
--

CREATE TABLE `lich_su_kham_dinh_ky` (
  `id` int(11) NOT NULL,
  `kham_dinh_ky_id` int(11) NOT NULL,
  `dat_lich_id` int(11) NOT NULL COMMENT 'ID lịch khám trong bảng datlich',
  `lich_kham_tu_dong_id` int(11) DEFAULT NULL,
  `chi_so_suc_khoe_id` int(11) DEFAULT NULL,
  `ngay_kham` date NOT NULL,
  `ket_qua` text DEFAULT NULL,
  `ghi_chu` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Lịch sử khám định kỳ';

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `lich_su_thay_doi_chuong_trinh`
--

CREATE TABLE `lich_su_thay_doi_chuong_trinh` (
  `id` int(11) NOT NULL,
  `kham_dinh_ky_id` int(11) NOT NULL,
  `nguoi_thuc_hien_id` int(11) DEFAULT NULL COMMENT 'ID người dùng thực hiện',
  `nguoi_thuc_hien_vai_tro` varchar(50) DEFAULT NULL COMMENT 'Vai trò: Bệnh nhân, Bác sĩ, Admin',
  `hanh_dong` enum('Tạo mới','Cập nhật thông tin','Thay đổi chu kỳ','Tạm dừng','Kích hoạt lại','Hủy','Hoàn thành') NOT NULL,
  `du_lieu_cu` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Dữ liệu trước khi thay đổi' CHECK (json_valid(`du_lieu_cu`)),
  `du_lieu_moi` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Dữ liệu sau khi thay đổi' CHECK (json_valid(`du_lieu_moi`)),
  `mo_ta` text DEFAULT NULL,
  `ly_do` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Lịch sử thay đổi của chương trình khám định kỳ';

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `ngay_nghi`
--

CREATE TABLE `ngay_nghi` (
  `id` int(11) NOT NULL,
  `ngay_nghi` date NOT NULL,
  `ten_ngay_le` varchar(200) NOT NULL,
  `loai` enum('Lễ quốc gia','Tết','Nghỉ bệnh viện') DEFAULT 'Lễ quốc gia',
  `ghi_chu` varchar(500) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `ngay_nghi`
--

INSERT INTO `ngay_nghi` (`id`, `ngay_nghi`, `ten_ngay_le`, `loai`, `ghi_chu`, `created_at`, `updated_at`) VALUES
(1, '2025-01-01', 'Tết Dương Lịch', 'Lễ quốc gia', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(2, '2025-01-28', 'Tết Nguyên Đán (29 Tết)', 'Tết', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(3, '2025-01-29', 'Tết Nguyên Đán (30 Tết)', 'Tết', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(4, '2025-01-30', 'Tết Nguyên Đán (Mùng 1)', 'Tết', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(5, '2025-01-31', 'Tết Nguyên Đán (Mùng 2)', 'Tết', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(6, '2025-02-01', 'Tết Nguyên Đán (Mùng 3)', 'Tết', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(7, '2025-02-02', 'Tết Nguyên Đán (Mùng 4)', 'Tết', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(8, '2025-02-03', 'Tết Nguyên Đán (Mùng 5)', 'Tết', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(9, '2025-04-10', 'Giỗ Tổ Hùng Vương (10/3 ÂL)', 'Lễ quốc gia', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(10, '2025-04-30', 'Ngày Giải Phóng Miền Nam', 'Lễ quốc gia', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(11, '2025-05-01', 'Quốc Tế Lao Động', 'Lễ quốc gia', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(12, '2025-09-01', 'Nghỉ bù Quốc Khánh', 'Lễ quốc gia', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(13, '2025-09-02', 'Quốc Khánh 2/9', 'Lễ quốc gia', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(14, '2025-09-03', 'Nghỉ bù Quốc Khánh', 'Lễ quốc gia', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(15, '2026-01-01', 'Tết Dương Lịch', 'Lễ quốc gia', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(16, '2026-02-16', 'Tết Nguyên Đán (29 Tết)', 'Tết', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(17, '2026-02-17', 'Tết Nguyên Đán (30 Tết)', 'Tết', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(18, '2026-02-18', 'Tết Nguyên Đán (Mùng 1)', 'Tết', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(19, '2026-02-19', 'Tết Nguyên Đán (Mùng 2)', 'Tết', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(20, '2026-02-20', 'Tết Nguyên Đán (Mùng 3)', 'Tết', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(21, '2026-02-21', 'Tết Nguyên Đán (Mùng 4)', 'Tết', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(22, '2026-02-22', 'Tết Nguyên Đán (Mùng 5)', 'Tết', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(23, '2026-03-30', 'Giỗ Tổ Hùng Vương (10/3 ÂL)', 'Lễ quốc gia', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(24, '2026-04-30', 'Ngày Giải Phóng Miền Nam', 'Lễ quốc gia', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(25, '2026-05-01', 'Quốc Tế Lao Động', 'Lễ quốc gia', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34'),
(26, '2026-09-02', 'Quốc Khánh 2/9', 'Lễ quốc gia', NULL, '2025-11-08 17:49:34', '2025-11-08 17:49:34');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `nguoidung`
--

CREATE TABLE `nguoidung` (
  `id` int(11) NOT NULL,
  `ho_ten` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `mat_khau` varchar(255) NOT NULL,
  `so_dien_thoai` varchar(15) DEFAULT NULL,
  `ngay_sinh` date DEFAULT NULL,
  `gioi_tinh` enum('Nam','Nữ','Khác') DEFAULT 'Khác',
  `dia_chi` text DEFAULT NULL,
  `cccd` varchar(12) DEFAULT NULL COMMENT 'Số căn cước công dân',
  `avatar` varchar(255) DEFAULT NULL,
  `vai_tro_id` int(11) DEFAULT NULL,
  `chuyen_khoa_id` int(11) DEFAULT NULL COMMENT 'ID chuyên khoa cho Trưởng khoa',
  `trang_thai` enum('Hoạt động','Tạm khóa','Đã xóa') DEFAULT 'Hoạt động',
  `xac_thuc_email` tinyint(1) DEFAULT 0,
  `token_xac_thuc` varchar(100) DEFAULT NULL,
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp(),
  `ngay_cap_nhat` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `nguoidung`
--

INSERT INTO `nguoidung` (`id`, `ho_ten`, `email`, `mat_khau`, `so_dien_thoai`, `ngay_sinh`, `gioi_tinh`, `dia_chi`, `cccd`, `avatar`, `vai_tro_id`, `chuyen_khoa_id`, `trang_thai`, `xac_thuc_email`, `token_xac_thuc`, `ngay_tao`, `ngay_cap_nhat`) VALUES
(1, 'Nguyễn Văn An', 'an.nguyen@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909123460', NULL, 'Nam', NULL, '001234567891', NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-04 16:45:37', '2025-11-02 18:13:19'),
(2, 'Trần Thị Bích', 'bich.tran@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909123461', NULL, 'Nữ', NULL, '001234567892', NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-04 16:45:37', '2025-11-02 18:13:19'),
(3, 'Lê Minh Tuấn', 'tuan.le@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909123470', NULL, 'Nam', NULL, '001234567893', NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-04 16:45:37', '2025-11-02 18:13:19'),
(4, 'Nguyễn Thị Hương', 'huong.nguyen@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909123457', NULL, 'Nữ', NULL, NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-04 16:45:37', '2025-11-05 01:11:31'),
(5, 'Trần Văn Minh', 'minh.tran@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909123458', NULL, 'Nam', NULL, NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-04 16:45:37', '2025-11-05 01:11:31'),
(6, 'Lê Thị Mai', 'mai.le@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909123459', NULL, 'Nữ', NULL, NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-04 16:45:37', '2025-11-05 01:11:31'),
(7, 'Phạm Quốc Toàn', 'toan.pham@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909123462', NULL, 'Nam', NULL, NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-04 16:45:37', '2025-11-05 01:11:31'),
(8, 'Võ Thị Lan', 'lan.vo@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909123463', NULL, 'Nữ', NULL, NULL, NULL, 3, NULL, 'Hoạt động', 1, NULL, '2025-10-04 16:45:37', '2025-10-26 11:44:52'),
(9, 'Huỳnh Minh Tâm', 'tam.huynh@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909123464', NULL, 'Nữ', NULL, NULL, NULL, 3, NULL, 'Hoạt động', 1, NULL, '2025-10-04 16:45:37', '2025-10-26 11:44:52'),
(11, 'TS. Nguyễn Minh Tuấn', 'truongkhoa.timach@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909123465', NULL, 'Nam', NULL, NULL, NULL, 5, 1, 'Hoạt động', 1, NULL, '2025-10-04 16:45:37', '2025-11-05 01:11:31'),
(12, 'BS. Trần Thị Thu Hà', 'truongkhoa.nhi@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909123471', NULL, 'Nữ', NULL, NULL, NULL, 5, 3, 'Hoạt động', 1, NULL, '2025-10-04 16:45:37', '2025-11-05 01:11:31'),
(13, 'Trần Thị Kim Ngân', 'nhansu@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909123466', NULL, 'Nữ', NULL, NULL, NULL, 6, NULL, 'Hoạt động', 1, NULL, '2025-10-04 16:45:37', '2025-11-05 01:11:31'),
(14, 'Lê Văn Hoàng', 'hoang.le@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909123472', NULL, 'Nam', NULL, NULL, NULL, 6, NULL, 'Hoạt động', 1, NULL, '2025-10-04 16:45:37', '2025-10-26 11:44:52'),
(17, 'Lê Văn Hùng - Giám Đốc', 'giamdoc@binhduong.vn', '$2a$10$mla.uHJI7CqDDrxxQY7IL.IVduaMODASwjCcfEhZJmQRvtAWJT9f6', '0274-3888888', NULL, 'Nam', NULL, NULL, NULL, 8, NULL, 'Hoạt động', 1, NULL, '2025-10-04 16:45:37', '2025-11-05 01:11:31'),
(18, 'Phan Thị Thanh - Phó Giám Đốc', 'phogiamdoc@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0274-3888887', NULL, 'Nữ', NULL, NULL, NULL, 8, NULL, 'Hoạt động', 1, NULL, '2025-10-04 16:45:37', '2025-11-05 01:11:31'),
(21, 'Huynh Huu Hoanh', 'hoanh@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0912345678', '2003-09-21', 'Nam', 'Ninh Chữ 1/ Khánh Hải/ Ninh Hải/ Ninh Thuận', '001234567894', '/uploads/avatars/avatar_21_1761301969885.png', 1, NULL, 'Hoạt động', 0, 'e05a23a34d3dde58906ea6c114c255022abd68b1967de7433fbf48ac205956fb', '2025-10-04 17:15:58', '2025-11-02 18:13:19'),
(24, 'Administrator', 'admin@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0274-3888999', NULL, 'Khác', NULL, NULL, NULL, 4, NULL, 'Hoạt động', 1, NULL, '2025-10-13 08:38:15', '2025-10-26 11:44:52'),
(25, 'Lê Ngọc Vang', 'vang@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0987162839', '1996-06-25', 'Nữ', NULL, '001234567895', NULL, 1, NULL, 'Hoạt động', 0, 'e40a58aed305e5b27ad89145f6c967dd540935ac97895ff983d15abda7e21b29', '2025-10-13 11:10:23', '2025-11-02 18:13:19'),
(26, 'Nguyễn Thị Ngọc Trinh', 'trinh@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '092192843', '2003-01-01', 'Nữ', 'Ninh Thuận', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-13 15:33:44', '2025-10-26 11:44:52'),
(27, 'Ngô Thị Thủy', 'thuy@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0412934031', '2002-12-11', 'Nữ', 'Tri Thủy\n', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-13 15:34:30', '2025-10-26 11:44:52'),
(28, 'Con chú Tùng', 'nam@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0293948293', '2003-01-01', 'Nữ', 'Ninh Thuận', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-13 15:35:15', '2025-10-26 11:44:52'),
(29, 'Nguyễn Thị Lan', 'letan@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0987654321', '1995-05-15', 'Nữ', '123 Đường ABC, Thủ Dầu Một, Bình Dương', NULL, NULL, 3, NULL, 'Hoạt động', 0, NULL, '2025-10-13 15:45:12', '2025-10-26 11:44:52'),
(30, 'Hữu Hoanh', 'doctorhoanh@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0298289290', '2003-09-21', 'Nam', 'Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-13 17:07:12', '2025-11-05 01:11:31'),
(33, 'Huỳnh Hữu Hoanh', 'huuhoanh@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0412389423', '2000-03-21', 'Nam', NULL, NULL, NULL, 1, NULL, 'Hoạt động', 0, '136754530c473638b1bed55838e4eb668df1b71ee42793d0f245134d9ddb7329', '2025-10-18 01:17:28', '2025-10-26 11:44:52'),
(84, 'Nguyễn Văn An', 'nguyenvanan@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234501', '1985-03-15', 'Nam', '123 Đường Số 1, Thủ Dầu Một, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(85, 'Trần Thị Bình', 'tranthbinh@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234502', '1990-07-20', 'Nữ', '456 Đường Số 2, Thủ Dầu Một, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(86, 'Lê Minh Cường', 'leminhcuong@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234503', '1988-11-10', 'Nam', '789 Đường Số 3, Dĩ An, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(87, 'Phạm Thị Dung', 'phamthidung@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234504', '1992-05-25', 'Nữ', '321 Đường Số 4, Thuận An, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(88, 'Võ Văn Em', 'vovanem@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234505', '1995-01-30', 'Nam', '654 Đường Số 5, Tân Uyên, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(89, 'Huỳnh Thị Phương', 'huynhthiphuong@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234506', '1987-09-12', 'Nữ', '987 Đường Số 6, Bến Cát, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(90, 'Đặng Văn Giang', 'dangvangiang@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234507', '1993-04-18', 'Nam', '147 Đường Số 7, Thủ Dầu Một, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(91, 'Ngô Thị Hà', 'ngothiha@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234508', '1991-12-22', 'Nữ', '258 Đường Số 8, Dĩ An, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(92, 'Phan Minh Khoa', 'phanminhkhoa@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234509', '1989-08-05', 'Nam', '369 Đường Số 9, Thuận An, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(93, 'Trương Thị Lan', 'truongthilan@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234510', '1994-06-14', 'Nữ', '741 Đường Số 10, Tân Uyên, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(94, 'Bùi Văn Minh', 'buivanminh@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234511', '1986-02-28', 'Nam', '852 Đường Số 11, Bến Cát, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(95, 'Đinh Thị Nga', 'dinhthinga@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234512', '1996-10-17', 'Nữ', '963 Đường Số 12, Thủ Dầu Một, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(96, 'Hoàng Văn Ơn', 'hoangvanon@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234513', '1984-07-09', 'Nam', '159 Đường Số 13, Dĩ An, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(97, 'Lý Thị Phương', 'lythiphuong@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234514', '1997-03-26', 'Nữ', '357 Đường Số 14, Thuận An, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(98, 'Mai Văn Quang', 'maivanquang@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234515', '1990-11-03', 'Nam', '468 Đường Số 15, Tân Uyên, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(99, 'Nguyễn Thị Rạng', 'nguyenthirang@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234516', '1988-05-21', 'Nữ', '579 Đường Số 16, Bến Cát, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(100, 'Phan Văn Sang', 'phanvansang@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234517', '1992-09-08', 'Nam', '680 Đường Số 17, Thủ Dầu Một, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(101, 'Trần Thị Tuyết', 'tranthituyet@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234518', '1995-01-15', 'Nữ', '791 Đường Số 18, Dĩ An, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(102, 'Vũ Văn Uyên', 'vuvanuen@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234519', '1987-12-19', 'Nam', '802 Đường Số 19, Thuận An, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(103, 'Đỗ Thị Vân', 'dothivan@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234520', '1993-06-27', 'Nữ', '913 Đường Số 20, Tân Uyên, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(104, 'Lê Văn Xuân', 'levanxuan@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234521', '1991-04-11', 'Nam', '124 Đường Số 21, Bến Cát, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(105, 'Nguyễn Thị Yến', 'nguyenthiyen@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234522', '1989-08-23', 'Nữ', '235 Đường Số 22, Thủ Dầu Một, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(106, 'Phạm Văn Anh', 'phamvananh@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234523', '1994-02-05', 'Nam', '346 Đường Số 23, Dĩ An, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(107, 'Trịnh Thị Bảo', 'trinhthbao@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234524', '1996-10-30', 'Nữ', '457 Đường Số 24, Thuận An, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(108, 'Cao Văn Công', 'caovancong@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234525', '1985-07-16', 'Nam', '568 Đường Số 25, Tân Uyên, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(109, 'Hoàng Thị Diệp', 'hoangthidiep@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234526', '1992-03-12', 'Nữ', '679 Đường Số 26, Bến Cát, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(110, 'Đặng Văn Em', 'dangvanem@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234527', '1988-11-28', 'Nam', '780 Đường Số 27, Thủ Dầu Một, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(111, 'Lưu Thị Phát', 'luuthiphat@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234528', '1990-05-07', 'Nữ', '891 Đường Số 28, Dĩ An, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(112, 'Võ Văn Gia', 'vovangia@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234529', '1993-09-14', 'Nam', '902 Đường Số 29, Thuận An, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(113, 'Dương Thị Hạnh', 'duongthihanh@gmail.com', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0901234530', '1987-01-20', 'Nữ', '113 Đường Số 30, Tân Uyên, Bình Dương', NULL, NULL, 1, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-10-26 11:44:52'),
(114, 'Nguyễn Văn Hùng', 'nguyenvanhung@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876501', '1975-05-10', 'Nam', 'Thủ Dầu Một, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(115, 'Trần Thị Mai', 'tranthimai@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876502', '1980-08-22', 'Nữ', 'Dĩ An, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(116, 'Lê Hoàng Nam', 'lehoangnam@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876503', '1978-03-15', 'Nam', 'Thuận An, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(117, 'BS. Phạm Văn Đức', 'phamvanduc@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876504', '1982-11-28', 'Nam', 'Tân Uyên, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(118, 'Võ Thị Lan', 'vothilan@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876505', '1985-07-03', 'Nữ', 'Bến Cát, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(119, 'BS. Huỳnh Minh Tuấn', 'huynhminhtuan@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876506', '1979-12-17', 'Nam', 'Thủ Dầu Một, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(120, 'Đặng Thị Hồng', 'dangthihong@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876507', '1983-04-09', 'Nữ', 'Dĩ An, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(121, 'Ngô Quang Huy', 'ngoquanghuy@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876508', '1981-09-25', 'Nam', 'Thuận An, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(122, 'BS. Bùi Thị Loan', 'buithiloan@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876509', '1977-06-14', 'Nữ', 'Tân Uyên, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(123, 'Đinh Văn Khoa', 'dinhvankhoa@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876510', '1984-02-20', 'Nam', 'Bến Cát, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(124, 'Hoàng Thị Minh', 'hoangthiminh@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876511', '1986-10-05', 'Nữ', 'Thủ Dầu Một, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(125, 'BS. Lý Văn Nhân', 'lyvannhan@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876512', '1976-05-30', 'Nam', 'Dĩ An, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(126, 'Mai Thị Oanh', 'maithioanh@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876513', '1988-01-12', 'Nữ', 'Thuận An, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(127, 'Phan Văn Phúc', 'phanvanphuc@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876514', '1980-08-18', 'Nam', 'Tân Uyên, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(128, 'BS. Trần Thị Quỳnh', 'tranthiquynh@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876515', '1983-03-27', 'Nữ', 'Bến Cát, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(129, 'Vũ Văn Sơn', 'vuvanson@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876516', '1987-11-08', 'Nam', 'Thủ Dầu Một, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(130, 'Đỗ Thị Thanh', 'dothithanh@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876517', '1982-07-19', 'Nữ', 'Dĩ An, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(131, 'BS. Lê Văn Tài', 'levantai@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876518', '1978-04-23', 'Nam', 'Thuận An, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(132, 'Nguyễn Thị Uyên', 'nguyenthiuyen@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876519', '1985-09-11', 'Nữ', 'Tân Uyên, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(133, 'Phạm Văn Việt', 'phamvanviet@binhduong.vn', '$2b$10$qo9Q6mDFOpRDquOpHanjge7mdhvwEFEb6H5ZEEYJaAB9u4kbiXfya', '0909876520', '1981-12-06', 'Nam', 'Bến Cát, Bình Dương', NULL, NULL, 2, NULL, 'Hoạt động', 1, NULL, '2025-10-18 04:09:09', '2025-11-05 01:11:31'),
(134, 'Hữu Hoanh', 'huynhhuuhoanh21092003@gmail.com', '$2a$10$4Ozq8HUyF.EcEqyaccSVPOrj3zyh9F.g2lLJxdj1w.ssm2CVuexJK', '0928273732', '2002-01-01', 'Nữ', 'binhduong', '098372842374', NULL, 1, NULL, 'Hoạt động', 0, '2340b9c37be127cbe21059481fc3728e4d53904e96b2590a56903e0d512c7d3d', '2025-10-24 17:14:53', '2025-11-02 21:08:26'),
(135, 'TS. Lê Văn Bình', 'truongkhoa.ngoai@binhduong.vn', '$2a$10$OoLfVWcrKG3HLzc0D7rk7eF/Gt72uiSiTp.3Qgd9Pv0vMap0iTD7y', NULL, NULL, 'Khác', NULL, NULL, NULL, 5, 2, 'Hoạt động', 0, NULL, '2025-10-30 02:17:59', '2025-11-05 01:11:31'),
(136, 'BS. Phạm Thị Mai', 'truongkhoa.sansuat@binhduong.vn', '$2a$10$OoLfVWcrKG3HLzc0D7rk7eF/Gt72uiSiTp.3Qgd9Pv0vMap0iTD7y', NULL, NULL, 'Khác', NULL, NULL, NULL, 5, 4, 'Hoạt động', 0, NULL, '2025-10-30 02:17:59', '2025-11-05 01:11:31'),
(137, 'BS. Võ Minh Tâm', 'truongkhoa.mat@binhduong.vn', '$2a$10$OoLfVWcrKG3HLzc0D7rk7eF/Gt72uiSiTp.3Qgd9Pv0vMap0iTD7y', NULL, NULL, 'Khác', NULL, NULL, NULL, 5, 5, 'Hoạt động', 0, NULL, '2025-10-30 02:17:59', '2025-11-05 01:11:31'),
(138, 'CKI. Nguyễn Thị Lan', 'truongkhoa.tmh@binhduong.vn', '$2a$10$OoLfVWcrKG3HLzc0D7rk7eF/Gt72uiSiTp.3Qgd9Pv0vMap0iTD7y', NULL, NULL, 'Khác', NULL, NULL, NULL, 5, 6, 'Hoạt động', 0, NULL, '2025-10-30 02:17:59', '2025-11-05 01:11:31'),
(139, 'BS. Trần Văn Hùng', 'truongkhoa.than@binhduong.vn', '$2a$10$OoLfVWcrKG3HLzc0D7rk7eF/Gt72uiSiTp.3Qgd9Pv0vMap0iTD7y', NULL, NULL, 'Khác', NULL, NULL, NULL, 5, 7, 'Hoạt động', 0, NULL, '2025-10-30 02:17:59', '2025-11-05 01:11:31'),
(140, 'TS. Đặng Thị Hoa', 'truongkhoa.yhct@binhduong.vn', '$2a$10$OoLfVWcrKG3HLzc0D7rk7eF/Gt72uiSiTp.3Qgd9Pv0vMap0iTD7y', NULL, NULL, 'Khác', NULL, NULL, NULL, 5, 8, 'Hoạt động', 0, NULL, '2025-10-30 02:17:59', '2025-11-05 01:11:31'),
(141, 'Hoanh Huỳnh', 'huuhoanh2109@gmail.com', '$2a$10$7rcENUkaBbQ6DRupstRpUu7O73Hv9AXeEkCwfC0GpluhimCJpgHQq', '0373502953', '2003-09-21', 'Nam', 'Ninh Chữ 1/Khánh Hải/Ninh Hải/Ninh Thuận', '039827382938', NULL, 1, NULL, 'Hoạt động', 0, '86ab16f7c64eeba97a6d50b7c00409defb890122589c31d16c85e3a995c37e07', '2025-11-03 14:01:17', '2025-11-09 06:30:03'),
(142, 'Nguyễn Văn Cường', 'bs.cuong@hospital.com', '$2b$10$NPJnUPYxHZddr8derWhKY.YW59K0sgkbM5HAlq8XU/kF3n5PCP5/i', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:16:56', '2025-11-05 01:11:31'),
(143, 'BS. Trần Thị Hà', 'bs.ha@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(144, 'Lê Văn Nam', 'bs.nam@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(145, 'TS. Phạm Thị Lan', 'bs.lan@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(146, 'Hoàng Văn Phúc', 'bs.phuc@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(147, 'BS. Nguyễn Thị Thu', 'bs.thu@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(148, 'Võ Thị Ngọc', 'bs.ngoc@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(149, 'BS. Đặng Thị Hồng', 'bs.hong2@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(150, 'Trần Văn Đức', 'bs.duc@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(151, 'Lê Thị Mai', 'bs.mai2@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(152, 'Nguyễn Văn Kiên', 'bs.kien@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(153, 'Phạm Thị Linh', 'bs.linh@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(154, 'BS. Trần Quốc Anh', 'bs.anh@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(155, 'Lê Văn Tú', 'bs.tu@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(156, 'Nguyễn Thị Uyên', 'bs.uyen2@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(157, 'Võ Văn Long', 'bs.long@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(158, 'BS. Đỗ Thị Hương', 'bs.huong2@hospital.com', '$2b$10$1xUWM7778EYD1RLg7wh8xe/BqFt37bhRjSPp6zTp8yGHrqyEKT/NG', NULL, NULL, 'Khác', NULL, NULL, NULL, NULL, NULL, 'Hoạt động', 0, NULL, '2025-11-03 16:17:15', '2025-11-05 01:11:31'),
(159, 'Phạm Đức Phong', 'phamducphong421@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0739320768', '1984-03-26', 'Nam', '66 Lê Thánh Tôn, Gò Vấp, Hà Nội', '969653063908', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(160, 'Lý Văn Đạt', 'lyvandat493@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0965541036', '1970-12-09', 'Nam', '433 Cách Mạng Tháng 8, Quận 7, Bà Rịa - Vũng Tàu', '780199242798', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(161, 'Hoàng Thị Vy', 'hoangthivy263@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0393760860', '1969-09-11', 'Nữ', '131 Lê Lợi, Quận 10, Bà Rịa - Vũng Tàu', '299270685735', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(162, 'Hoàng Quốc Tuấn', 'hoangquoctuan245@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0825079157', '1988-04-10', 'Nam', '219 Lê Lợi, Quận 2, Hải Phòng', '430044583914', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(163, 'Võ Thanh Tâm', 'vothanhtam659@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0536799272', '1969-03-08', 'Nam', '88 Lê Thánh Tôn, Quận 5, Nghệ An', '564504136704', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(164, 'Hồ Thành My', 'hothanhmy121@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0737425642', '1981-08-26', 'Nữ', '53 Hai Bà Trưng, Bình Thạnh, Hà Nội', '960326931340', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(165, 'Võ Hoàng Phương', 'vohoangphuong347@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0758401242', '1985-12-29', 'Nữ', '321 Nguyễn Thị Minh Khai, Quận 6, Hải Phòng', '705014703623', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(166, 'Nguyễn Thị Phương', 'nguyenthiphuong371@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0340913624', '1963-05-07', 'Nữ', '408 Võ Văn Kiệt, Quận 1, Khánh Hòa', '584230131032', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(167, 'Phan Thị Long', 'phanthilong361@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0965951114', '1967-04-14', 'Nam', '209 Nguyễn Thị Minh Khai, Quận 2, Đồng Nai', '490590687229', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(168, 'Ngô Hữu Kiên', 'ngohuukien531@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0512548929', '1968-11-27', 'Nam', '439 Hai Bà Trưng, Tân Bình, Bình Dương', '443614362253', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(169, 'Lý Khánh Hằng', 'lykhanhhang470@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0736298515', '1989-12-21', 'Nữ', '372 Nguyễn Thị Minh Khai, Bình Thạnh, Kiên Giang', '947635857483', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(170, 'Vũ Minh Hùng', 'vuminhhung714@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0966606970', '1972-07-27', 'Nam', '469 Điện Biên Phủ, Thủ Đức, Bà Rịa - Vũng Tàu', '104078258715', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(171, 'Hồ Phương Dũng', 'hophuongdung5@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0393324886', '1968-01-12', 'Nam', '278 Lê Thánh Tôn, Quận 5, Hà Nội', '454360705508', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(172, 'Đỗ Bảo Dung', 'dobaodung988@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0772293422', '1967-04-28', 'Nữ', '255 Lý Thường Kiệt, Quận 3, Hải Phòng', '416092031663', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(173, 'Ngô Phương Nga', 'ngophuongnga872@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0957333933', '1972-03-03', 'Nữ', '142 Nguyễn Huệ, Quận 2, Thanh Hóa', '204143370191', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(174, 'Bùi Bảo Khoa', 'buibaokhoa153@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0778265121', '1970-05-14', 'Nam', '411 Cách Mạng Tháng 8, Thủ Đức, Bà Rịa - Vũng Tàu', '717995970874', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(175, 'Lê Bảo Phương', 'lebaophuong660@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0899133669', '1973-02-15', 'Nữ', '384 Lê Thánh Tôn, Quận 2, Đồng Nai', '101677495230', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(176, 'Lý Văn Kiên', 'lyvankien224@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0995827843', '1963-08-31', 'Nam', '341 Lê Thánh Tôn, Thủ Đức, Kiên Giang', '963473136558', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(177, 'Phan Văn An', 'phanvanan184@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0954029355', '1966-08-07', 'Nam', '49 Hai Bà Trưng, Tân Bình, Hà Nội', '423063062069', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(178, 'Đặng Văn Kiên', 'dangvankien129@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0955556135', '1979-07-17', 'Nam', '205 Hai Bà Trưng, Thủ Đức, Kiên Giang', '554652512571', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(179, 'Bùi Bảo Yến', 'buibaoyen205@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0832603117', '1980-05-22', 'Nữ', '3 Điện Biên Phủ, Quận 10, Khánh Hòa', '259832597579', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(180, 'Ngô Minh Mai', 'ngominhmai640@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0930739404', '1970-03-02', 'Nữ', '92 Điện Biên Phủ, Quận 1, Bà Rịa - Vũng Tàu', '144751133010', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(181, 'Phan Hữu Chi', 'phanhuuchi606@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0783951465', '1985-12-04', 'Nữ', '217 Lê Lợi, Bình Thạnh, Thanh Hóa', '895388134502', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(182, 'Lê Khánh Ngọc', 'lekhanhngoc724@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0328092500', '1979-01-20', 'Nữ', '18 Lê Lợi, Gò Vấp, Cần Thơ', '333617925437', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(183, 'Hồ Hoàng Mai', 'hohoangmai20@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0839304661', '1975-01-17', 'Nữ', '159 Nguyễn Huệ, Quận 4, Thanh Hóa', '523147104386', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(184, 'Đỗ Thị Vy', 'dothivy273@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0546945377', '1972-11-24', 'Nữ', '442 Lê Lợi, Quận 5, Bình Dương', '367957907264', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(185, 'Bùi Bảo Vy', 'buibaovy301@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0853450348', '1980-05-16', 'Nữ', '261 Trần Hưng Đạo, Quận 7, Bình Dương', '842930359180', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(186, 'Phan Thị Mai', 'phanthimai845@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0950714115', '1961-11-19', 'Nữ', '19 Lê Thánh Tôn, Gò Vấp, Thanh Hóa', '423168766335', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(187, 'Phan Minh Hà', 'phanminhha126@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0376756794', '1972-04-20', 'Nữ', '112 Cách Mạng Tháng 8, Tân Bình, Bình Dương', '961134267780', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(188, 'Võ Bảo Hằng', 'vobaohang536@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0869043965', '1989-08-15', 'Nữ', '16 Hai Bà Trưng, Quận 6, Bình Dương', '751841456256', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(189, 'Đặng Văn Hà', 'dangvanha894@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0326369961', '1984-02-19', 'Nữ', '389 Võ Văn Kiệt, Phú Nhuận, Đồng Nai', '895963584522', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(190, 'Lê Quốc Nam', 'lequocnam104@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0575066445', '1984-10-10', 'Nam', '22 Nguyễn Huệ, Quận 1, Kiên Giang', '463574022281', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(191, 'Hoàng Thu Cường', 'hoangthucuong884@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0720109926', '1977-05-01', 'Nam', '201 Lê Lợi, Gò Vấp, Thừa Thiên Huế', '298203242041', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(192, 'Ngô Hữu Long', 'ngohuulong986@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0824771241', '1961-04-24', 'Nam', '217 Lê Thánh Tôn, Quận 9, Thanh Hóa', '691386916594', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(193, 'Huỳnh Gia Hoa', 'huynhgiahoa184@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0919637865', '1961-08-10', 'Nữ', '279 Nguyễn Huệ, Gò Vấp, Đà Nẵng', '291037537028', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(194, 'Lý Phương My', 'lyphuongmy464@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0588074957', '1972-05-27', 'Nữ', '114 Võ Văn Kiệt, Quận 7, Đà Nẵng', '325229491990', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(195, 'Đỗ Minh Tuấn', 'dominhtuan583@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0721741854', '1971-11-08', 'Nam', '207 Trần Hưng Đạo, Quận 7, Khánh Hòa', '893653851413', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(196, 'Lê Minh Mai', 'leminhmai727@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0350903237', '1988-11-11', 'Nữ', '53 Điện Biên Phủ, Quận 9, Khánh Hòa', '777288658149', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(197, 'Lý Quốc Dũng', 'lyquocdung897@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0320695440', '1980-08-24', 'Nam', '484 Hai Bà Trưng, Quận 1, Hải Phòng', '756081899622', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(198, 'Huỳnh Thị Dung', 'huynhthidung589@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0972052691', '1969-06-23', 'Nữ', '374 Lê Lợi, Quận 1, Hải Phòng', '554477223300', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(199, 'Vũ Quốc Quân', 'vuquocquan224@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0935179177', '1987-08-24', 'Nam', '301 Trần Hưng Đạo, Quận 3, Thừa Thiên Huế', '316817954399', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(200, 'Hồ Văn Thảo', 'hovanthao581@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0328654606', '1968-06-16', 'Nữ', '171 Lê Lợi, Phú Nhuận, TP.HCM', '262716821129', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(201, 'Võ Thanh Cường', 'vothanhcuong129@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0928818037', '1986-07-06', 'Nam', '185 Lê Lợi, Quận 1, Hà Nội', '660211601314', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(202, 'Lê Phương Bình', 'lephuongbinh2@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0792233004', '1981-12-25', 'Nam', '375 Võ Văn Kiệt, Quận 8, Hải Phòng', '563513047786', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(203, 'Dương Đức Tuấn', 'duongductuan343@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0852143397', '1971-04-24', 'Nam', '347 Lê Lợi, Tân Bình, Bình Dương', '544149196494', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(204, 'Lê Thanh Phương', 'lethanhphuong283@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0734808570', '1978-02-05', 'Nữ', '497 Lê Thánh Tôn, Quận 10, Kiên Giang', '147198240439', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(205, 'Lý Bảo Thảo', 'lybaothao705@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0790419008', '1974-03-24', 'Nữ', '11 Trần Hưng Đạo, Quận 6, Bà Rịa - Vũng Tàu', '158181894012', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(206, 'Phạm Anh Mai', 'phamanhmai39@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0333868436', '1978-01-02', 'Nữ', '83 Trần Hưng Đạo, Tân Bình, Hà Nội', '368500912771', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(207, 'Hồ Thanh My', 'hothanhmy571@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0522324292', '1975-08-15', 'Nữ', '144 Võ Văn Kiệt, Thủ Đức, Lâm Đồng', '605089093153', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(208, 'Đặng Thanh Mai', 'dangthanhmai259@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0824555523', '1967-10-07', 'Nữ', '445 Cách Mạng Tháng 8, Quận 7, TP.HCM', '551316961348', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(209, 'Lê Anh Bình', 'leanhbinh924@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0537087192', '1973-10-03', 'Nam', '99 Cách Mạng Tháng 8, Quận 4, Hải Phòng', '412592081064', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(210, 'Nguyễn Bảo Lan', 'nguyenbaolan196@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0570893466', '1981-04-10', 'Nữ', '249 Nguyễn Thị Minh Khai, Quận 1, Đồng Nai', '690452029755', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(211, 'Trần Khánh Lan', 'trankhanhlan957@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0539967777', '1970-09-05', 'Nữ', '295 Điện Biên Phủ, Quận 6, Hải Phòng', '119937645529', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:46', '2025-11-04 17:55:46'),
(212, 'Ngô Phương Dũng', 'ngophuongdung655@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0573430625', '1978-06-11', 'Nam', '99 Lê Lợi, Quận 5, Thanh Hóa', '897237601282', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(213, 'Dương Thị Thảo', 'duongthithao592@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0362007149', '1986-05-29', 'Nữ', '257 Điện Biên Phủ, Quận 2, Quảng Nam', '269080612770', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(214, 'Phạm Hoàng Bình', 'phamhoangbinh26@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0375182508', '1985-12-10', 'Nam', '383 Lê Lợi, Quận 3, Bà Rịa - Vũng Tàu', '576562064372', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(215, 'Nguyễn Bảo Thảo', 'nguyenbaothao144@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0852797531', '1971-05-04', 'Nữ', '252 Nguyễn Huệ, Quận 5, Hà Nội', '297048955894', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(216, 'Vũ Thu Sơn', 'vuthuson829@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0791311152', '1972-01-09', 'Nam', '83 Trần Hưng Đạo, Quận 8, Kiên Giang', '142334891381', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(217, 'Trần Anh Anh', 'trananhanh208@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0765355850', '1972-06-19', 'Nữ', '231 Lý Thường Kiệt, Quận 10, Lâm Đồng', '255518909181', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(218, 'Đỗ Thanh Kiên', 'dothanhkien78@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0821100948', '1982-11-14', 'Nam', '155 Lý Thường Kiệt, Quận 5, Hải Phòng', '545736263264', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(219, 'Lý Khánh Nam', 'lykhanhnam935@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0358512028', '1986-05-16', 'Nam', '178 Nguyễn Huệ, Quận 8, Khánh Hòa', '794570925708', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(220, 'Trần Văn Phương', 'tranvanphuong700@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0526946404', '1977-08-30', 'Nữ', '307 Lý Thường Kiệt, Thủ Đức, Thừa Thiên Huế', '548449498725', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(221, 'Hồ Bảo Hải', 'hobaohai965@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0970219770', '1962-12-12', 'Nam', '472 Lý Thường Kiệt, Thủ Đức, Thanh Hóa', '868893368420', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(222, 'Dương Thị Vinh', 'duongthivinh403@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0338175746', '1988-04-21', 'Nam', '369 Lý Thường Kiệt, Bình Thạnh, Cần Thơ', '172546553146', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(223, 'Đặng Khánh Nam', 'dangkhanhnam593@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0738983502', '1968-12-03', 'Nam', '117 Lê Lợi, Gò Vấp, Đà Nẵng', '928029267987', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(224, 'Dương Đức Hằng', 'duongduchang802@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0380297153', '1966-04-13', 'Nữ', '227 Hai Bà Trưng, Gò Vấp, Đà Nẵng', '229926201333', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(225, 'Trần Văn Hà', 'tranvanha440@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0560876506', '1968-04-14', 'Nữ', '215 Cách Mạng Tháng 8, Quận 10, Bà Rịa - Vũng Tàu', '453292791970', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(226, 'Ngô Anh Tâm', 'ngoanhtam286@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0926992989', '1969-04-06', 'Nam', '299 Hai Bà Trưng, Quận 4, Thanh Hóa', '998411101422', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(227, 'Vũ Minh Dung', 'vuminhdung899@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0828109872', '1970-06-03', 'Nữ', '227 Nguyễn Thị Minh Khai, Quận 9, Nghệ An', '647029715912', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(228, 'Võ Gia Yến', 'vogiayen783@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0875694178', '1978-07-21', 'Nữ', '282 Lê Lợi, Tân Bình, Bà Rịa - Vũng Tàu', '855485459632', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(229, 'Phạm Thị Nam', 'phamthinam753@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0948673437', '1980-10-11', 'Nam', '83 Nguyễn Thị Minh Khai, Quận 6, Đồng Nai', '895322818380', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(230, 'Huỳnh Anh Hương', 'huynhanhhuong719@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0722095744', '1990-08-14', 'Nữ', '303 Võ Văn Kiệt, Quận 4, Cần Thơ', '282508475778', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(231, 'Lê Minh Hùng', 'leminhhung180@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0330783041', '1961-10-04', 'Nam', '204 Cách Mạng Tháng 8, Quận 1, Hải Phòng', '396413329337', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(232, 'Huỳnh Minh Phong', 'huynhminhphong836@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0541667493', '1968-11-19', 'Nam', '278 Hai Bà Trưng, Quận 5, Kiên Giang', '470456203524', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(233, 'Dương Anh Khoa', 'duonganhkhoa417@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0718953652', '1971-02-11', 'Nam', '44 Điện Biên Phủ, Quận 7, Khánh Hòa', '460450653305', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(234, 'Lê Thị An', 'lethian971@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0874062396', '1968-07-13', 'Nữ', '68 Trần Hưng Đạo, Quận 1, Cần Thơ', '215370761850', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 18:26:57'),
(235, 'Vũ Gia Sơn', 'vugiason752@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0558348209', '1974-09-30', 'Nam', '458 Điện Biên Phủ, Quận 5, Kiên Giang', '305537310870', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(236, 'Vũ Thanh Trung', 'vuthanhtrung369@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0830543556', '1971-04-19', 'Nam', '165 Võ Văn Kiệt, Quận 3, Quảng Nam', '989061992562', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(237, 'Dương Minh Chi', 'duongminhchi400@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0875764597', '1971-09-25', 'Nữ', '357 Lê Lợi, Gò Vấp, Đồng Nai', '149330282476', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(238, 'Lý Thu Quân', 'lythuquan378@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0340879313', '1979-01-20', 'Nam', '356 Điện Biên Phủ, Quận 4, Thừa Thiên Huế', '523139810521', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(239, 'Võ Hữu Chi', 'vohuuchi56@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0945011845', '1980-10-17', 'Nữ', '332 Lê Lợi, Tân Bình, Hải Phòng', '647497555070', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(240, 'Phan Gia Linh', 'phangialinh866@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0382152738', '1980-01-27', 'Nữ', '121 Điện Biên Phủ, Thủ Đức, Bình Dương', '338309528287', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(241, 'Phan Anh Linh', 'phananhlinh881@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0868660953', '1976-01-24', 'Nữ', '119 Lê Thánh Tôn, Quận 1, Hà Nội', '916429018679', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(242, 'Bùi Thu Bình', 'buithubinh561@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0879958695', '1963-03-04', 'Nam', '178 Trần Hưng Đạo, Gò Vấp, Kiên Giang', '649258206124', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47');
INSERT INTO `nguoidung` (`id`, `ho_ten`, `email`, `mat_khau`, `so_dien_thoai`, `ngay_sinh`, `gioi_tinh`, `dia_chi`, `cccd`, `avatar`, `vai_tro_id`, `chuyen_khoa_id`, `trang_thai`, `xac_thuc_email`, `token_xac_thuc`, `ngay_tao`, `ngay_cap_nhat`) VALUES
(243, 'Vũ Thành My', 'vuthanhmy498@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0359802488', '1981-03-01', 'Nữ', '333 Võ Văn Kiệt, Phú Nhuận, TP.HCM', '852770552852', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(244, 'Vũ Hoàng Linh', 'vuhoanglinh219@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0598453986', '1984-09-11', 'Nữ', '390 Cách Mạng Tháng 8, Quận 6, Nghệ An', '754348330141', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(245, 'Hồ Thị Dung', 'hothidung710@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0910475627', '1967-03-05', 'Nữ', '65 Nguyễn Huệ, Bình Thạnh, Thừa Thiên Huế', '160291982394', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(246, 'Đỗ Hoàng Tâm', 'dohoangtam934@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0590884499', '1978-05-17', 'Nam', '350 Võ Văn Kiệt, Thủ Đức, Lâm Đồng', '490576028366', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(247, 'Vũ Khánh Quân', 'vukhanhquan774@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0842814112', '1989-02-19', 'Nam', '386 Nguyễn Thị Minh Khai, Bình Thạnh, Thanh Hóa', '740579310155', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(248, 'Nguyễn Thị Dung', 'nguyenthidung217@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0569161821', '1960-06-15', 'Nữ', '243 Cách Mạng Tháng 8, Quận 1, Bình Dương', '370968959165', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(249, 'Hồ Gia Hằng', 'hogiahang894@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0731660807', '1976-06-11', 'Nữ', '180 Võ Văn Kiệt, Tân Bình, Lâm Đồng', '275297647150', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(250, 'Đỗ Minh Tâm', 'dominhtam614@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0395783329', '1987-05-24', 'Nữ', '13 Nguyễn Huệ, Quận 6, Khánh Hòa', '249392303117', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(251, 'Phạm Văn Bình', 'phamvanbinh795@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0717437601', '1963-09-07', 'Nam', '45 Lê Thánh Tôn, Quận 3, Lâm Đồng', '334176220389', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(252, 'Lý Gia Dung', 'lygiadung519@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0522383355', '1981-11-24', 'Nữ', '95 Cách Mạng Tháng 8, Tân Bình, Đồng Nai', '655694845523', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(253, 'Dương Quốc Cường', 'duongquoccuong390@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0987190280', '1990-11-16', 'Nam', '341 Võ Văn Kiệt, Quận 9, Đồng Nai', '641076701144', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(254, 'Ngô Thị Vinh', 'ngothivinh115@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0755379746', '1978-08-14', 'Nữ', '194 Lê Thánh Tôn, Gò Vấp, Thanh Hóa', '746850957606', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 18:32:40'),
(255, 'Trần Phương Đạt', 'tranphuongdat204@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0350401272', '1969-09-21', 'Nam', '171 Lý Thường Kiệt, Quận 10, Cần Thơ', '910560565194', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(256, 'Ngô Thành Bình', 'ngothanhbinh52@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0972316368', '1985-01-28', 'Nam', '483 Hai Bà Trưng, Quận 3, Đồng Nai', '101133423634', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(257, 'Huỳnh Gia Thắng', 'huynhgiathang502@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0564352475', '1973-01-12', 'Nam', '103 Nguyễn Thị Minh Khai, Quận 6, Thanh Hóa', '944758409652', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(258, 'Vũ Thanh Tuấn', 'vuthanhtuan351@doctor.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0756988635', '1988-12-11', 'Nam', '271 Cách Mạng Tháng 8, Quận 6, TP.HCM', '818557738161', NULL, 2, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(259, 'Huỳnh Hữu Tài', 'huynhhuutai246@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0820726058', '2002-01-12', 'Nam', '83 Nguyễn Huệ, Tân Bình, Kiên Giang', '361168840786', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(260, 'Huỳnh Hoàng Quân', 'huynhhoangquan101@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0370778191', '1971-10-11', 'Nam', '292 Võ Văn Kiệt, Quận 1, Kiên Giang', '302802027962', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(261, 'Hoàng Văn Tâm', 'hoangvantam436@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0326767517', '1955-01-30', 'Nam', '60 Cách Mạng Tháng 8, Bình Thạnh, Hải Phòng', '673001615491', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(262, 'Dương Thị Khoa', 'duongthikhoa526@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0528509811', '1986-10-16', 'Nam', '107 Điện Biên Phủ, Quận 10, Bình Dương', '505427325280', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(263, 'Trần Hoàng An', 'tranhoangan670@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0312893067', '1997-08-13', 'Nam', '76 Nguyễn Huệ, Quận 3, Thanh Hóa', '349313021010', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(264, 'Dương Anh Thảo', 'duonganhthao270@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0952648476', '1994-09-10', 'Nữ', '448 Nguyễn Thị Minh Khai, Quận 10, Cần Thơ', '800967233317', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(265, 'Đỗ Minh My', 'dominhmy228@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0335129635', '2000-03-13', 'Nữ', '114 Cách Mạng Tháng 8, Quận 4, Cần Thơ', '395188811128', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(266, 'Bùi Gia Chi', 'buigiachi188@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0963625872', '1964-08-23', 'Nữ', '127 Cách Mạng Tháng 8, Quận 5, Đồng Nai', '305874460374', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(267, 'Đỗ Hoàng Tâm', 'dohoangtam6@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0994729189', '1964-02-22', 'Nam', '68 Nguyễn Thị Minh Khai, Quận 3, Lâm Đồng', '468417471491', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(268, 'Đặng Hoàng Nga', 'danghoangnga192@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0318493338', '1962-09-24', 'Nữ', '274 Nguyễn Huệ, Quận 10, Thừa Thiên Huế', '572450619628', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(269, 'Nguyễn Thu Vinh', 'nguyenthuvinh368@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0325431336', '1952-05-14', 'Nam', '252 Võ Văn Kiệt, Quận 5, Quảng Nam', '556229642315', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(270, 'Phan Quốc Sơn', 'phanquocson177@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0890125948', '1987-06-26', 'Nam', '213 Lê Thánh Tôn, Phú Nhuận, TP.HCM', '419042379750', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(271, 'Phan Khánh Hằng', 'phankhanhhang331@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0373368318', '1986-08-25', 'Nữ', '114 Lê Lợi, Quận 2, Thanh Hóa', '577058363655', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(272, 'Trần Hoàng Nhung', 'tranhoangnhung773@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0551770378', '1956-09-05', 'Nữ', '168 Trần Hưng Đạo, Quận 2, Đà Nẵng', '147920795971', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(273, 'Trần Quốc Tài', 'tranquoctai913@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0765098764', '1997-07-04', 'Nam', '238 Cách Mạng Tháng 8, Quận 10, Cần Thơ', '740214363373', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(274, 'Vũ Thành Linh', 'vuthanhlinh148@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0571218012', '1964-06-29', 'Nữ', '82 Lê Thánh Tôn, Quận 10, Nghệ An', '631536750958', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(275, 'Phạm Anh An', 'phamanhan327@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0754926813', '1952-05-18', 'Nam', '29 Lý Thường Kiệt, Quận 1, Cần Thơ', '386782329582', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(276, 'Phạm Văn Tâm', 'phamvantam181@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0812546815', '2007-04-22', 'Nữ', '396 Lê Thánh Tôn, Quận 8, Hà Nội', '219151518120', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(277, 'Ngô Quốc Trung', 'ngoquoctrung182@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0951155485', '1979-02-09', 'Nam', '139 Trần Hưng Đạo, Quận 9, Bình Dương', '754171079673', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(278, 'Lê Hữu Hà', 'lehuuha223@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0771801142', '1957-09-23', 'Nữ', '173 Võ Văn Kiệt, Quận 3, Đà Nẵng', '441742437580', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(279, 'Nguyễn Thanh Dũng', 'nguyenthanhdung521@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0361360191', '1955-05-30', 'Nam', '121 Trần Hưng Đạo, Thủ Đức, Cần Thơ', '121222789957', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(280, 'Ngô Thu Long', 'ngothulong445@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0995066490', '1998-04-07', 'Nam', '220 Trần Hưng Đạo, Quận 8, Nghệ An', '286806544825', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(281, 'Nguyễn Văn Anh', 'nguyenvananh257@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0355738587', '1984-10-25', 'Nữ', '330 Nguyễn Huệ, Quận 9, Cần Thơ', '288926747533', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(282, 'Lý Thành Yến', 'lythanhyen714@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0964225975', '2005-02-09', 'Nữ', '249 Điện Biên Phủ, Tân Bình, Thanh Hóa', '973447413624', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(283, 'Lê Thu Tuấn', 'lethutuan23@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0356195806', '1985-01-20', 'Nam', '26 Điện Biên Phủ, Quận 8, TP.HCM', '668211469781', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(284, 'Lê Gia Phương', 'legiaphuong257@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0843672746', '1980-05-19', 'Nữ', '276 Điện Biên Phủ, Quận 4, Hà Nội', '933295803584', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(285, 'Lý Thành Hương', 'lythanhhuong364@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0985487120', '1956-12-01', 'Nữ', '433 Cách Mạng Tháng 8, Quận 6, Thanh Hóa', '294114982165', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(286, 'Trần Anh My', 'trananhmy582@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0359148009', '1998-02-04', 'Nữ', '367 Võ Văn Kiệt, Quận 5, Thừa Thiên Huế', '832048478495', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(287, 'Phạm Anh Dung', 'phamanhdung997@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0519542471', '2000-11-02', 'Nữ', '36 Nguyễn Thị Minh Khai, Gò Vấp, TP.HCM', '912794745310', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(288, 'Trần Thành Thảo', 'tranthanhthao141@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0886156815', '1956-07-27', 'Nữ', '77 Lê Thánh Tôn, Bình Thạnh, Thừa Thiên Huế', '721306666170', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(289, 'Trần Quốc Tâm', 'tranquoctam919@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0527550884', '2000-06-06', 'Nam', '305 Lý Thường Kiệt, Quận 3, Khánh Hòa', '636433890004', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(290, 'Huỳnh Gia Bình', 'huynhgiabinh212@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0755164474', '1973-03-29', 'Nam', '225 Lê Thánh Tôn, Quận 9, Bình Dương', '455046117202', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(291, 'Dương Phương Hằng', 'duongphuonghang962@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0388465263', '1978-11-13', 'Nữ', '286 Lý Thường Kiệt, Quận 10, Cần Thơ', '715017147681', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(292, 'Vũ Quốc Tâm', 'vuquoctam402@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0957825115', '1952-12-25', 'Nữ', '119 Hai Bà Trưng, Quận 10, TP.HCM', '514235100326', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(293, 'Phạm Khánh Linh', 'phamkhanhlinh174@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0936201110', '1993-12-12', 'Nữ', '417 Lý Thường Kiệt, Quận 6, TP.HCM', '814826699972', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(294, 'Phan Đức Nhung', 'phanducnhung244@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0949389960', '2007-09-01', 'Nữ', '254 Điện Biên Phủ, Quận 6, Khánh Hòa', '232905158295', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(295, 'Võ Khánh Dung', 'vokhanhdung856@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0542445474', '1965-02-21', 'Nữ', '301 Lê Lợi, Quận 5, Khánh Hòa', '202053739168', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(296, 'Nguyễn Minh Nga', 'nguyenminhnga563@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0546047765', '1962-05-26', 'Nữ', '348 Cách Mạng Tháng 8, Quận 2, TP.HCM', '842473743135', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(297, 'Đặng Thị Hoa', 'dangthihoa797@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0814852498', '2007-10-22', 'Nữ', '130 Nguyễn Thị Minh Khai, Quận 10, Quảng Nam', '271210144149', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(298, 'Ngô Thu Thảo', 'ngothuthao398@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0752594322', '2003-01-29', 'Nữ', '465 Lê Thánh Tôn, Bình Thạnh, Hải Phòng', '657532160466', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(299, 'Đặng Anh Nga', 'danganhnga362@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0755721764', '2009-02-05', 'Nữ', '429 Võ Văn Kiệt, Quận 3, Bà Rịa - Vũng Tàu', '288597252303', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(300, 'Ngô Thị Bình', 'ngothibinh694@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0990788258', '1973-01-28', 'Nam', '125 Điện Biên Phủ, Gò Vấp, Bình Dương', '517220275945', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(301, 'Bùi Văn Bình', 'buivanbinh659@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0879711375', '2006-06-15', 'Nam', '73 Trần Hưng Đạo, Quận 4, Lâm Đồng', '836049338321', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(302, 'Trần Thanh Hà', 'tranthanhha837@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0548103679', '1997-01-02', 'Nữ', '57 Trần Hưng Đạo, Quận 7, Cần Thơ', '863369445703', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(303, 'Phan Đức Hương', 'phanduchuong773@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0814322022', '1984-06-25', 'Nữ', '111 Nguyễn Thị Minh Khai, Quận 10, Cần Thơ', '385808542275', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(304, 'Bùi Anh Nhung', 'buianhnhung802@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0372556922', '1960-11-08', 'Nữ', '447 Nguyễn Thị Minh Khai, Quận 2, Kiên Giang', '117158944508', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(305, 'Nguyễn Thanh Hà', 'nguyenthanhha123@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0525385910', '1953-09-05', 'Nữ', '364 Võ Văn Kiệt, Quận 7, Hà Nội', '906092169930', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(306, 'Đặng Hữu Anh', 'danghuuanh772@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0313808353', '1996-08-21', 'Nữ', '370 Lê Thánh Tôn, Quận 6, Quảng Nam', '369198586787', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(307, 'Trần Hữu Dung', 'tranhuudung762@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0554023926', '1983-11-01', 'Nữ', '455 Cách Mạng Tháng 8, Bình Thạnh, Kiên Giang', '824371623622', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(308, 'Trần Anh Linh', 'trananhlinh637@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0878997425', '1952-05-08', 'Nữ', '198 Võ Văn Kiệt, Tân Bình, Quảng Nam', '504415687013', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(309, 'Đặng Văn Nga', 'dangvannga442@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0388895440', '1988-11-06', 'Nữ', '286 Nguyễn Huệ, Bình Thạnh, Bà Rịa - Vũng Tàu', '628785984288', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(310, 'Phạm Thành Nga', 'phamthanhnga431@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0824061942', '1988-07-17', 'Nữ', '159 Lê Thánh Tôn, Quận 10, Quảng Nam', '398461989409', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(311, 'Đỗ Phương Linh', 'dophuonglinh860@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0859436260', '2003-09-04', 'Nữ', '397 Điện Biên Phủ, Quận 3, Thanh Hóa', '223919307395', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(312, 'Trần Thành Linh', 'tranthanhlinh164@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0797444126', '1970-01-02', 'Nữ', '307 Hai Bà Trưng, Phú Nhuận, Hải Phòng', '606628456443', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(313, 'Dương Phương Hùng', 'duongphuonghung479@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0321928587', '1959-08-02', 'Nam', '112 Võ Văn Kiệt, Quận 7, Nghệ An', '885810437249', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(314, 'Bùi Hoàng Linh', 'buihoanglinh786@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0885481260', '1969-06-30', 'Nữ', '142 Võ Văn Kiệt, Quận 7, Đà Nẵng', '501933332776', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(315, 'Trần Phương Đạt', 'tranphuongdat166@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0971333575', '2006-03-11', 'Nam', '78 Lê Lợi, Quận 9, Thừa Thiên Huế', '557097969946', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(316, 'Hoàng Thành Tuấn', 'hoangthanhtuan235@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0953567125', '1987-04-22', 'Nam', '208 Hai Bà Trưng, Quận 6, Thanh Hóa', '967008744010', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(317, 'Hoàng Quốc Dũng', 'hoangquocdung185@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0337907748', '1961-11-20', 'Nam', '86 Lý Thường Kiệt, Gò Vấp, TP.HCM', '800414914123', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(318, 'Huỳnh Văn Trung', 'huynhvantrung958@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0317918882', '1983-06-17', 'Nam', '91 Nguyễn Thị Minh Khai, Quận 4, Bình Dương', '318274027233', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(319, 'Huỳnh Thanh Trung', 'huynhthanhtrung556@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0994858038', '1969-01-13', 'Nam', '450 Hai Bà Trưng, Quận 8, Bà Rịa - Vũng Tàu', '551996129338', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(320, 'Phạm Hữu Nga', 'phamhuunga629@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0761515088', '1972-01-30', 'Nữ', '165 Lý Thường Kiệt, Thủ Đức, Thanh Hóa', '877822652251', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(321, 'Bùi Anh Hải', 'buianhhai28@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0754649703', '2000-10-31', 'Nam', '374 Lê Lợi, Quận 2, Thanh Hóa', '311537854114', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(322, 'Nguyễn Quốc Ngọc', 'nguyenquocngoc163@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0764044374', '1957-02-03', 'Nữ', '147 Lê Thánh Tôn, Quận 1, Hải Phòng', '140426817383', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(323, 'Dương Đức Ngọc', 'duongducngoc458@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0835704911', '2006-06-21', 'Nữ', '209 Cách Mạng Tháng 8, Thủ Đức, Hà Nội', '842939261761', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(324, 'Huỳnh Thanh Long', 'huynhthanhlong473@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0999154036', '1980-05-22', 'Nam', '218 Trần Hưng Đạo, Quận 6, Cần Thơ', '687122318279', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(325, 'Dương Văn Linh', 'duongvanlinh189@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0798894161', '1956-09-30', 'Nữ', '261 Lý Thường Kiệt, Phú Nhuận, Bà Rịa - Vũng Tàu', '336037755178', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:47', '2025-11-04 17:55:47'),
(326, 'Nguyễn Bảo Cường', 'nguyenbaocuong28@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0934484366', '2004-01-19', 'Nam', '65 Nguyễn Huệ, Tân Bình, TP.HCM', '684438550603', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(327, 'Võ Thị Hà', 'vothiha478@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0821365378', '1979-06-19', 'Nữ', '387 Trần Hưng Đạo, Quận 6, Hà Nội', '908820421408', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(328, 'Võ Quốc Phong', 'voquocphong138@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0877850217', '1996-07-15', 'Nam', '395 Trần Hưng Đạo, Quận 1, Bình Dương', '272174356858', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(329, 'Huỳnh Phương Hùng', 'huynhphuonghung240@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0561463150', '2003-10-03', 'Nam', '101 Điện Biên Phủ, Quận 5, Khánh Hòa', '713315563887', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(330, 'Võ Phương Phong', 'vophuongphong439@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0352217944', '1951-10-17', 'Nam', '419 Nguyễn Huệ, Tân Bình, Đồng Nai', '898914748741', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(331, 'Vũ Hữu Tâm', 'vuhuutam393@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0310819314', '2006-05-11', 'Nữ', '23 Lê Thánh Tôn, Quận 1, Thừa Thiên Huế', '474844893856', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(332, 'Hoàng Hoàng Hương', 'hoanghoanghuong88@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0840481676', '1959-03-31', 'Nữ', '412 Lê Lợi, Quận 6, Thừa Thiên Huế', '479131408123', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(333, 'Đỗ Bảo Quân', 'dobaoquan801@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0996710441', '1987-01-11', 'Nam', '310 Nguyễn Huệ, Quận 4, Thừa Thiên Huế', '724881543888', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(334, 'Lê Hoàng Hà', 'lehoangha691@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0349533093', '1962-04-23', 'Nữ', '386 Lê Lợi, Gò Vấp, Đồng Nai', '497556470604', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(335, 'Bùi Đức Lan', 'buiduclan838@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0585582353', '1997-06-07', 'Nữ', '187 Nguyễn Huệ, Quận 10, Quảng Nam', '852284183610', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(336, 'Vũ Văn Hoa', 'vuvanhoa712@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0951472957', '1964-06-19', 'Nữ', '417 Lê Thánh Tôn, Quận 3, Bà Rịa - Vũng Tàu', '582875024011', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(337, 'Đỗ Khánh Hùng', 'dokhanhhung888@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0999668704', '1969-04-04', 'Nam', '82 Lê Thánh Tôn, Phú Nhuận, Quảng Nam', '964003312360', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(338, 'Trần Hữu Ngọc', 'tranhuungoc682@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0333492690', '2005-08-25', 'Nữ', '391 Hai Bà Trưng, Quận 9, Bà Rịa - Vũng Tàu', '739614787923', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(339, 'Võ Bảo Vy', 'vobaovy44@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0958785204', '1988-01-12', 'Nữ', '75 Hai Bà Trưng, Quận 7, Lâm Đồng', '373272663200', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(340, 'Hồ Khánh An', 'hokhanhan912@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0931409767', '1958-12-04', 'Nam', '375 Nguyễn Thị Minh Khai, Quận 10, Quảng Nam', '823787931539', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(341, 'Phan Văn Nhung', 'phanvannhung187@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0527212033', '1950-12-09', 'Nữ', '345 Võ Văn Kiệt, Bình Thạnh, Nghệ An', '857374703257', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(342, 'Hồ Văn Linh', 'hovanlinh81@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0734739045', '1963-03-13', 'Nữ', '14 Lê Lợi, Quận 4, Bình Dương', '477860722715', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(343, 'Vũ Hoàng Chi', 'vuhoangchi775@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0815887840', '1952-02-01', 'Nữ', '306 Trần Hưng Đạo, Quận 7, Cần Thơ', '899615512609', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(344, 'Võ Anh Hải', 'voanhhai734@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0322244093', '2008-09-06', 'Nam', '106 Lý Thường Kiệt, Quận 1, Thanh Hóa', '301762045872', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(345, 'Lý Văn Anh', 'lyvananh939@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0815886318', '1977-11-25', 'Nữ', '157 Lê Lợi, Quận 1, Đồng Nai', '130503955312', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(346, 'Lê Gia Tâm', 'legiatam974@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0731495240', '1954-07-09', 'Nam', '337 Lê Thánh Tôn, Tân Bình, Đà Nẵng', '590872257241', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(347, 'Bùi Thanh Nhung', 'buithanhnhung782@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0955264716', '1987-12-17', 'Nữ', '55 Trần Hưng Đạo, Phú Nhuận, Cần Thơ', '423089543324', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(348, 'Hoàng Khánh Cường', 'hoangkhanhcuong832@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0834577841', '1979-05-06', 'Nam', '427 Trần Hưng Đạo, Quận 1, Đồng Nai', '870997946601', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(349, 'Phạm Thu Tâm', 'phamthutam810@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0333325050', '1969-09-22', 'Nữ', '454 Hai Bà Trưng, Quận 5, Bình Dương', '985739008253', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(350, 'Nguyễn Đức Tâm', 'nguyenductam579@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0924300031', '1954-05-13', 'Nữ', '32 Hai Bà Trưng, Quận 3, Quảng Nam', '214018532619', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(351, 'Hồ Thu Tâm', 'hothutam38@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0861276023', '1982-08-23', 'Nữ', '475 Điện Biên Phủ, Quận 6, TP.HCM', '301741331414', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(352, 'Phạm Minh Quân', 'phamminhquan510@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0986695647', '1970-02-16', 'Nam', '235 Võ Văn Kiệt, Phú Nhuận, Hải Phòng', '120069335841', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(353, 'Bùi Phương Khoa', 'buiphuongkhoa629@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0350368484', '1981-01-10', 'Nam', '91 Nguyễn Thị Minh Khai, Tân Bình, Lâm Đồng', '831383853735', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(354, 'Ngô Thanh Nga', 'ngothanhnga68@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0748607835', '1960-06-19', 'Nữ', '167 Điện Biên Phủ, Quận 7, Thanh Hóa', '839232576341', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(355, 'Bùi Hữu Thảo', 'buihuuthao467@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0885925822', '2002-09-08', 'Nữ', '396 Lý Thường Kiệt, Gò Vấp, Cần Thơ', '313223665440', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(356, 'Hoàng Bảo Phương', 'hoangbaophuong518@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0752507986', '2007-02-04', 'Nữ', '323 Lê Thánh Tôn, Quận 9, Khánh Hòa', '938530628910', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(357, 'Hoàng Gia Long', 'hoanggialong844@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0886592412', '1987-06-17', 'Nam', '180 Hai Bà Trưng, Quận 3, TP.HCM', '108742092917', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(358, 'Đỗ Thị Hoa', 'dothihoa454@patient.com', '$2a$10$lQ/0graL5Ox6palwuVcosOzsv1ZffYZR80NCnyWkwXUEiAa/UOrOG', '0765599945', '1968-10-01', 'Nữ', '417 Trần Hưng Đạo, Quận 4, Kiên Giang', '614515953610', NULL, 1, NULL, 'Hoạt động', 0, NULL, '2025-11-04 17:55:48', '2025-11-04 17:55:48'),
(359, 'Minh Hoanh', 'hoanhuynh1210@gmail.com', '$2a$10$uLMon0fTP54fwYZOpjJMUOif/wJaufkRi/dDCTi1egMLY/2QeO.wG', '0373502953', '2003-09-21', 'Nam', 'Bình Dương', '092817283921', NULL, 1, NULL, 'Hoạt động', 0, '5f01a58cff74a74295b24c048e12f21510b4f30329b7a123d8914ef010861541', '2025-11-15 17:47:02', '2025-11-15 17:48:22');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `nguoi_than`
--

CREATE TABLE `nguoi_than` (
  `id` int(11) NOT NULL,
  `nguoi_dung_id` int(11) NOT NULL COMMENT 'ID người dùng sở hữu (người đặt lịch)',
  `ho_ten` varchar(100) NOT NULL COMMENT 'Họ tên người thân',
  `ngay_sinh` date DEFAULT NULL COMMENT 'Ngày sinh người thân',
  `gioi_tinh` enum('Nam','Nữ','Khác') DEFAULT 'Khác',
  `so_dien_thoai` varchar(15) DEFAULT NULL COMMENT 'Số điện thoại người thân',
  `dia_chi` text DEFAULT NULL COMMENT 'Địa chỉ người thân',
  `cccd` varchar(12) DEFAULT NULL COMMENT 'Số CCCD người thân',
  `quan_he` varchar(50) NOT NULL COMMENT 'Quan hệ với người dùng (Cha/mẹ, Con, Vợ/chồng, Anh/chị/em, Bạn bè, Khác)',
  `ghi_chu` text DEFAULT NULL COMMENT 'Ghi chú về người thân (tiền sử bệnh, dị ứng, v.v.)',
  `trang_thai` enum('Hoạt động','Đã xóa') DEFAULT 'Hoạt động',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Quản lý thông tin người thân để đặt lịch khám';

--
-- Đang đổ dữ liệu cho bảng `nguoi_than`
--

INSERT INTO `nguoi_than` (`id`, `nguoi_dung_id`, `ho_ten`, `ngay_sinh`, `gioi_tinh`, `so_dien_thoai`, `dia_chi`, `cccd`, `quan_he`, `ghi_chu`, `trang_thai`, `created_at`, `updated_at`) VALUES
(1, 134, 'Nguyễn Z ', '1988-01-01', 'Nam', '0928716821', 'Ninh Hải', '098283872637', 'Anh/Chị', 'Đã từng đặt lịch khám ngày 3/11/2025', 'Hoạt động', '2025-11-02 20:54:23', '2025-11-02 20:54:23'),
(2, 134, 'Nguyễn X', '1898-01-01', 'Nam', '0987654321', 'ninh hải', '098637281625', 'Anh/Chị', 'Đã từng đặt lịch khám ngày 3/11/2025', 'Hoạt động', '2025-11-02 20:59:44', '2025-11-02 20:59:44'),
(3, 134, 'ABC', '2002-01-01', 'Nữ', '768835624', 'binhduong', '098372842374', 'Em', 'Đã từng đặt lịch khám ngày 3/11/2025', 'Hoạt động', '2025-11-02 21:03:52', '2025-11-02 21:03:52'),
(4, 134, 'ABCD', '2001-02-01', 'Nam', '0928216511', 'TDM', '093843903943', 'Anh/Chị', 'Đã từng đặt lịch khám ngày 3/11/2025', 'Hoạt động', '2025-11-03 07:39:08', '2025-11-03 07:39:08'),
(5, 134, 'ABCS', '2000-09-01', 'Nữ', '0982615271', 'TDM BD', '098267182983', 'Em', 'Đã từng đặt lịch khám ngày 3/11/2025', 'Hoạt động', '2025-11-03 07:43:14', '2025-11-03 07:43:14'),
(6, 134, 'ÂBDC', '2000-02-01', 'Nữ', '0982762718', 'TDM', '091827182928', 'Em', 'Đã từng đặt lịch khám ngày 3/11/2025', 'Hoạt động', '2025-11-03 07:54:43', '2025-11-03 07:54:43'),
(7, 134, 'ASDFGZ', '1992-12-12', 'Nữ', '0932718276', 'TDM', '098217283647', 'Ông', 'Đã từng đặt lịch khám ngày 3/11/2025', 'Hoạt động', '2025-11-03 08:59:24', '2025-11-03 08:59:24'),
(8, 141, 'Nguyễn Bé Nụ', '2015-02-01', 'Nữ', '0956734523', 'khanh hoa', '095678345234', 'Con', 'Đã từng đặt lịch khám ngày 3/11/2025', 'Hoạt động', '2025-11-03 14:20:55', '2025-11-03 14:20:55'),
(9, 141, 'Huỳnh Thị Bé Nụ', '2014-02-09', 'Nữ', '0928372812', 'Bình Dương', '029384829283', 'Mẹ', 'Đã từng đặt lịch khám ngày 9/11/2025', 'Hoạt động', '2025-11-09 07:24:53', '2025-11-09 07:24:53'),
(10, 141, 'Huỳnh Hạnh', '2001-01-01', 'Nam', '0281632712', 'BINH DƯƠNG', '029387273829', 'Mẹ', 'Đã từng đặt lịch khám ngày 10/11/2025', 'Hoạt động', '2025-11-10 16:56:51', '2025-11-10 16:56:51'),
(11, 141, 'Đỗ Thị Tấm', '2001-02-10', 'Nữ', '0928176271', 'SÀI GÒN', '039283728821', 'Bà', 'Đã từng đặt lịch khám ngày 11/11/2025', 'Hoạt động', '2025-11-11 16:28:22', '2025-11-11 16:28:22'),
(12, 141, 'Trần Thị Cám', '2011-11-11', 'Nữ', '0967355673', 'THỦ DẦU MỘT', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 11/11/2025', 'Hoạt động', '2025-11-11 16:43:35', '2025-11-11 16:43:35'),
(13, 141, 'Trần Thị Cám', '2001-02-01', 'Nữ', '0291872821', 'Bình Tân', '098345634652', 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:10:12', '2025-11-11 17:10:12'),
(14, 141, 'ABCDSAB', '2000-01-01', 'Nam', '0291218192', 'ACDS', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:22:04', '2025-11-11 17:22:04'),
(15, 141, 'ABCDSAB', '2000-01-01', 'Nam', '0291218192', 'ACDS', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:22:06', '2025-11-11 17:22:06'),
(16, 141, 'ASCFBS', '2001-10-10', 'Nam', '0291829128', 'TÂN UYÊN', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:23:13', '2025-11-11 17:23:13'),
(17, 141, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:26:39', '2025-11-11 17:26:39'),
(18, 141, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:27:02', '2025-11-11 17:27:02'),
(19, 141, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:30:13', '2025-11-11 17:30:13'),
(20, 141, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:30:15', '2025-11-11 17:30:15'),
(21, 141, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:30:16', '2025-11-11 17:30:16'),
(22, 141, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:30:16', '2025-11-11 17:30:16'),
(23, 141, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:30:29', '2025-11-11 17:30:29'),
(24, 141, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:30:31', '2025-11-11 17:30:31'),
(25, 141, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:30:31', '2025-11-11 17:30:31'),
(26, 141, 'AWDSDF', '2000-11-15', 'Nam', '0293929121', 'BÁI ÁI', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:30:31', '2025-11-11 17:30:31'),
(27, 141, 'Huỳnh Nhân', '2001-10-10', 'Nam', '0298718271', 'Tân Uyên', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:31:40', '2025-11-11 17:31:40'),
(28, 141, 'Huỳnh Nhân', '2001-10-10', 'Nam', '0298718271', 'Tân Uyên', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 17:33:16', '2025-11-11 17:33:16'),
(29, 141, 'QWERT', '2000-11-22', 'Nam', '0918726181', 'DĨ AN', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 12/11/2025', 'Hoạt động', '2025-11-11 18:28:25', '2025-11-11 18:28:25'),
(30, 359, 'Đỗ Thị Lan', '2012-01-01', 'Nữ', '0392836452', 'TDM', NULL, 'Khác', 'Đã từng đặt lịch khám ngày 16/11/2025', 'Hoạt động', '2025-11-15 17:49:47', '2025-11-15 17:49:47');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `phongkham`
--

CREATE TABLE `phongkham` (
  `id` int(11) NOT NULL,
  `ma_phong` varchar(20) NOT NULL,
  `ten_phong` varchar(100) NOT NULL,
  `chuyen_khoa_id` int(11) DEFAULT NULL,
  `bac_si_phu_trach` int(11) DEFAULT NULL,
  `tang` int(11) DEFAULT NULL,
  `trang_thai` enum('Sẵn sàng','Đang sử dụng','Bảo trì') DEFAULT 'Sẵn sàng',
  `ghi_chu` text DEFAULT NULL,
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `phongkham`
--

INSERT INTO `phongkham` (`id`, `ma_phong`, `ten_phong`, `chuyen_khoa_id`, `bac_si_phu_trach`, `tang`, `trang_thai`, `ghi_chu`, `ngay_tao`) VALUES
(1, 'P101', 'Phòng Khám Tim Mạch 1', 1, 13, 1, 'Sẵn sàng', NULL, '2025-10-04 16:45:37'),
(2, 'P102', 'Phòng Khám Tim Mạch 2', 1, 21, 1, 'Sẵn sàng', NULL, '2025-10-04 16:45:37'),
(3, 'P201', 'Phòng Khám Nhi 1', 3, NULL, 2, 'Sẵn sàng', NULL, '2025-10-04 16:45:37'),
(4, 'P202', 'Phòng Khám Nhi 2', 3, NULL, 2, 'Sẵn sàng', NULL, '2025-10-04 16:45:37'),
(5, 'P301', 'Phòng Khám Chỉnh Hình 1', 4, NULL, 3, 'Sẵn sàng', NULL, '2025-10-04 16:45:37');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `thanhtoan`
--

CREATE TABLE `thanhtoan` (
  `id` int(11) NOT NULL,
  `ma_thanh_toan` varchar(20) NOT NULL,
  `dat_lich_id` int(11) DEFAULT NULL,
  `benh_nhan_id` int(11) NOT NULL,
  `tong_tien` decimal(10,2) NOT NULL,
  `tien_kham` decimal(10,2) DEFAULT 0.00,
  `tien_thuoc` decimal(10,2) DEFAULT 0.00,
  `tien_dich_vu` decimal(10,2) DEFAULT 0.00,
  `giam_gia` decimal(10,2) DEFAULT 0.00,
  `bao_hiem_chi_tra` decimal(10,2) DEFAULT 0.00,
  `benh_nhan_tra` decimal(10,2) NOT NULL,
  `phuong_thuc_thanh_toan` enum('Tiền mặt','Chuyển khoản','Thẻ','Ví điện tử','VNPay','MoMo','ZaloPay') DEFAULT 'Tiền mặt',
  `trang_thai` enum('Chưa thanh toán','Đã thanh toán','Hoàn tiền') DEFAULT 'Chưa thanh toán',
  `ngay_thanh_toan` datetime DEFAULT NULL,
  `nguoi_thu` int(11) DEFAULT NULL,
  `ghi_chu` text DEFAULT NULL,
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp(),
  `loai_thanh_toan` enum('Tại quầy','Online') DEFAULT 'Tại quầy' COMMENT 'Phương thức thanh toán',
  `loai_dich_vu` enum('Khám thường','Khám xin việc','Khám định kỳ') NOT NULL DEFAULT 'Khám thường' COMMENT 'Loại dịch vụ',
  `payment_gateway` varchar(50) DEFAULT NULL COMMENT 'Cổng thanh toán: VNPay, MoMo, ZaloPay',
  `transaction_id` varchar(100) DEFAULT NULL COMMENT 'Mã giao dịch từ cổng thanh toán',
  `payment_metadata` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL COMMENT 'Thông tin chi tiết từ VNPay/MoMo' CHECK (json_valid(`payment_metadata`)),
  `invoice_url` varchar(500) DEFAULT NULL COMMENT 'Link hóa đơn điện tử',
  `kham_xin_viec_id` int(11) DEFAULT NULL COMMENT 'ID khám xin việc nếu có',
  `kham_dinh_ky_id` int(11) DEFAULT NULL COMMENT 'ID khám định kỳ nếu có'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `thanhtoan`
--

INSERT INTO `thanhtoan` (`id`, `ma_thanh_toan`, `dat_lich_id`, `benh_nhan_id`, `tong_tien`, `tien_kham`, `tien_thuoc`, `tien_dich_vu`, `giam_gia`, `bao_hiem_chi_tra`, `benh_nhan_tra`, `phuong_thuc_thanh_toan`, `trang_thai`, `ngay_thanh_toan`, `nguoi_thu`, `ghi_chu`, `ngay_tao`, `loai_thanh_toan`, `loai_dich_vu`, `payment_gateway`, `transaction_id`, `payment_metadata`, `invoice_url`, `kham_xin_viec_id`, `kham_dinh_ky_id`) VALUES
(1, '', 1, 6, 766570.00, 766570.00, 0.00, 0.00, 0.00, 0.00, 766570.00, 'Tiền mặt', 'Đã thanh toán', '2025-11-01 04:05:12', NULL, NULL, '2025-10-31 13:12:37', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(39, 'TT1761917090585465', 2, 6, 1015594.00, 200000.00, 0.00, 815594.00, 0.00, 0.00, 1015594.00, 'Chuyển khoản', 'Đã thanh toán', '2025-10-31 07:05:12', NULL, NULL, '2025-10-31 13:24:50', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(40, 'TT1761917090607236', 3, 6, 855221.00, 200000.00, 0.00, 655221.00, 0.00, 0.00, 855221.00, 'Chuyển khoản', 'Đã thanh toán', '2025-10-30 07:05:12', NULL, NULL, '2025-10-31 13:24:50', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(41, 'TT1761917090614399', 4, 6, 1090229.00, 200000.00, 0.00, 890229.00, 0.00, 0.00, 1090229.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-29 04:05:12', NULL, NULL, '2025-10-31 13:24:50', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(42, 'TT1761917090624111', 5, 1, 1023340.00, 200000.00, 0.00, 823340.00, 0.00, 0.00, 1023340.00, 'Chuyển khoản', 'Đã thanh toán', '2025-10-28 05:05:12', NULL, NULL, '2025-10-31 13:24:50', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(43, 'TT1761917090629668', 6, 7, 920977.00, 200000.00, 0.00, 720977.00, 0.00, 0.00, 920977.00, 'Chuyển khoản', 'Đã thanh toán', '2025-10-27 08:05:12', NULL, NULL, '2025-10-31 13:24:50', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(44, 'TT1761917090640893', 7, 1, 581036.00, 200000.00, 0.00, 381036.00, 0.00, 0.00, 581036.00, 'Chuyển khoản', 'Đã thanh toán', '2025-10-26 06:05:12', NULL, NULL, '2025-10-31 13:24:50', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(45, 'TT1761917090652652', 9, 1, 885224.00, 200000.00, 0.00, 685224.00, 0.00, 0.00, 885224.00, 'Chuyển khoản', 'Đã thanh toán', '2025-11-01 07:05:12', NULL, NULL, '2025-10-31 13:24:50', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(46, 'TT1761917090658109', 11, 7, 449683.00, 200000.00, 0.00, 249683.00, 0.00, 0.00, 449683.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-31 08:05:12', NULL, NULL, '2025-10-31 13:24:50', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(47, 'TT1761917090663123', 12, 11, 1717844.00, 200000.00, 0.00, 1517844.00, 0.00, 0.00, 1717844.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-30 07:05:12', NULL, NULL, '2025-10-31 13:24:50', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(48, 'TT1761917090668517', 17, 1, 564366.00, 200000.00, 0.00, 364366.00, 0.00, 0.00, 564366.00, 'Chuyển khoản', 'Đã thanh toán', '2025-10-29 06:05:12', NULL, NULL, '2025-10-31 13:24:50', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(49, 'TT17619336899259854', 13, 6, 924972.00, 200000.00, 0.00, 724972.00, 0.00, 0.00, 924972.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-28 07:05:12', NULL, NULL, '2025-10-31 18:01:29', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(50, 'TT17619336899593864', 14, 73, 1113106.00, 200000.00, 0.00, 913106.00, 0.00, 0.00, 1113106.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-27 03:05:12', NULL, NULL, '2025-10-31 18:01:29', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(51, 'TT17619336899638583', 15, 73, 878264.00, 200000.00, 0.00, 678264.00, 0.00, 0.00, 878264.00, 'Chuyển khoản', 'Đã thanh toán', '2025-10-26 05:05:12', NULL, NULL, '2025-10-31 18:01:29', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(52, 'TT1761934628215849', 511, 48, 1959924.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1959924.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-29 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(53, 'TT1761934628289739', 512, 1, 1640370.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1640370.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-26 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(54, 'TT1761934628309909', 513, 9, 1870765.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1870765.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-30 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(55, 'TT1761934628325695', 514, 8, 950092.00, 0.00, 0.00, 0.00, 0.00, 0.00, 950092.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-30 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(56, 'TT1761934628337443', 515, 53, 1432684.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1432684.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-31 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(57, 'TT1761934628348565', 516, 53, 1726362.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1726362.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-28 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(58, 'TT1761934628359355', 517, 8, 551041.00, 0.00, 0.00, 0.00, 0.00, 0.00, 551041.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-26 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(59, 'TT1761934628371740', 518, 46, 1369993.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1369993.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-28 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(60, 'TT1761934628381450', 519, 52, 1256551.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1256551.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-28 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(61, 'TT1761934628392316', 520, 2, 1714629.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1714629.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-31 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(62, 'TT1761934628402313', 521, 6, 613396.00, 0.00, 0.00, 0.00, 0.00, 0.00, 613396.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-29 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(63, 'TT1761934628411759', 522, 46, 752482.00, 0.00, 0.00, 0.00, 0.00, 0.00, 752482.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-29 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(64, 'TT1761934628423763', 523, 51, 606477.00, 0.00, 0.00, 0.00, 0.00, 0.00, 606477.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-31 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(65, 'TT1761934628434344', 524, 50, 962536.00, 0.00, 0.00, 0.00, 0.00, 0.00, 962536.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-30 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(66, 'TT1761934628444138', 525, 11, 1160950.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1160950.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-27 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(67, 'TT1761934628454160', 526, 48, 1884308.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1884308.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-26 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(68, 'TT1761934628466797', 527, 49, 1039101.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1039101.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-28 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(69, 'TT1761934628476155', 528, 48, 1611362.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1611362.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-27 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(70, 'TT1761934628488982', 529, 50, 1118924.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1118924.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-26 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(71, 'TT1761934628498507', 530, 53, 1172035.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1172035.00, 'Tiền mặt', 'Đã thanh toán', '2025-10-26 01:17:08', NULL, NULL, '2025-10-31 18:17:08', 'Tại quầy', 'Khám thường', NULL, NULL, NULL, NULL, NULL, NULL),
(72, 'TT-AD91C125', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"AAAAAAA\",\"vi_tri\":\"AAAA\"}', '2025-11-12 06:32:49', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(73, 'TT-DD56E92D', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"AAAAAAA\",\"vi_tri\":\"AAAA\"}', '2025-11-12 06:34:15', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(74, 'TT-232977DC', NULL, 141, 800000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 800000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i xu???t kh???u lao ?????ng\",\"loai_hinh\":\"Xu???t kh???u lao ?????ng\",\"loai_kham\":\"Khám sức khỏe xuất khẩu lao động\",\"cong_ty\":\"aaa\",\"vi_tri\":\"aaaa\"}', '2025-11-12 06:35:10', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(75, 'TT-DBC26CBD', NULL, 141, 800000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 800000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i xu???t kh???u lao ?????ng\",\"loai_hinh\":\"Xu???t kh???u lao ?????ng\",\"loai_kham\":\"Khám sức khỏe xuất khẩu lao động\",\"cong_ty\":\"aaa\",\"vi_tri\":\"aaaa\"}', '2025-11-12 06:35:19', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(76, 'TT-9662D3EB', NULL, 141, 500000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 500000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m s???c kh???e t???ng qu??t\",\"loai_hinh\":\"T???ng qu??t\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aa\",\"vi_tri\":\"aa\"}', '2025-11-12 06:39:10', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(77, 'TT-D7A1674F', NULL, 141, 500000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 500000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m s???c kh???e t???ng qu??t\",\"loai_hinh\":\"T???ng qu??t\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aa\",\"vi_tri\":\"aa\"}', '2025-11-12 06:40:07', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(78, 'TT-771FFAD7', NULL, 141, 500000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 500000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m s???c kh???e t???ng qu??t\",\"loai_hinh\":\"T???ng qu??t\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aaa\",\"vi_tri\":\"aaa\"}', '2025-11-12 06:44:17', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(79, 'TT-C08B682F', NULL, 141, 500000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 500000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m s???c kh???e t???ng qu??t\",\"loai_hinh\":\"T???ng qu??t\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aaa\",\"vi_tri\":\"aaa\"}', '2025-11-12 07:29:21', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(80, 'TT-E25562B3', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aaaa\",\"vi_tri\":\"aaa\"}', '2025-11-12 07:29:55', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(81, 'TT-A1920D31', NULL, 141, 800000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 800000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i xu???t kh???u lao ?????ng\",\"loai_hinh\":\"Xu???t kh???u lao ?????ng\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"ưertwert\",\"vi_tri\":\"ưertwert\"}', '2025-11-12 08:57:57', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(82, 'TT-414D6FF4', NULL, 141, 800000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 800000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i xu???t kh???u lao ?????ng\",\"loai_hinh\":\"Xu???t kh???u lao ?????ng\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"AAA\",\"vi_tri\":\"AAA\"}', '2025-11-12 09:24:36', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(83, 'TT-A405DCED', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aaa\",\"vi_tri\":\"aa\"}', '2025-11-12 09:26:42', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(84, 'TT-FE68A07A', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aaaa\",\"vi_tri\":\"aaaa\"}', '2025-11-12 09:36:16', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(85, 'TT-AB514691', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aaaa\",\"vi_tri\":\"aaa\"}', '2025-11-12 09:38:59', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(86, 'TT-D67E2323', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"REDBULL\",\"vi_tri\":\"TESTER\"}', '2025-11-12 09:45:18', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(87, 'TT-354A3C03', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aaaa\",\"vi_tri\":\"saaaaa\"}', '2025-11-12 10:13:30', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(88, 'TT-FBECA562', NULL, 141, 800000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 800000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i xu???t kh???u lao ?????ng\",\"loai_hinh\":\"Xu???t kh???u lao ?????ng\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"FPT Software\",\"vi_tri\":\"Software Engineer\"}', '2025-11-12 10:29:03', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(89, 'TT-CE7B2C9E', NULL, 141, 800000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 800000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i xu???t kh???u lao ?????ng\",\"loai_hinh\":\"Xu???t kh???u lao ?????ng\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"FPT Software\",\"vi_tri\":\"Software Engineer\"}', '2025-11-12 10:42:18', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(90, 'TT-47897E15', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"FPT Software\",\"vi_tri\":\"Software Engineer\"}', '2025-11-12 10:50:54', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(91, 'TT-5B579D46', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"ABCD\",\"vi_tri\":\"ABCDS\"}', '2025-11-12 11:16:09', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(92, 'TT-958385F9', NULL, 141, 500000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 500000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m s???c kh???e t???ng qu??t\",\"loai_hinh\":\"T???ng qu??t\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"ÁDF\",\"vi_tri\":\"ÁDSA\"}', '2025-11-12 11:25:15', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(93, 'TT-EFB1E4F1', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"SSSSS\",\"vi_tri\":\"SSSS\"}', '2025-11-12 11:28:21', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(94, 'TT-D3A929AD', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-12 18:35:49', NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"SSSSS\",\"vi_tri\":\"SSSSS\"}', '2025-11-12 11:35:45', 'Online', 'Khám xin việc', 'VNPay', '1762947349525', '\"{\\\"vnp_Amount\\\":\\\"100000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1762947349525\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - G??i kh??m ?????c bi???t\\\",\\\"vnp_PayDate\\\":\\\"20251112113549\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1762947349525\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-D3A929AD\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1762947349525\\\"}\"', NULL, NULL, NULL),
(95, 'TT-90209841', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-12 18:44:16', NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aaaa\",\"vi_tri\":\"aaaa\"}', '2025-11-12 11:44:12', 'Online', 'Khám xin việc', 'VNPay', '1762947856127', '\"{\\\"vnp_Amount\\\":\\\"100000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1762947856127\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - G??i kh??m ?????c bi???t\\\",\\\"vnp_PayDate\\\":\\\"20251112114416\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1762947856127\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-90209841\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1762947856127\\\"}\"', NULL, NULL, NULL),
(96, 'TT-7C6A2051', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aaa\",\"vi_tri\":\"aaaa\"}', '2025-11-12 11:48:13', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(97, 'TT-2EA16499', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-12 18:54:18', NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aaaa\",\"vi_tri\":\"aaaaa\"}', '2025-11-12 11:54:16', 'Online', 'Khám xin việc', 'VNPay', '1762948458117', '\"{\\\"vnp_Amount\\\":\\\"100000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1762948458117\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - G??i kh??m ?????c bi???t\\\",\\\"vnp_PayDate\\\":\\\"20251112115418\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1762948458117\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-2EA16499\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1762948458117\\\"}\"', NULL, NULL, NULL),
(98, 'TT-2497022E', NULL, 141, 500000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 500000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-12 18:54:46', NULL, '{\"ten_goi\":\"G??i kh??m s???c kh???e t???ng qu??t\",\"loai_hinh\":\"T???ng qu??t\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"sass\",\"vi_tri\":\"aaaa\"}', '2025-11-12 11:54:45', 'Online', 'Khám xin việc', 'VNPay', '1762948486653', '\"{\\\"vnp_Amount\\\":\\\"50000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1762948486653\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - G??i kh??m s???c kh???e t???ng qu??t\\\",\\\"vnp_PayDate\\\":\\\"20251112115446\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1762948486653\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-2497022E\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1762948486653\\\"}\"', NULL, NULL, NULL),
(99, 'TT-C2CB8B2B', NULL, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-12 19:01:50', NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aaaaa\",\"vi_tri\":\"aaaaa\"}', '2025-11-12 12:01:48', 'Online', 'Khám xin việc', 'VNPay', '1762948910548', '\"{\\\"vnp_Amount\\\":\\\"100000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1762948910548\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - G??i kh??m ?????c bi???t\\\",\\\"vnp_PayDate\\\":\\\"20251112120150\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1762948910548\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-C2CB8B2B\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1762948910548\\\"}\"', NULL, NULL, NULL),
(100, 'TT-55284D21', 596, 141, 500000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 500000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-12 19:11:10', NULL, '{\"ten_goi\":\"G??i kh??m s???c kh???e t???ng qu??t\",\"loai_hinh\":\"T???ng qu??t\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aaa\",\"vi_tri\":\"aa\"}', '2025-11-12 12:11:07', 'Online', 'Khám xin việc', 'VNPay', '1762949470099', '\"{\\\"vnp_Amount\\\":\\\"50000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1762949470099\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - G??i kh??m s???c kh???e t???ng qu??t\\\",\\\"vnp_PayDate\\\":\\\"20251112121110\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1762949470099\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-55284D21\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1762949470099\\\"}\"', NULL, 4, NULL),
(101, 'TT-2A41B9DE', 597, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 08:28:01', NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aaahoanhas\",\"vi_tri\":\"aaahonh\"}', '2025-11-13 01:27:59', 'Online', 'Khám xin việc', 'VNPay', '1762997281822', '\"{\\\"vnp_Amount\\\":\\\"100000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1762997281822\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - G??i kh??m ?????c bi???t\\\",\\\"vnp_PayDate\\\":\\\"20251113012801\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1762997281822\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-2A41B9DE\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1762997281822\\\"}\"', NULL, 5, NULL),
(102, 'TT-ADAFB0EE', 598, 141, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 09:04:37', NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"HOÁNHHA\",\"vi_tri\":\"HSOIANSH\"}', '2025-11-13 02:04:35', 'Online', 'Khám xin việc', 'VNPay', '1762999477068', '\"{\\\"vnp_Amount\\\":\\\"100000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1762999477068\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - G??i kh??m ?????c bi???t\\\",\\\"vnp_PayDate\\\":\\\"20251113020437\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1762999477068\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-ADAFB0EE\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1762999477068\\\"}\"', NULL, 6, NULL),
(103, 'TT-94E67F0A', 599, 74, 300000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 300000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 09:16:20', NULL, '{\"ten_goi\":\"G??i kh??m l??i xe\",\"loai_hinh\":\"L??i xe\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"HOANHNE\",\"vi_tri\":\"HOANH\"}', '2025-11-13 02:16:18', 'Online', 'Khám xin việc', 'VNPay', '1763000180229', '\"{\\\"vnp_Amount\\\":\\\"30000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1763000180229\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - G??i kh??m l??i xe\\\",\\\"vnp_PayDate\\\":\\\"20251113021620\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1763000180229\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-94E67F0A\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1763000180229\\\"}\"', NULL, 7, NULL),
(104, 'TT-77C323B7', 600, 74, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 12:25:38', NULL, '{\"ten_goi\":\"G??i kh??m ?????c bi???t\",\"loai_hinh\":\"Kh??c\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aaaaa\",\"vi_tri\":\"aaaaaz\",\"ngay_kham\":\"2025-11-23\",\"gio_kham\":\"14:30\"}', '2025-11-13 05:25:36', 'Online', 'Khám xin việc', 'VNPay', '1763011538391', '\"{\\\"vnp_Amount\\\":\\\"100000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1763011538391\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - G??i kh??m ?????c bi???t\\\",\\\"vnp_PayDate\\\":\\\"20251113052538\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1763011538391\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-77C323B7\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1763011538391\\\"}\"', NULL, 8, NULL),
(105, 'TT-A4446507', 601, 74, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 13:55:01', NULL, '{\"ten_goi\":\"Gói Xuất Khẩu Lao Động\",\"loai_hinh\":\"Xuất khẩu lao động\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"\",\"vi_tri\":\"\",\"ngay_kham\":\"\",\"gio_kham\":\"\"}', '2025-11-13 06:54:58', 'Online', 'Khám xin việc', 'VNPay', '1763016901431', '\"{\\\"vnp_Amount\\\":\\\"100000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1763016901431\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - Gói Xuất Khẩu Lao Động\\\",\\\"vnp_PayDate\\\":\\\"20251113065501\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1763016901431\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-A4446507\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1763016901431\\\"}\"', NULL, 9, NULL),
(106, 'TT-8EE38DA0', NULL, 74, 100000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 100000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 15:51:54', 141, '{\"ten_goi\":\"TEST GOI\",\"loai_hinh\":\"\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"\",\"vi_tri\":\"\",\"ngay_kham\":\"\",\"gio_kham\":\"\"}', '2025-11-13 06:55:34', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(107, 'TT-EB71654D', 602, 74, 100000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 100000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 13:55:52', NULL, '{\"ten_goi\":\"TEST GOI\",\"loai_hinh\":\"\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"\",\"vi_tri\":\"\",\"ngay_kham\":\"\",\"gio_kham\":\"\"}', '2025-11-13 06:55:49', 'Online', 'Khám xin việc', 'VNPay', '1763016952223', '\"{\\\"vnp_Amount\\\":\\\"10000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1763016952223\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - TEST GOI\\\",\\\"vnp_PayDate\\\":\\\"20251113065552\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1763016952223\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-EB71654D\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1763016952223\\\"}\"', NULL, 10, NULL),
(108, 'TT-668E9D9F', NULL, 74, 500000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 500000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 13:56:12', NULL, 'Thanh toán thất bại: Giao dịch không thành công do: Khách hàng hủy giao dịch', '2025-11-13 06:56:08', 'Online', 'Khám xin việc', 'VNPay', '1763016972168', '\"{\\\"vnp_Amount\\\":\\\"50000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1763016972168\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - Gói Khám Sức Khỏe Tổng Quát\\\",\\\"vnp_PayDate\\\":\\\"20251113065612\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1763016972168\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-668E9D9F\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1763016972168\\\"}\"', NULL, NULL, NULL),
(109, 'TT-A6DE280E', NULL, 74, 500000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 500000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 16:00:03', NULL, 'Thanh toán thất bại: Giao dịch không thành công do: Khách hàng hủy giao dịch', '2025-11-13 06:58:52', 'Online', 'Khám xin việc', 'VNPay', '1763024403621', '\"{\\\"vnp_Amount\\\":\\\"50000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1763024403621\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan hoa don #109 - Khám xin việc\\\",\\\"vnp_PayDate\\\":\\\"20251113090003\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1763024403621\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-A6DE280E\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1763024403621\\\"}\"', NULL, NULL, NULL),
(110, 'TT-0E33CD40', NULL, 74, 500000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 500000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"Gói Khám Sức Khỏe Tổng Quát\",\"loai_hinh\":\"Tổng quát\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"\",\"vi_tri\":\"\",\"ngay_kham\":\"\",\"gio_kham\":\"\"}', '2025-11-13 07:00:32', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(111, 'TT-4E6D6B30', NULL, 74, 500000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 500000.00, 'Ví điện tử', 'Chưa thanh toán', NULL, NULL, '{\"ten_goi\":\"Gói Khám Sức Khỏe Tổng Quát\",\"loai_hinh\":\"Tổng quát\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"\",\"vi_tri\":\"\",\"ngay_kham\":\"\",\"gio_kham\":\"\"}', '2025-11-13 07:04:26', 'Online', 'Khám xin việc', 'VNPay', NULL, NULL, NULL, NULL, NULL),
(112, 'TT-95D68A5E', 603, 74, 800000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 800000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 14:04:59', NULL, '{\"ten_goi\":\"Gói Khám Đặc Biệt\",\"loai_hinh\":\"Khác\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"\",\"vi_tri\":\"\",\"ngay_kham\":\"\",\"gio_kham\":\"\"}', '2025-11-13 07:04:56', 'Online', 'Khám xin việc', 'VNPay', '1763017499652', '\"{\\\"vnp_Amount\\\":\\\"80000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1763017499652\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - Gói Khám Đặc Biệt\\\",\\\"vnp_PayDate\\\":\\\"20251113070459\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1763017499652\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-95D68A5E\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1763017499652\\\"}\"', NULL, 11, NULL),
(113, 'TT-4EF2C11F', 604, 74, 800000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 800000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 14:07:58', NULL, '{\"ten_goi\":\"Gói Khám Đặc Biệt\",\"loai_hinh\":\"Khác\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"\",\"vi_tri\":\"\",\"ngay_kham\":\"\",\"gio_kham\":\"\"}', '2025-11-13 07:07:54', 'Online', 'Khám xin việc', 'VNPay', '1763017678173', '\"{\\\"vnp_Amount\\\":\\\"80000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1763017678173\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - Gói Khám Đặc Biệt\\\",\\\"vnp_PayDate\\\":\\\"20251113070758\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1763017678173\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-4EF2C11F\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1763017678173\\\"}\"', NULL, 12, NULL),
(114, 'TT-E1DB0C80', 605, 74, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 15:17:43', NULL, '{\"ten_goi\":\"Gói Xuất Khẩu Lao Động\",\"loai_hinh\":\"Xuất khẩu lao động\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aa\",\"vi_tri\":\"aa\",\"ngay_kham\":\"2025-11-30\",\"gio_kham\":\"16:00\"}', '2025-11-13 08:17:42', 'Online', 'Khám xin việc', 'VNPay', '1763021863397', '\"{\\\"vnp_Amount\\\":\\\"100000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1763021863397\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - Gói Xuất Khẩu Lao Động\\\",\\\"vnp_PayDate\\\":\\\"20251113081743\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1763021863397\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-E1DB0C80\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1763021863397\\\"}\"', NULL, 13, NULL),
(115, 'TT-B2BC6A1F', 606, 74, 800000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 800000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 15:19:49', NULL, '{\"ten_goi\":\"Gói Khám Đặc Biệt\",\"loai_hinh\":\"Khác\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"zzzzz\",\"vi_tri\":\"zzzz\",\"ngay_kham\":\"2025-11-30\",\"gio_kham\":\"15:30\"}', '2025-11-13 08:19:49', 'Online', 'Khám xin việc', 'VNPay', '1763021989781', '\"{\\\"vnp_Amount\\\":\\\"80000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1763021989781\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - Gói Khám Đặc Biệt\\\",\\\"vnp_PayDate\\\":\\\"20251113081949\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1763021989781\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-B2BC6A1F\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1763021989781\\\"}\"', NULL, 14, NULL),
(116, 'TT-CBF278EF', 607, 74, 2000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 2000000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 15:23:54', NULL, '{\"ten_goi\":\"Tên gói\",\"loai_hinh\":\"Tổng quát\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"zzaza\",\"vi_tri\":\"zzzaa\",\"ngay_kham\":\"2025-11-29\",\"gio_kham\":\"16:00\"}', '2025-11-13 08:23:52', 'Online', 'Khám xin việc', 'VNPay', '1763022233997', '\"{\\\"vnp_Amount\\\":\\\"200000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1763022233997\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - Tên gói\\\",\\\"vnp_PayDate\\\":\\\"20251113082353\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1763022233997\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-CBF278EF\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1763022233997\\\"}\"', NULL, 15, NULL),
(117, 'TT-85D2B552', 608, 74, 1000000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1000000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 15:27:28', NULL, '{\"ten_goi\":\"Gói Xuất Khẩu Lao Động\",\"loai_hinh\":\"Xuất khẩu lao động\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"zád\",\"vi_tri\":\"zád\",\"ngay_kham\":\"2025-11-15\",\"gio_kham\":\"16:00\"}', '2025-11-13 08:27:27', 'Online', 'Khám xin việc', 'VNPay', '1763022448190', '\"{\\\"vnp_Amount\\\":\\\"100000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1763022448190\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - Gói Xuất Khẩu Lao Động\\\",\\\"vnp_PayDate\\\":\\\"20251113082728\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1763022448190\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-85D2B552\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1763022448190\\\"}\"', NULL, 16, NULL),
(118, 'TT-1BF7F24E', 609, 74, 300000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 300000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 15:30:04', NULL, '{\"ten_goi\":\"Gói Khám Lái Xe\",\"loai_hinh\":\"Lái xe\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"zzzaa\",\"vi_tri\":\"zzzzzz\",\"ngay_kham\":\"2025-11-16\",\"gio_kham\":\"15:30\"}', '2025-11-13 08:30:03', 'Online', 'Khám xin việc', 'VNPay', '1763022604501', '\"{\\\"vnp_Amount\\\":\\\"30000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1763022604501\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - Gói Khám Lái Xe\\\",\\\"vnp_PayDate\\\":\\\"20251113083004\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1763022604501\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-1BF7F24E\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1763022604501\\\"}\"', NULL, 17, NULL),
(119, 'TT-AD92F0C5', 610, 74, 500000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 500000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 15:32:29', NULL, '{\"ten_goi\":\"Gói Khám Sức Khỏe Tổng Quát\",\"loai_hinh\":\"Tổng quát\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"aaaaaz\",\"vi_tri\":\"aaaaz\",\"ngay_kham\":\"2025-12-07\",\"gio_kham\":\"15:00\"}', '2025-11-13 08:32:28', 'Online', 'Khám xin việc', 'VNPay', '1763022749541', '\"{\\\"vnp_Amount\\\":\\\"50000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1763022749541\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - Gói Khám Sức Khỏe Tổng Quát\\\",\\\"vnp_PayDate\\\":\\\"20251113083229\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1763022749541\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-AD92F0C5\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1763022749541\\\"}\"', NULL, 18, NULL),
(120, 'TT-FD7DC707', 611, 74, 1500000.00, 0.00, 0.00, 0.00, 0.00, 0.00, 1500000.00, 'Ví điện tử', 'Đã thanh toán', '2025-11-13 16:00:26', NULL, '{\"ten_goi\":\"Gói Khám Doanh Nghiệp\",\"loai_hinh\":\"Tổng quát\",\"loai_kham\":\"Khám sức khỏe xin việc tổng quát\",\"cong_ty\":\"hoándh\",\"vi_tri\":\"nhân viên\",\"ngay_kham\":\"2025-11-29\",\"gio_kham\":\"15:30\"}', '2025-11-13 09:00:25', 'Online', 'Khám xin việc', 'VNPay', '1763024426853', '\"{\\\"vnp_Amount\\\":\\\"150000000\\\",\\\"vnp_BankCode\\\":\\\"NCB\\\",\\\"vnp_BankTranNo\\\":\\\"VNP1763024426853\\\",\\\"vnp_CardType\\\":\\\"ATM\\\",\\\"vnp_OrderInfo\\\":\\\"Thanh toan goi kham xin viec - Gói Khám Doanh Nghiệp\\\",\\\"vnp_PayDate\\\":\\\"20251113090026\\\",\\\"vnp_ResponseCode\\\":\\\"00\\\",\\\"vnp_TmnCode\\\":\\\"DEMO\\\",\\\"vnp_TransactionNo\\\":\\\"1763024426853\\\",\\\"vnp_TransactionStatus\\\":\\\"00\\\",\\\"vnp_TxnRef\\\":\\\"TT-FD7DC707\\\",\\\"vnp_SecureHash\\\":\\\"mock_hash_1763024426853\\\"}\"', NULL, 19, NULL),
(139, 'TT-3CE08A9E', 636, 186, 250000.00, 250000.00, 0.00, 0.00, 0.00, 0.00, 250000.00, 'VNPay', 'Đã thanh toán', '2025-11-16 12:56:46', NULL, 'Thanh toán online cho chương trình khám định kỳ #36', '2025-11-16 05:56:43', 'Online', 'Khám định kỳ', 'VNPay', '1763272606175', '{\"vnp_Amount\":\"25000000\",\"vnp_BankCode\":\"NCB\",\"vnp_BankTranNo\":\"VNP1763272606175\",\"vnp_CardType\":\"ATM\",\"vnp_OrderInfo\":\"Thanh toán gói khám định kỳ: Khám tim mạch định kỳ - Chu kỳ 1 tháng\",\"vnp_PayDate\":\"20251116055646\",\"vnp_ResponseCode\":\"00\",\"vnp_TmnCode\":\"DEMO\",\"vnp_TransactionNo\":\"1763272606175\",\"vnp_TransactionStatus\":\"00\",\"vnp_TxnRef\":\"KDK139\",\"vnp_SecureHash\":\"mock_hash_1763272606175\"}', NULL, NULL, 36);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `thongbao`
--

CREATE TABLE `thongbao` (
  `id` int(11) NOT NULL,
  `ma_ticket` varchar(20) DEFAULT NULL COMMENT 'Mã ticket cho phản hồi',
  `nguoi_dung_id` int(11) NOT NULL,
  `tieu_de` varchar(200) NOT NULL,
  `noi_dung` text NOT NULL,
  `loai` enum('Hệ thống','Đặt lịch','Khám bệnh','Thanh toán','Phản hồi','Khác') DEFAULT 'Hệ thống',
  `loai_phan_hoi` enum('Khiếu nại','Góp ý','Câu hỏi','Kỹ thuật') DEFAULT NULL COMMENT 'Loại phản hồi (chỉ dùng khi loai=Phản hồi)',
  `do_uu_tien` enum('Thấp','Trung bình','Cao','Khẩn cấp') DEFAULT 'Trung bình',
  `trang_thai_phan_hoi` enum('Mới','Đang xử lý','Đã giải quyết','Đã đóng') DEFAULT 'Mới',
  `noi_dung_tra_loi` text DEFAULT NULL COMMENT 'Nội dung trả lời từ admin',
  `nguoi_tra_loi_id` int(11) DEFAULT NULL COMMENT 'ID admin trả lời',
  `ngay_tra_loi` datetime DEFAULT NULL,
  `danh_gia` int(1) DEFAULT NULL COMMENT 'Đánh giá 1-5 sao',
  `nhan_xet_danh_gia` text DEFAULT NULL,
  `da_doc` tinyint(1) DEFAULT 0,
  `lien_ket` varchar(255) DEFAULT NULL,
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp()
) ;

--
-- Đang đổ dữ liệu cho bảng `thongbao`
--

INSERT INTO `thongbao` (`id`, `ma_ticket`, `nguoi_dung_id`, `tieu_de`, `noi_dung`, `loai`, `loai_phan_hoi`, `do_uu_tien`, `trang_thai_phan_hoi`, `noi_dung_tra_loi`, `nguoi_tra_loi_id`, `ngay_tra_loi`, `danh_gia`, `nhan_xet_danh_gia`, `da_doc`, `lien_ket`, `ngay_tao`) VALUES
(1, 'TK-202510-000001', 1, 'Không thể đặt lịch hẹn', 'Tôi đã cố gắng đặt lịch hẹn nhiều lần nhưng hệ thống báo lỗi. Vui lòng kiểm tra và hỗ trợ tôi.', 'Phản hồi', 'Kỹ thuật', 'Cao', 'Mới', NULL, NULL, NULL, NULL, NULL, 0, NULL, '2025-10-13 08:25:11'),
(2, 'TK-202510-000002', 2, 'Góp ý về giao diện', 'Giao diện đặt lịch hẹn khá phức tạp, nên đơn giản hóa để người dùng dễ sử dụng hơn.', 'Phản hồi', 'Góp ý', 'Trung bình', 'Đang xử lý', 'Cảm ơn anh/chị đã góp ý. Chúng tôi sẽ cải thiện giao diện trong phiên bản tiếp theo.', NULL, '2025-10-13 14:55:11', NULL, NULL, 0, NULL, '2025-10-13 07:25:11'),
(3, 'TK-202510-000003', 1, 'Câu hỏi về thanh toán', 'Tôi muốn biết phòng khám có hỗ trợ thanh toán qua ví điện tử không?', 'Phản hồi', 'Câu hỏi', 'Thấp', 'Đã giải quyết', 'Hiện tại chúng tôi đã hỗ trợ thanh toán qua VNPay, Momo và ZaloPay. Anh/chị có thể chọn phương thức thanh toán khi đặt lịch.', NULL, '2025-10-13 13:25:11', 5, 'Rất hài lòng với cách giải quyết nhanh chóng và thông tin rõ ràng.', 1, NULL, '2025-10-13 05:25:11'),
(4, 'TK-202510-000004', 2, 'Khiếu nại về thời gian chờ', 'Hôm qua tôi đến khám nhưng phải chờ quá lâu, mặc dù đã đặt lịch trước. Mong phòng khám cải thiện vấn đề này.', 'Phản hồi', 'Khiếu nại', 'Cao', 'Mới', NULL, NULL, NULL, NULL, NULL, 0, NULL, '2025-10-13 05:25:11');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `thong_bao_kham_dinh_ky`
--

CREATE TABLE `thong_bao_kham_dinh_ky` (
  `id` int(11) NOT NULL,
  `kham_dinh_ky_id` int(11) NOT NULL,
  `lich_kham_tu_dong_id` int(11) DEFAULT NULL,
  `loai_thong_bao` enum('Nhắc đặt lịch','Nhắc khám gần','Quá hạn chưa khám','Hoàn thành chu kỳ','Cập nhật chương trình') NOT NULL,
  `kenh_gui` enum('Hệ thống','Email','SMS','Push Notification') NOT NULL,
  `tieu_de` varchar(255) NOT NULL,
  `noi_dung` text NOT NULL,
  `trang_thai` enum('Chờ gửi','Đã gửi','Thất bại','Đã đọc') DEFAULT 'Chờ gửi',
  `ngay_gui` timestamp NULL DEFAULT NULL,
  `ngay_doc` timestamp NULL DEFAULT NULL,
  `loi` text DEFAULT NULL,
  `so_lan_thu` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Quản lý thông báo về khám định kỳ';

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `thuoc`
--

CREATE TABLE `thuoc` (
  `id` int(11) NOT NULL,
  `ten_thuoc` varchar(200) NOT NULL,
  `hoat_chat` varchar(200) DEFAULT NULL,
  `nong_do` varchar(50) DEFAULT NULL,
  `don_vi` varchar(50) DEFAULT NULL,
  `hang_san_xuat` varchar(200) DEFAULT NULL,
  `mo_ta` text DEFAULT NULL,
  `cong_dung` text DEFAULT NULL,
  `lieu_luong_mac_dinh` varchar(100) DEFAULT NULL,
  `trang_thai` enum('Còn hàng','Hết hàng','Ngưng kinh doanh') DEFAULT 'Còn hàng',
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp(),
  `ngay_cap_nhat` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `thuoc`
--

INSERT INTO `thuoc` (`id`, `ten_thuoc`, `hoat_chat`, `nong_do`, `don_vi`, `hang_san_xuat`, `mo_ta`, `cong_dung`, `lieu_luong_mac_dinh`, `trang_thai`, `ngay_tao`, `ngay_cap_nhat`) VALUES
(1, 'Paracetamol 500mg', 'Paracetamol', '500mg', 'Viên', 'Pymepharco', NULL, NULL, NULL, 'Còn hàng', '2025-10-04 16:45:37', '2025-10-04 16:45:37'),
(2, 'Amoxicillin 500mg', 'Amoxicillin', '500mg', 'Viên', 'DHG Pharma', NULL, NULL, NULL, 'Còn hàng', '2025-10-04 16:45:37', '2025-10-04 16:45:37'),
(3, 'Vitamin C 500mg', 'Acid Ascorbic', '500mg', 'Viên', 'Hasan Pharma', NULL, NULL, NULL, 'Còn hàng', '2025-10-04 16:45:37', '2025-10-04 16:45:37'),
(4, 'Omeprazole 20mg', 'Omeprazole', '20mg', 'Viên', 'Traphaco', NULL, NULL, NULL, 'Còn hàng', '2025-10-04 16:45:37', '2025-10-04 16:45:37');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `vaitro`
--

CREATE TABLE `vaitro` (
  `id` int(11) NOT NULL,
  `ten_vai_tro` varchar(50) NOT NULL,
  `mo_ta` text DEFAULT NULL,
  `ngay_tao` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `vaitro`
--

INSERT INTO `vaitro` (`id`, `ten_vai_tro`, `mo_ta`, `ngay_tao`) VALUES
(1, 'Bệnh nhân', 'Người dùng chính của hệ thống. Có thể đăng ký, đăng nhập, đặt lịch khám, xem hồ sơ bệnh án, thanh toán dịch vụ, và quản lý tài khoản cá nhân', '2025-10-04 16:45:37'),
(2, 'Bác sĩ', 'Xem lịch làm việc, danh sách bệnh nhân, ghi nhận phiếu khám, kê toa, và cập nhật hồ sơ bệnh án', '2025-10-04 16:45:37'),
(3, 'Lễ tân', 'Tiếp nhận bệnh nhân đến khám, duyệt hoặc hủy lịch, hỗ trợ thanh toán, xuất hóa đơn và theo dõi doanh thu trong ngày', '2025-10-04 16:45:37'),
(4, 'Quản trị viên (Admin)', 'Quản lý toàn bộ hệ thống: người dùng, phân quyền, thống kê hoạt động, quản lý dữ liệu và bảo mật', '2025-10-04 16:45:37'),
(5, 'Trưởng khoa', 'Quản lý các bác sĩ, chuyên khoa và các phòng khám trong phạm vi khoa của mình', '2025-10-04 16:45:37'),
(6, 'Phòng nhân sự', 'Quản lý thông tin nhân sự (bác sĩ, lễ tân, nhân viên), phân công ca làm việc, cập nhật trạng thái hoạt động', '2025-10-04 16:45:37'),
(8, 'Ban giám đốc', 'Theo dõi báo cáo tổng hợp: doanh thu, số ca khám, hiệu suất dịch vụ, và hiệu quả hoạt động chung', '2025-10-04 16:45:37');

-- --------------------------------------------------------

--
-- Cấu trúc đóng vai cho view `v_benh_nhan_day_du`
-- (See below for the actual view)
--
CREATE TABLE `v_benh_nhan_day_du` (
`id` int(11)
,`ma_benh_nhan` varchar(20)
,`ho_ten` varchar(100)
,`email` varchar(100)
,`so_dien_thoai` varchar(15)
,`ngay_sinh` date
,`gioi_tinh` enum('Nam','Nữ','Khác')
,`dia_chi` text
,`nhom_mau` enum('A','B','AB','O','Không rõ')
,`chieu_cao` decimal(5,2)
,`can_nang` decimal(5,2)
,`tien_su_benh` text
,`di_ung` text
,`bao_hiem_y_te` varchar(50)
);

-- --------------------------------------------------------

--
-- Cấu trúc cho view `v_benh_nhan_day_du`
--
DROP TABLE IF EXISTS `v_benh_nhan_day_du`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `v_benh_nhan_day_du`  AS SELECT `bn`.`id` AS `id`, `bn`.`ma_benh_nhan` AS `ma_benh_nhan`, `nd`.`ho_ten` AS `ho_ten`, `nd`.`email` AS `email`, `nd`.`so_dien_thoai` AS `so_dien_thoai`, `nd`.`ngay_sinh` AS `ngay_sinh`, `nd`.`gioi_tinh` AS `gioi_tinh`, `nd`.`dia_chi` AS `dia_chi`, `bn`.`nhom_mau` AS `nhom_mau`, `bn`.`chieu_cao` AS `chieu_cao`, `bn`.`can_nang` AS `can_nang`, `bn`.`tien_su_benh` AS `tien_su_benh`, `bn`.`di_ung` AS `di_ung`, `bn`.`bao_hiem_y_te` AS `bao_hiem_y_te` FROM (`benhnhan` `bn` join `nguoidung` `nd` on(`bn`.`nguoi_dung_id` = `nd`.`id`)) WHERE `nd`.`trang_thai` = 'Hoạt động' ;

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `allcodes`
--
ALTER TABLE `allcodes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_key_type` (`key`,`type`),
  ADD KEY `idx_type` (`type`);

--
-- Chỉ mục cho bảng `bacsi`
--
ALTER TABLE `bacsi`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `ma_bac_si` (`ma_bac_si`),
  ADD KEY `nguoi_dung_id` (`nguoi_dung_id`),
  ADD KEY `idx_ma_bac_si` (`ma_bac_si`),
  ADD KEY `idx_chuyen_khoa` (`chuyen_khoa_id`),
  ADD KEY `idx_trang_thai` (`trang_thai`);

--
-- Chỉ mục cho bảng `benhnhan`
--
ALTER TABLE `benhnhan`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `ma_benh_nhan` (`ma_benh_nhan`),
  ADD KEY `idx_ma_benh_nhan` (`ma_benh_nhan`),
  ADD KEY `idx_nguoi_dung` (`nguoi_dung_id`);

--
-- Chỉ mục cho bảng `cai_dat_he_thong`
--
ALTER TABLE `cai_dat_he_thong`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `khoa` (`khoa`);

--
-- Chỉ mục cho bảng `cai_dat_nhac_nho`
--
ALTER TABLE `cai_dat_nhac_nho`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_kham_dinh_ky` (`kham_dinh_ky_id`);

--
-- Chỉ mục cho bảng `chi_so_suc_khoe`
--
ALTER TABLE `chi_so_suc_khoe`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_kham_dinh_ky` (`kham_dinh_ky_id`),
  ADD KEY `idx_ngay_do` (`ngay_do`),
  ADD KEY `idx_dat_lich` (`dat_lich_id`);

--
-- Chỉ mục cho bảng `chuyenkhoa`
--
ALTER TABLE `chuyenkhoa`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `ten_chuyen_khoa` (`ten_chuyen_khoa`),
  ADD KEY `idx_ten_chuyen_khoa` (`ten_chuyen_khoa`),
  ADD KEY `idx_trang_thai` (`trang_thai`);

--
-- Chỉ mục cho bảng `danhgia`
--
ALTER TABLE `danhgia`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dat_lich_id` (`dat_lich_id`),
  ADD KEY `idx_bac_si` (`bac_si_id`),
  ADD KEY `idx_benh_nhan` (`benh_nhan_id`),
  ADD KEY `idx_trang_thai` (`trang_thai`);

--
-- Chỉ mục cho bảng `datlich`
--
ALTER TABLE `datlich`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `ma_dat_lich` (`ma_dat_lich`),
  ADD KEY `chuyen_khoa_id` (`chuyen_khoa_id`),
  ADD KEY `idx_ma_dat_lich` (`ma_dat_lich`),
  ADD KEY `idx_benh_nhan` (`benh_nhan_id`),
  ADD KEY `idx_bac_si` (`bac_si_id`),
  ADD KEY `idx_ngay_kham` (`ngay_kham`),
  ADD KEY `idx_trang_thai` (`trang_thai`),
  ADD KEY `idx_benh_nhan_ngay` (`benh_nhan_id`,`ngay_kham`),
  ADD KEY `fk_datlich_dexuat` (`de_xuat_tai_kham_id`),
  ADD KEY `fk_datlich_goc` (`dat_lich_goc_id`),
  ADD KEY `idx_datlich_taikham` (`la_tai_kham`),
  ADD KEY `idx_loai_lich_kham` (`loai_lich_kham`),
  ADD KEY `idx_kham_dinh_ky` (`kham_dinh_ky_id`),
  ADD KEY `idx_kham_xin_viec` (`kham_xin_viec_id`);

--
-- Chỉ mục cho bảng `dexuattaikham`
--
ALTER TABLE `dexuattaikham`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_benh_nhan` (`benh_nhan_id`),
  ADD KEY `idx_bac_si` (`bac_si_id`),
  ADD KEY `idx_trang_thai` (`trang_thai`),
  ADD KEY `idx_ngay_de_xuat` (`ngay_de_xuat`),
  ADD KEY `ho_so_benh_an_id` (`ho_so_benh_an_id`),
  ADD KEY `dat_lich_goc_id` (`dat_lich_goc_id`),
  ADD KEY `chuyen_khoa_id` (`chuyen_khoa_id`),
  ADD KEY `dat_lich_tai_kham_id` (`dat_lich_tai_kham_id`);

--
-- Chỉ mục cho bảng `dichvu`
--
ALTER TABLE `dichvu`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_ten_dich_vu` (`ten_dich_vu`),
  ADD KEY `idx_chuyen_khoa` (`chuyen_khoa_id`);

--
-- Chỉ mục cho bảng `dich_vu_goi_kham`
--
ALTER TABLE `dich_vu_goi_kham`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_goi_dich_vu` (`goi_kham_id`,`dich_vu_id`),
  ADD KEY `idx_goi_kham` (`goi_kham_id`),
  ADD KEY `idx_dich_vu` (`dich_vu_id`);

--
-- Chỉ mục cho bảng `donthuoc`
--
ALTER TABLE `donthuoc`
  ADD PRIMARY KEY (`id`),
  ADD KEY `bac_si_id` (`bac_si_id`),
  ADD KEY `idx_ho_so` (`ho_so_benh_an_id`),
  ADD KEY `idx_benh_nhan` (`benh_nhan_id`),
  ADD KEY `idx_ngay_ke_don` (`ngay_ke_don`);

--
-- Chỉ mục cho bảng `donthuocitem`
--
ALTER TABLE `donthuocitem`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_don_thuoc` (`don_thuoc_id`),
  ADD KEY `idx_thuoc` (`thuoc_id`);

--
-- Chỉ mục cho bảng `goi_kham_chuyen_khoa`
--
ALTER TABLE `goi_kham_chuyen_khoa`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_goi_chuyen_khoa` (`goi_kham_id`,`chuyen_khoa_id`),
  ADD KEY `chuyen_khoa_id` (`chuyen_khoa_id`);

--
-- Chỉ mục cho bảng `goi_kham_dinh_ky`
--
ALTER TABLE `goi_kham_dinh_ky`
  ADD PRIMARY KEY (`id`),
  ADD KEY `chuyen_khoa_id` (`chuyen_khoa_id`),
  ADD KEY `idx_loai_kham` (`loai_kham`),
  ADD KEY `idx_trang_thai` (`trang_thai`);

--
-- Chỉ mục cho bảng `goi_kham_xin_viec`
--
ALTER TABLE `goi_kham_xin_viec`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_trang_thai` (`trang_thai`),
  ADD KEY `idx_loai_hinh` (`loai_hinh`),
  ADD KEY `idx_thu_tu` (`thu_tu_hien_thi`);

--
-- Chỉ mục cho bảng `hoadonitem`
--
ALTER TABLE `hoadonitem`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_thanh_toan` (`thanh_toan_id`);

--
-- Chỉ mục cho bảng `hosobenhan`
--
ALTER TABLE `hosobenhan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_benh_nhan` (`benh_nhan_id`),
  ADD KEY `idx_bac_si` (`bac_si_id`),
  ADD KEY `idx_ngay_kham` (`ngay_kham`),
  ADD KEY `idx_dat_lich` (`dat_lich_id`);

--
-- Chỉ mục cho bảng `kham_dinh_ky`
--
ALTER TABLE `kham_dinh_ky`
  ADD PRIMARY KEY (`id`),
  ADD KEY `chuyen_khoa_id` (`chuyen_khoa_id`),
  ADD KEY `bac_si_id` (`bac_si_id`),
  ADD KEY `idx_benh_nhan` (`benh_nhan_id`),
  ADD KEY `idx_trang_thai` (`trang_thai`),
  ADD KEY `idx_ngay_kham_tiep_theo` (`ngay_kham_tiep_theo`),
  ADD KEY `idx_loai_kham` (`loai_kham_dinh_ky`);

--
-- Chỉ mục cho bảng `kham_xin_viec`
--
ALTER TABLE `kham_xin_viec`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `dat_lich_id` (`dat_lich_id`),
  ADD KEY `idx_benh_nhan` (`benh_nhan_id`),
  ADD KEY `idx_dat_lich` (`dat_lich_id`),
  ADD KEY `idx_cong_ty` (`cong_ty_tuyen_dung`),
  ADD KEY `idx_ket_qua` (`dat_yeu_cau`),
  ADD KEY `idx_created_at` (`created_at`);

--
-- Chỉ mục cho bảng `lichlamviec`
--
ALTER TABLE `lichlamviec`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_lich` (`bac_si_id`,`ngay_lam_viec`),
  ADD KEY `idx_bac_si_ngay` (`bac_si_id`,`ngay_lam_viec`),
  ADD KEY `idx_ngay_lam_viec` (`ngay_lam_viec`),
  ADD KEY `idx_trang_thai` (`trang_thai`);

--
-- Chỉ mục cho bảng `lichsu`
--
ALTER TABLE `lichsu`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_nguoi_dung` (`nguoi_dung_id`),
  ADD KEY `idx_hanh_dong` (`hanh_dong`),
  ADD KEY `idx_bang_ban_ghi` (`bang`,`ban_ghi_id`),
  ADD KEY `idx_ngay_tao` (`ngay_tao`);

--
-- Chỉ mục cho bảng `lich_kham_tu_dong`
--
ALTER TABLE `lich_kham_tu_dong`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_kham_dinh_ky` (`kham_dinh_ky_id`),
  ADD KEY `idx_ngay_kham` (`ngay_kham_du_kien`),
  ADD KEY `idx_trang_thai` (`trang_thai`),
  ADD KEY `idx_dat_lich` (`dat_lich_id`);

--
-- Chỉ mục cho bảng `lich_su_kham_dinh_ky`
--
ALTER TABLE `lich_su_kham_dinh_ky`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dat_lich_id` (`dat_lich_id`),
  ADD KEY `idx_kham_dinh_ky` (`kham_dinh_ky_id`),
  ADD KEY `idx_ngay_kham` (`ngay_kham`),
  ADD KEY `lich_kham_tu_dong_id` (`lich_kham_tu_dong_id`),
  ADD KEY `chi_so_suc_khoe_id` (`chi_so_suc_khoe_id`);

--
-- Chỉ mục cho bảng `lich_su_thay_doi_chuong_trinh`
--
ALTER TABLE `lich_su_thay_doi_chuong_trinh`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_kham_dinh_ky` (`kham_dinh_ky_id`),
  ADD KEY `idx_hanh_dong` (`hanh_dong`),
  ADD KEY `idx_created_at` (`created_at`);

--
-- Chỉ mục cho bảng `ngay_nghi`
--
ALTER TABLE `ngay_nghi`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `ngay_nghi` (`ngay_nghi`),
  ADD KEY `idx_ngay_nghi` (`ngay_nghi`),
  ADD KEY `idx_loai` (`loai`);

--
-- Chỉ mục cho bảng `nguoidung`
--
ALTER TABLE `nguoidung`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `idx_email` (`email`),
  ADD KEY `idx_so_dien_thoai` (`so_dien_thoai`),
  ADD KEY `idx_vai_tro` (`vai_tro_id`);

--
-- Chỉ mục cho bảng `nguoi_than`
--
ALTER TABLE `nguoi_than`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_nguoi_dung_id` (`nguoi_dung_id`),
  ADD KEY `idx_trang_thai` (`trang_thai`);

--
-- Chỉ mục cho bảng `phongkham`
--
ALTER TABLE `phongkham`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `ma_phong` (`ma_phong`),
  ADD KEY `chuyen_khoa_id` (`chuyen_khoa_id`),
  ADD KEY `idx_ma_phong` (`ma_phong`),
  ADD KEY `idx_trang_thai` (`trang_thai`);

--
-- Chỉ mục cho bảng `thanhtoan`
--
ALTER TABLE `thanhtoan`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `ma_thanh_toan` (`ma_thanh_toan`),
  ADD KEY `dat_lich_id` (`dat_lich_id`),
  ADD KEY `nguoi_thu` (`nguoi_thu`),
  ADD KEY `idx_ma_thanh_toan` (`ma_thanh_toan`),
  ADD KEY `idx_benh_nhan` (`benh_nhan_id`),
  ADD KEY `idx_trang_thai` (`trang_thai`),
  ADD KEY `idx_ngay_thanh_toan` (`ngay_thanh_toan`),
  ADD KEY `idx_thanhtoan_loai_thanh_toan` (`loai_thanh_toan`),
  ADD KEY `idx_thanhtoan_transaction_id` (`transaction_id`),
  ADD KEY `idx_thanhtoan_kham_xin_viec_id` (`kham_xin_viec_id`),
  ADD KEY `idx_thanhtoan_kham_dinh_ky_id` (`kham_dinh_ky_id`);

--
-- Chỉ mục cho bảng `thongbao`
--
ALTER TABLE `thongbao`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_nguoi_dung` (`nguoi_dung_id`),
  ADD KEY `idx_da_doc` (`da_doc`),
  ADD KEY `idx_ngay_tao` (`ngay_tao`),
  ADD KEY `idx_loai_phan_hoi` (`loai_phan_hoi`),
  ADD KEY `idx_trang_thai_phan_hoi` (`trang_thai_phan_hoi`),
  ADD KEY `idx_ma_ticket` (`ma_ticket`),
  ADD KEY `fk_thongbao_nguoitraloi` (`nguoi_tra_loi_id`);

--
-- Chỉ mục cho bảng `thong_bao_kham_dinh_ky`
--
ALTER TABLE `thong_bao_kham_dinh_ky`
  ADD PRIMARY KEY (`id`),
  ADD KEY `lich_kham_tu_dong_id` (`lich_kham_tu_dong_id`),
  ADD KEY `idx_kham_dinh_ky` (`kham_dinh_ky_id`),
  ADD KEY `idx_trang_thai` (`trang_thai`),
  ADD KEY `idx_ngay_gui` (`ngay_gui`),
  ADD KEY `idx_kenh` (`kenh_gui`);

--
-- Chỉ mục cho bảng `thuoc`
--
ALTER TABLE `thuoc`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_ten_thuoc` (`ten_thuoc`),
  ADD KEY `idx_trang_thai` (`trang_thai`);

--
-- Chỉ mục cho bảng `vaitro`
--
ALTER TABLE `vaitro`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `ten_vai_tro` (`ten_vai_tro`),
  ADD KEY `idx_ten_vai_tro` (`ten_vai_tro`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `allcodes`
--
ALTER TABLE `allcodes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT cho bảng `bacsi`
--
ALTER TABLE `bacsi`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=143;

--
-- AUTO_INCREMENT cho bảng `benhnhan`
--
ALTER TABLE `benhnhan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=188;

--
-- AUTO_INCREMENT cho bảng `cai_dat_he_thong`
--
ALTER TABLE `cai_dat_he_thong`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=257;

--
-- AUTO_INCREMENT cho bảng `cai_dat_nhac_nho`
--
ALTER TABLE `cai_dat_nhac_nho`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `chi_so_suc_khoe`
--
ALTER TABLE `chi_so_suc_khoe`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `chuyenkhoa`
--
ALTER TABLE `chuyenkhoa`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT cho bảng `danhgia`
--
ALTER TABLE `danhgia`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `datlich`
--
ALTER TABLE `datlich`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=637;

--
-- AUTO_INCREMENT cho bảng `dexuattaikham`
--
ALTER TABLE `dexuattaikham`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT cho bảng `dichvu`
--
ALTER TABLE `dichvu`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT cho bảng `dich_vu_goi_kham`
--
ALTER TABLE `dich_vu_goi_kham`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `donthuoc`
--
ALTER TABLE `donthuoc`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT cho bảng `donthuocitem`
--
ALTER TABLE `donthuocitem`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT cho bảng `goi_kham_chuyen_khoa`
--
ALTER TABLE `goi_kham_chuyen_khoa`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=51;

--
-- AUTO_INCREMENT cho bảng `goi_kham_dinh_ky`
--
ALTER TABLE `goi_kham_dinh_ky`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT cho bảng `goi_kham_xin_viec`
--
ALTER TABLE `goi_kham_xin_viec`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=102;

--
-- AUTO_INCREMENT cho bảng `hoadonitem`
--
ALTER TABLE `hoadonitem`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `hosobenhan`
--
ALTER TABLE `hosobenhan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT cho bảng `kham_dinh_ky`
--
ALTER TABLE `kham_dinh_ky`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=37;

--
-- AUTO_INCREMENT cho bảng `kham_xin_viec`
--
ALTER TABLE `kham_xin_viec`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT cho bảng `lichlamviec`
--
ALTER TABLE `lichlamviec`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3103;

--
-- AUTO_INCREMENT cho bảng `lichsu`
--
ALTER TABLE `lichsu`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `lich_kham_tu_dong`
--
ALTER TABLE `lich_kham_tu_dong`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `lich_su_kham_dinh_ky`
--
ALTER TABLE `lich_su_kham_dinh_ky`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `lich_su_thay_doi_chuong_trinh`
--
ALTER TABLE `lich_su_thay_doi_chuong_trinh`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `ngay_nghi`
--
ALTER TABLE `ngay_nghi`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=372;

--
-- AUTO_INCREMENT cho bảng `nguoidung`
--
ALTER TABLE `nguoidung`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=360;

--
-- AUTO_INCREMENT cho bảng `nguoi_than`
--
ALTER TABLE `nguoi_than`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT cho bảng `phongkham`
--
ALTER TABLE `phongkham`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT cho bảng `thanhtoan`
--
ALTER TABLE `thanhtoan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=140;

--
-- AUTO_INCREMENT cho bảng `thongbao`
--
ALTER TABLE `thongbao`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `thong_bao_kham_dinh_ky`
--
ALTER TABLE `thong_bao_kham_dinh_ky`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT cho bảng `thuoc`
--
ALTER TABLE `thuoc`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT cho bảng `vaitro`
--
ALTER TABLE `vaitro`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `bacsi`
--
ALTER TABLE `bacsi`
  ADD CONSTRAINT `bacsi_ibfk_1` FOREIGN KEY (`nguoi_dung_id`) REFERENCES `nguoidung` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `bacsi_ibfk_2` FOREIGN KEY (`chuyen_khoa_id`) REFERENCES `chuyenkhoa` (`id`);

--
-- Các ràng buộc cho bảng `benhnhan`
--
ALTER TABLE `benhnhan`
  ADD CONSTRAINT `benhnhan_ibfk_1` FOREIGN KEY (`nguoi_dung_id`) REFERENCES `nguoidung` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `cai_dat_nhac_nho`
--
ALTER TABLE `cai_dat_nhac_nho`
  ADD CONSTRAINT `cai_dat_nhac_nho_ibfk_1` FOREIGN KEY (`kham_dinh_ky_id`) REFERENCES `kham_dinh_ky` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `chi_so_suc_khoe`
--
ALTER TABLE `chi_so_suc_khoe`
  ADD CONSTRAINT `chi_so_suc_khoe_ibfk_1` FOREIGN KEY (`kham_dinh_ky_id`) REFERENCES `kham_dinh_ky` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `chi_so_suc_khoe_ibfk_2` FOREIGN KEY (`dat_lich_id`) REFERENCES `datlich` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `danhgia`
--
ALTER TABLE `danhgia`
  ADD CONSTRAINT `danhgia_ibfk_1` FOREIGN KEY (`benh_nhan_id`) REFERENCES `benhnhan` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `danhgia_ibfk_2` FOREIGN KEY (`bac_si_id`) REFERENCES `bacsi` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `danhgia_ibfk_3` FOREIGN KEY (`dat_lich_id`) REFERENCES `datlich` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `datlich`
--
ALTER TABLE `datlich`
  ADD CONSTRAINT `datlich_ibfk_1` FOREIGN KEY (`benh_nhan_id`) REFERENCES `benhnhan` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `datlich_ibfk_2` FOREIGN KEY (`bac_si_id`) REFERENCES `bacsi` (`id`),
  ADD CONSTRAINT `datlich_ibfk_3` FOREIGN KEY (`chuyen_khoa_id`) REFERENCES `chuyenkhoa` (`id`),
  ADD CONSTRAINT `fk_datlich_dexuat` FOREIGN KEY (`de_xuat_tai_kham_id`) REFERENCES `dexuattaikham` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_datlich_goc` FOREIGN KEY (`dat_lich_goc_id`) REFERENCES `datlich` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `dexuattaikham`
--
ALTER TABLE `dexuattaikham`
  ADD CONSTRAINT `dexuattaikham_ibfk_1` FOREIGN KEY (`ho_so_benh_an_id`) REFERENCES `hosobenhan` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `dexuattaikham_ibfk_2` FOREIGN KEY (`dat_lich_goc_id`) REFERENCES `datlich` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `dexuattaikham_ibfk_3` FOREIGN KEY (`benh_nhan_id`) REFERENCES `benhnhan` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `dexuattaikham_ibfk_4` FOREIGN KEY (`bac_si_id`) REFERENCES `bacsi` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `dexuattaikham_ibfk_5` FOREIGN KEY (`chuyen_khoa_id`) REFERENCES `chuyenkhoa` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `dexuattaikham_ibfk_6` FOREIGN KEY (`dat_lich_tai_kham_id`) REFERENCES `datlich` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `dichvu`
--
ALTER TABLE `dichvu`
  ADD CONSTRAINT `dichvu_ibfk_1` FOREIGN KEY (`chuyen_khoa_id`) REFERENCES `chuyenkhoa` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `dich_vu_goi_kham`
--
ALTER TABLE `dich_vu_goi_kham`
  ADD CONSTRAINT `dich_vu_goi_kham_ibfk_1` FOREIGN KEY (`goi_kham_id`) REFERENCES `goi_kham_dinh_ky` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `dich_vu_goi_kham_ibfk_2` FOREIGN KEY (`dich_vu_id`) REFERENCES `dichvu` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `donthuoc`
--
ALTER TABLE `donthuoc`
  ADD CONSTRAINT `donthuoc_ibfk_1` FOREIGN KEY (`ho_so_benh_an_id`) REFERENCES `hosobenhan` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `donthuoc_ibfk_2` FOREIGN KEY (`benh_nhan_id`) REFERENCES `benhnhan` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `donthuoc_ibfk_3` FOREIGN KEY (`bac_si_id`) REFERENCES `bacsi` (`id`);

--
-- Các ràng buộc cho bảng `donthuocitem`
--
ALTER TABLE `donthuocitem`
  ADD CONSTRAINT `donthuocitem_ibfk_1` FOREIGN KEY (`don_thuoc_id`) REFERENCES `donthuoc` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `donthuocitem_ibfk_2` FOREIGN KEY (`thuoc_id`) REFERENCES `thuoc` (`id`);

--
-- Các ràng buộc cho bảng `goi_kham_chuyen_khoa`
--
ALTER TABLE `goi_kham_chuyen_khoa`
  ADD CONSTRAINT `goi_kham_chuyen_khoa_ibfk_1` FOREIGN KEY (`goi_kham_id`) REFERENCES `goi_kham_xin_viec` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `goi_kham_chuyen_khoa_ibfk_2` FOREIGN KEY (`chuyen_khoa_id`) REFERENCES `chuyenkhoa` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `goi_kham_dinh_ky`
--
ALTER TABLE `goi_kham_dinh_ky`
  ADD CONSTRAINT `goi_kham_dinh_ky_ibfk_1` FOREIGN KEY (`chuyen_khoa_id`) REFERENCES `chuyenkhoa` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `hoadonitem`
--
ALTER TABLE `hoadonitem`
  ADD CONSTRAINT `hoadonitem_ibfk_1` FOREIGN KEY (`thanh_toan_id`) REFERENCES `thanhtoan` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `hosobenhan`
--
ALTER TABLE `hosobenhan`
  ADD CONSTRAINT `hosobenhan_ibfk_1` FOREIGN KEY (`dat_lich_id`) REFERENCES `datlich` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `hosobenhan_ibfk_2` FOREIGN KEY (`benh_nhan_id`) REFERENCES `benhnhan` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `hosobenhan_ibfk_3` FOREIGN KEY (`bac_si_id`) REFERENCES `bacsi` (`id`);

--
-- Các ràng buộc cho bảng `kham_dinh_ky`
--
ALTER TABLE `kham_dinh_ky`
  ADD CONSTRAINT `kham_dinh_ky_ibfk_1` FOREIGN KEY (`benh_nhan_id`) REFERENCES `benhnhan` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `kham_dinh_ky_ibfk_2` FOREIGN KEY (`chuyen_khoa_id`) REFERENCES `chuyenkhoa` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `kham_dinh_ky_ibfk_3` FOREIGN KEY (`bac_si_id`) REFERENCES `bacsi` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `kham_xin_viec`
--
ALTER TABLE `kham_xin_viec`
  ADD CONSTRAINT `fk_kham_xin_viec_benh_nhan` FOREIGN KEY (`benh_nhan_id`) REFERENCES `benhnhan` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_kham_xin_viec_dat_lich` FOREIGN KEY (`dat_lich_id`) REFERENCES `datlich` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `lichlamviec`
--
ALTER TABLE `lichlamviec`
  ADD CONSTRAINT `lichlamviec_ibfk_1` FOREIGN KEY (`bac_si_id`) REFERENCES `bacsi` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `lichsu`
--
ALTER TABLE `lichsu`
  ADD CONSTRAINT `lichsu_ibfk_1` FOREIGN KEY (`nguoi_dung_id`) REFERENCES `nguoidung` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `lich_kham_tu_dong`
--
ALTER TABLE `lich_kham_tu_dong`
  ADD CONSTRAINT `lich_kham_tu_dong_ibfk_1` FOREIGN KEY (`kham_dinh_ky_id`) REFERENCES `kham_dinh_ky` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `lich_kham_tu_dong_ibfk_2` FOREIGN KEY (`dat_lich_id`) REFERENCES `datlich` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `lich_su_kham_dinh_ky`
--
ALTER TABLE `lich_su_kham_dinh_ky`
  ADD CONSTRAINT `lich_su_kham_dinh_ky_ibfk_1` FOREIGN KEY (`kham_dinh_ky_id`) REFERENCES `kham_dinh_ky` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `lich_su_kham_dinh_ky_ibfk_2` FOREIGN KEY (`dat_lich_id`) REFERENCES `datlich` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `lich_su_kham_dinh_ky_ibfk_3` FOREIGN KEY (`lich_kham_tu_dong_id`) REFERENCES `lich_kham_tu_dong` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `lich_su_kham_dinh_ky_ibfk_4` FOREIGN KEY (`chi_so_suc_khoe_id`) REFERENCES `chi_so_suc_khoe` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `lich_su_thay_doi_chuong_trinh`
--
ALTER TABLE `lich_su_thay_doi_chuong_trinh`
  ADD CONSTRAINT `lich_su_thay_doi_chuong_trinh_ibfk_1` FOREIGN KEY (`kham_dinh_ky_id`) REFERENCES `kham_dinh_ky` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `nguoidung`
--
ALTER TABLE `nguoidung`
  ADD CONSTRAINT `nguoidung_ibfk_1` FOREIGN KEY (`vai_tro_id`) REFERENCES `vaitro` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `nguoi_than`
--
ALTER TABLE `nguoi_than`
  ADD CONSTRAINT `fk_nguoi_than_nguoi_dung` FOREIGN KEY (`nguoi_dung_id`) REFERENCES `nguoidung` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `phongkham`
--
ALTER TABLE `phongkham`
  ADD CONSTRAINT `phongkham_ibfk_1` FOREIGN KEY (`chuyen_khoa_id`) REFERENCES `chuyenkhoa` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `thanhtoan`
--
ALTER TABLE `thanhtoan`
  ADD CONSTRAINT `fk_thanhtoan_khamdinhky` FOREIGN KEY (`kham_dinh_ky_id`) REFERENCES `kham_dinh_ky` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `thanhtoan_ibfk_1` FOREIGN KEY (`dat_lich_id`) REFERENCES `datlich` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `thanhtoan_ibfk_2` FOREIGN KEY (`benh_nhan_id`) REFERENCES `benhnhan` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `thanhtoan_ibfk_3` FOREIGN KEY (`nguoi_thu`) REFERENCES `nguoidung` (`id`) ON DELETE SET NULL;

--
-- Các ràng buộc cho bảng `thongbao`
--
ALTER TABLE `thongbao`
  ADD CONSTRAINT `fk_thongbao_nguoitraloi` FOREIGN KEY (`nguoi_tra_loi_id`) REFERENCES `nguoidung` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `thongbao_ibfk_1` FOREIGN KEY (`nguoi_dung_id`) REFERENCES `nguoidung` (`id`) ON DELETE CASCADE;

--
-- Các ràng buộc cho bảng `thong_bao_kham_dinh_ky`
--
ALTER TABLE `thong_bao_kham_dinh_ky`
  ADD CONSTRAINT `thong_bao_kham_dinh_ky_ibfk_1` FOREIGN KEY (`kham_dinh_ky_id`) REFERENCES `kham_dinh_ky` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `thong_bao_kham_dinh_ky_ibfk_2` FOREIGN KEY (`lich_kham_tu_dong_id`) REFERENCES `lich_kham_tu_dong` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
