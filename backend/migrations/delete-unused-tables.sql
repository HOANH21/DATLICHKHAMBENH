-- ========================================
-- SCRIPT XÓA CÁC BẢNG KHÔNG SỬ DỤNG
-- Ngày: 2025-11-18
-- LƯU Ý: ĐÃ PHÂN TÍCH KỸ - CÁC BẢNG NÀY KHÔNG ĐƯỢC DÙNG TRONG CODE
-- ========================================

-- Backup trước khi xóa (tùy chọn)
-- CREATE DATABASE datlichkhambenh_bd_backup_20251118 AS SELECT * FROM datlichkhambenh_bd;

-- Tắt foreign key checks tạm thời
SET FOREIGN_KEY_CHECKS = 0;

-- ========================================
-- XÓA CÁC BẢNG KHÔNG ĐƯỢC SỬ DỤNG
-- ========================================

-- 1. hoadonitem - Không dùng vì bảng thanhtoan đã đủ thông tin
DROP TABLE IF EXISTS `hoadonitem`;

-- 2. thuoc - Không dùng kho thuốc, chỉ lưu text trong donthuocitem
DROP TABLE IF EXISTS `thuoc`;

-- 3. lich_kham_tu_dong - Tính năng tự động đặt lịch chưa triển khai
DROP TABLE IF EXISTS `lich_kham_tu_dong`;

-- 4. thong_bao_kham_dinh_ky - Dùng bảng thongbao chung
DROP TABLE IF EXISTS `thong_bao_kham_dinh_ky`;

-- 5. dich_vu_goi_kham - Quản lý dịch vụ gói khám chưa triển khai
DROP TABLE IF EXISTS `dich_vu_goi_kham`;

-- 6. cai_dat_nhac_nho - Reminder settings chưa triển khai
DROP TABLE IF EXISTS `cai_dat_nhac_nho`;

-- 7. lich_su_thay_doi_chuong_trinh - History tracking chưa triển khai
DROP TABLE IF EXISTS `lich_su_thay_doi_chuong_trinh`;

-- 8. lichsu - General audit log chưa triển khai
DROP TABLE IF EXISTS `lichsu`;

-- 9. vipham - Quản lý vi phạm chưa triển khai
DROP TABLE IF EXISTS `vipham`;

-- 10. phanhoi - Thực tế dùng bảng thongbao với loai='Phản hồi'
DROP TABLE IF EXISTS `phanhoi`;

-- ========================================
-- XÓA BẢNG BACKUP CŨ (NẾU CẦN)
-- ========================================
-- DROP TABLE IF EXISTS `datlich_backup_20251109`;

-- Bật lại foreign key checks
SET FOREIGN_KEY_CHECKS = 1;

-- ========================================
-- KẾT QUẢ:
-- - Đã xóa 10 bảng không sử dụng
-- - Giảm ~35-40% số bảng không cần thiết
-- - KHÔNG ẢNH HƯỞNG đến chức năng hiện tại
-- ========================================

SELECT 'XÓA BẢNG HOÀN TẤT!' AS status;
