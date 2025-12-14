-- =====================================================
-- MIGRATION: SỬA DỮ LIỆU CŨ CHO KHÁM XIN VIỆC
-- Ngày: 07/11/2025
-- Mục đích: Migrate dữ liệu khám xin việc đã tạo bằng API cũ
-- =====================================================

-- BƯỚC 1: BACKUP DỮ LIỆU TRƯỚC KHI CHẠY
-- Chạy trong terminal:
-- mysqldump -u root -p datlichkhambenh_bd > backup_before_kham_xin_viec_migration.sql

-- BƯỚC 2: KIỂM TRA DỮ LIỆU CŨ
-- Xem có bao nhiêu lịch khám xin việc tạo bằng API cũ
SELECT 
    COUNT(*) as tong_so_lich,
    COUNT(DISTINCT benh_nhan_id) as so_benh_nhan
FROM dat_lich
WHERE 
    loai_lich_kham IS NULL 
    AND (
        ly_do_kham LIKE '%xin việc%' 
        OR ly_do_kham LIKE '%xuất khẩu%'
        OR ly_do_kham LIKE '%lái xe%'
        OR ly_do_kham LIKE '%tuyển dụng%'
        OR trieu_chung LIKE '%Công ty%'
        OR trieu_chung LIKE '%Vị trí%'
    );

-- BƯỚC 3: XEM CHI TIẾT CÁC LỊCH CẦN MIGRATE
SELECT 
    id,
    ma_dat_lich,
    benh_nhan_id,
    ngay_kham,
    gio_kham,
    ly_do_kham,
    SUBSTRING(trieu_chung, 1, 100) as trieu_chung_preview,
    trang_thai,
    loai_lich_kham
FROM dat_lich
WHERE 
    loai_lich_kham IS NULL 
    AND (
        ly_do_kham LIKE '%xin việc%' 
        OR ly_do_kham LIKE '%xuất khẩu%'
        OR ly_do_kham LIKE '%lái xe%'
        OR ly_do_kham LIKE '%tuyển dụng%'
        OR trieu_chung LIKE '%Công ty%'
    )
ORDER BY id DESC
LIMIT 20;

-- BƯỚC 4: CẬP NHẬT loai_lich_kham CHO CÁC LỊCH CŨ
-- ⚠️ QUAN TRỌNG: Chỉ cập nhật các lịch chưa có loai_lich_kham
UPDATE dat_lich 
SET loai_lich_kham = 'Khám xin việc'
WHERE 
    loai_lich_kham IS NULL 
    AND (
        ly_do_kham LIKE '%xin việc%' 
        OR ly_do_kham LIKE '%xuất khẩu%'
        OR ly_do_kham LIKE '%lái xe%'
        OR ly_do_kham LIKE '%tuyển dụng%'
        OR trieu_chung LIKE '%Công ty%'
        OR trieu_chung LIKE '%Vị trí%'
    );

-- Kiểm tra kết quả
SELECT 
    loai_lich_kham,
    COUNT(*) as so_luong
FROM dat_lich
WHERE loai_lich_kham = 'Khám xin việc'
GROUP BY loai_lich_kham;

-- BƯỚC 5: TẠO BẢN GHI TRONG kham_xin_viec CHO CÁC LỊCH CŨ
-- ⚠️ LƯU Ý: Dữ liệu cũ có thể không đầy đủ, cần parse từ trieu_chung

-- 5.1. Kiểm tra xem có lịch nào chưa có bản ghi trong kham_xin_viec
SELECT 
    dl.id,
    dl.ma_dat_lich,
    dl.ly_do_kham,
    dl.trieu_chung,
    kxv.id as kham_xin_viec_id
FROM dat_lich dl
LEFT JOIN kham_xin_viec kxv ON dl.id = kxv.dat_lich_id
WHERE 
    dl.loai_lich_kham = 'Khám xin việc'
    AND kxv.id IS NULL
ORDER BY dl.id DESC;

-- 5.2. Tạo bản ghi mẫu trong kham_xin_viec cho các lịch cũ
-- ⚠️ CẢNH BÁO: Vì dữ liệu cũ lưu vào text tự do, nên phải parse thủ công
-- Script này tạo bản ghi với thông tin cơ bản, cần cập nhật sau

