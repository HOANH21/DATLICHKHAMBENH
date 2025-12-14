const express = require('express');
const router = express.Router();
const khamDinhKyController = require('../controllers/khamdinhky.controller');
const thanhToanKhamDinhKyController = require('../controllers/thanhtoan-kham-dinh-ky.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');

// ========== PUBLIC ROUTES (không cần đăng nhập) ==========

// Lấy danh sách gói khám định kỳ - Public để bệnh nhân xem trước khi đăng ký
router.get(
    '/packages',
    khamDinhKyController.layDanhSachGoiKham
);

// Callback VNPay cho thanh toán khám định kỳ (public)
router.get(
    '/vnpay-callback',
    thanhToanKhamDinhKyController.vnpayCallbackKhamDinhKy
);

// ========== PROTECTED ROUTES (yêu cầu đăng nhập) ==========
router.use(verifyToken);
router.use(checkRole(['Bệnh nhân']));

// ========== BỆNH NHÂN ==========

// Đăng ký khám định kỳ
router.post(
    '/',
    khamDinhKyController.dangKyKhamDinhKy
);

// Lấy danh sách khám định kỳ của bệnh nhân
router.get(
    '/',
    khamDinhKyController.layDanhSachKhamDinhKy
);

// Lấy chi tiết khám định kỳ
router.get(
    '/:id',
    khamDinhKyController.layChiTietKhamDinhKy
);

// Cập nhật thông tin khám định kỳ
router.put(
    '/:id',
    khamDinhKyController.capNhatKhamDinhKy
);

// Thay đổi trạng thái (Tạm dừng, Hủy, Kích hoạt lại)
router.put(
    '/:id/trang-thai',
    khamDinhKyController.thayDoiTrangThaiKhamDinhKy
);

// Thống kê khám định kỳ
router.get(
    '/thong-ke/benh-nhan',
    khamDinhKyController.thongKeKhamDinhKy
);

// ========== THANH TOÁN ONLINE ==========

// Tạo thanh toán VNPay cho khám định kỳ
router.post(
    '/thanh-toan/tao',
    thanhToanKhamDinhKyController.taoThanhToanKhamDinhKy
);

// Kiểm tra trạng thái thanh toán
router.get(
    '/:kham_dinh_ky_id/thanh-toan',
    thanhToanKhamDinhKyController.kiemTraThanhToan
);

// ========== ADMIN - CRONJOB MANUAL TRIGGER ==========

// Test chạy cronjob tạo lịch hẹn định kỳ (dành cho admin test)
router.post(
    '/admin/chay-cronjob-tao-lich',
    checkRole(['Quản trị viên (Admin)']),
    async (req, res) => {
        try {
            const { taoLichHenDinhKyTuDong } = require('../cron/khamDinhKyCron');
            console.log('🔧 [ADMIN] Chạy cronjob thủ công: Tạo lịch hẹn định kỳ');
            // Gọi function trong cronjob (không dùng .start())
            await require('../cron/khamDinhKyCron').taoLichHenDinhKyTuDong.options.func();
            res.json({
                success: true,
                message: 'Đã chạy cronjob tạo lịch hẹn định kỳ thành công. Kiểm tra console log.'
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Lỗi khi chạy cronjob',
                error: error.message
            });
        }
    }
);

// Test chạy cronjob gửi thông báo nhắc lịch
router.post(
    '/admin/chay-cronjob-nhac-lich',
    checkRole(['Quản trị viên (Admin)']),
    async (req, res) => {
        try {
            console.log('🔧 [ADMIN] Chạy cronjob thủ công: Gửi thông báo nhắc lịch');
            await require('../cron/khamDinhKyCron').guiThongBaoNhacLich.options.func();
            res.json({
                success: true,
                message: 'Đã chạy cronjob gửi thông báo thành công. Kiểm tra console log và email.'
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: 'Lỗi khi chạy cronjob',
                error: error.message
            });
        }
    }
);

module.exports = router;
