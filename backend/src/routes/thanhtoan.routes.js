const express = require('express');
const router = express.Router();
const thanhToanController = require('../controllers/thanhtoan.controller');
const hoaDonController = require('../controllers/hoadon.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');

// ==================== THANH TOÁN ONLINE ====================
// ⚠️ QUAN TRỌNG: Đặt routes KHÔNG CẦN AUTH lên đầu, TRƯỚC các routes có :id

// Callback từ VNPay (Không cần auth vì VNPay gọi trực tiếp)
router.get('/vnpay-callback',
    thanhToanController.vnpayCallback
);

// Kiểm tra trạng thái thanh toán (Không cần auth vì dùng cho trang kết quả thanh toán)
router.get('/kiem-tra/:ma_thanh_toan',
    thanhToanController.kiemTraTrangThai
);

// Tạo thanh toán online (VNPay)
router.post('/tao-online',
    verifyToken,
    thanhToanController.taoThanhToanOnline
);

// Tạo thanh toán online cho hóa đơn đã tồn tại
router.post('/tao-online-hoa-don',
    verifyToken,
    thanhToanController.taoThanhToanOnlineHoaDon
);

// ==================== PROTECTED ROUTES ====================
// Protected routes
router.get('/', verifyToken, thanhToanController.layDanhSach);

// Tải hóa đơn PDF
router.get('/:id/tai-hoa-don', verifyToken, hoaDonController.taiHoaDon);

router.get('/thong-ke-doanh-thu',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Ban giám đốc', 'Kế toán']),
    thanhToanController.thongKeDoanhThu
);
router.get('/:id', verifyToken, thanhToanController.layChiTiet);

router.post('/',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Lễ tân', 'Bác sĩ']),
    thanhToanController.taoMoi
);
router.put('/:id',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Lễ tân']),
    thanhToanController.capNhat
);

// Chỉ lễ tân mới được xác nhận thanh toán tiền mặt
router.put('/:id/xac-nhan',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Lễ tân']),
    thanhToanController.xacNhanThanhToan
);
router.delete('/:id',
    verifyToken,
    checkRole(['Quản trị viên (Admin)']),
    thanhToanController.xoa
);

module.exports = router;