INSERT INTO kham_xin_viec (
    dat_lich_id,
    benh_nhan_id,
    loai_kham,
    cong_ty_tuyen_dung,
    vi_tri_ung_tuyen,
    dia_chi_cong_ty,
    email_hr,
    sdt_lien_he,
    yeu_cau_dac_biet,
    created_at,
    updated_at
)
SELECT 
    dl.id as dat_lich_id,
    dl.benh_nhan_id,
    
    -- Parse loại khám từ ly_do_kham (lấy phần trước dấu -)
    CASE 
        WHEN dl.ly_do_kham LIKE '%lái xe%' THEN 'Khám sức khỏe lái xe'
        WHEN dl.ly_do_kham LIKE '%xuất khẩu%' THEN 'Khám sức khỏe xuất khẩu lao động'
        WHEN dl.ly_do_kham LIKE '%thực phẩm%' THEN 'Khám sức khỏe ngành thực phẩm'
        WHEN dl.ly_do_kham LIKE '%công nhân%' THEN 'Khám sức khỏe công nhân'
        WHEN dl.ly_do_kham LIKE '%giáo viên%' THEN 'Khám sức khỏe giáo viên'
        WHEN dl.ly_do_kham LIKE '%bảo vệ%' THEN 'Khám sức khỏe bảo vệ'
        ELSE 'Khám sức khỏe xin việc tổng quát'
    END as loai_kham,
    
    -- Parse tên công ty (lấy giữa dấu - đầu tiên và dấu - thứ 2)
    TRIM(SUBSTRING_INDEX(SUBSTRING_INDEX(dl.ly_do_kham, '-', 2), '-', -1)) as cong_ty_tuyen_dung,
    
    -- Parse vị trí (lấy sau dấu - thứ 2)
    TRIM(SUBSTRING_INDEX(dl.ly_do_kham, '-', -1)) as vi_tri_ung_tuyen,
    
    -- Parse địa chỉ từ trieu_chung (nếu có)
    CASE 
        WHEN dl.trieu_chung LIKE '%Địa chỉ:%' THEN 
            TRIM(SUBSTRING_INDEX(SUBSTRING_INDEX(dl.trieu_chung, 'Địa chỉ:', -1), '\n', 1))
        ELSE NULL
    END as dia_chi_cong_ty,
    
    -- Parse email HR từ trieu_chung (nếu có)
    CASE 
        WHEN dl.trieu_chung LIKE '%Email HR:%' THEN 
            TRIM(SUBSTRING_INDEX(SUBSTRING_INDEX(dl.trieu_chung, 'Email HR:', -1), '\n', 1))
        ELSE NULL
    END as email_hr,
    
    -- Parse SĐT từ trieu_chung (nếu có)
    CASE 
        WHEN dl.trieu_chung LIKE '%SĐT liên hệ:%' THEN 
            TRIM(SUBSTRING_INDEX(SUBSTRING_INDEX(dl.trieu_chung, 'SĐT liên hệ:', -1), '\n', 1))
        ELSE NULL
    END as sdt_lien_he,
    
    -- Parse yêu cầu đặc biệt từ trieu_chung (nếu có)
    CASE 
        WHEN dl.trieu_chung LIKE '%Yêu cầu đặc biệt:%' THEN 
            TRIM(SUBSTRING_INDEX(SUBSTRING_INDEX(dl.trieu_chung, 'Yêu cầu đặc biệt:', -1), '\n', 1))
        ELSE NULL
    END as yeu_cau_dac_biet,
    
    dl.ngay_kham as created_at,
    NOW() as updated_at
    
FROM dat_lich dl
LEFT JOIN kham_xin_viec kxv ON dl.id = kxv.dat_lich_id
WHERE 
    dl.loai_lich_kham = 'Khám xin việc'
    AND kxv.id IS NULL
    AND dl.ly_do_kham IS NOT NULL;

-- BƯỚC 6: KIỂM TRA KẾT QUẢ SAU KHI MIGRATE
-- Xem số lượng bản ghi đã tạo
SELECT COUNT(*) as tong_so_kham_xin_viec FROM kham_xin_viec;

-- Xem chi tiết một vài bản ghi
SELECT 
    kxv.id,
    kxv.loai_kham,
    kxv.cong_ty_tuyen_dung,
    kxv.vi_tri_ung_tuyen,
    kxv.dia_chi_cong_ty,
    dl.ma_dat_lich,
    dl.ngay_kham,
    dl.trang_thai
FROM kham_xin_viec kxv
JOIN dat_lich dl ON kxv.dat_lich_id = dl.id
ORDER BY kxv.id DESC
LIMIT 10;

-- Kiểm tra có lịch nào thiếu thông tin không
SELECT 
    kxv.id,
    kxv.cong_ty_tuyen_dung,
    kxv.vi_tri_ung_tuyen,
    CASE 
        WHEN kxv.cong_ty_tuyen_dung IS NULL OR kxv.cong_ty_tuyen_dung = '' THEN 'THIẾU CÔNG TY'
        WHEN kxv.vi_tri_ung_tuyen IS NULL OR kxv.vi_tri_ung_tuyen = '' THEN 'THIẾU VỊ TRÍ'
        ELSE 'OK'
    END as trang_thai_du_lieu
FROM kham_xin_viec kxv
WHERE 
    kxv.cong_ty_tuyen_dung IS NULL 
    OR kxv.cong_ty_tuyen_dung = ''
    OR kxv.vi_tri_ung_tuyen IS NULL 
    OR kxv.vi_tri_ung_tuyen = '';

-- BƯỚC 7: SỬA THỦ CÔNG CÁC BẢN GHI THIẾU THÔNG tin (NẾU CÓ)
-- Xem trieu_chung của các lịch thiếu thông tin để parse thủ công
SELECT 
    dl.id,
    dl.ma_dat_lich,
    dl.ly_do_kham,
    dl.trieu_chung,
    kxv.cong_ty_tuyen_dung,
    kxv.vi_tri_ung_tuyen
FROM dat_lich dl
JOIN kham_xin_viec kxv ON dl.id = kxv.dat_lich_id
WHERE 
    kxv.cong_ty_tuyen_dung IS NULL 
    OR kxv.cong_ty_tuyen_dung = ''
    OR kxv.vi_tri_ung_tuyen IS NULL 
    OR kxv.vi_tri_ung_tuyen = '';

-- Cập nhật thủ công (ví dụ)
-- UPDATE kham_xin_viec
-- SET 
--     cong_ty_tuyen_dung = 'Tên công ty',
--     vi_tri_ung_tuyen = 'Vị trí'
-- WHERE id = ?;

-- BƯỚC 8: KIỂM TRA CUỐI CÙNG
-- Đảm bảo mọi lịch khám xin việc đều có bản ghi trong kham_xin_viec
SELECT 
    'Tổng lịch khám xin việc' as muc,
    COUNT(*) as so_luong
FROM dat_lich
WHERE loai_lich_kham = 'Khám xin việc'

UNION ALL

SELECT 
    'Có bản ghi trong kham_xin_viec',
    COUNT(*)
FROM dat_lich dl
JOIN kham_xin_viec kxv ON dl.id = kxv.dat_lich_id
WHERE dl.loai_lich_kham = 'Khám xin việc'

UNION ALL

SELECT 
    'Thiếu bản ghi trong kham_xin_viec',
    COUNT(*)
FROM dat_lich dl
LEFT JOIN kham_xin_viec kxv ON dl.id = kxv.dat_lich_id
WHERE dl.loai_lich_kham = 'Khám xin việc' AND kxv.id IS NULL;

-- BƯỚC 9: ROLLBACK (NẾU CẦN)
-- Nếu có vấn đề, restore từ backup:
-- mysql -u root -p datlichkhambenh_bd < backup_before_kham_xin_viec_migration.sql

-- =====================================================
-- KẾT THÚC MIGRATION
-- =====================================================

-- LƯU Ý QUAN TRỌNG:
-- 1. LUÔN BACKUP trước khi chạy migration
-- 2. Chạy từng BƯỚC một và kiểm tra kết quả
-- 3. Dữ liệu cũ có thể KHÔNG ĐẦY ĐỦ vì lưu trong text tự do
-- 4. Cần kiểm tra và CẬP NHẬT THỦ CÔNG các bản ghi thiếu thông tin
-- 5. Sau khi migrate xong, test kỹ ở frontend

-- CONTACT: Nếu gặp vấn đề, liên hệ người phát triển
