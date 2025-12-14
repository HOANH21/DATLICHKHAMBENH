const express = require('express');
const router = express.Router();
const bacSiController = require('../controllers/bacsi.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const uploadBacSi = require('../middlewares/upload-bacsi.middleware');

// Routes cụ thể phải đặt TRƯỚC routes có params

// Upload ảnh đại diện bác sĩ (public - để admin có thể upload)
router.post('/:id/upload-anh', uploadBacSi.single('anh_dai_dien'), bacSiController.uploadAnhDaiDien);

// Thống kê cá nhân của bác sĩ (cần auth)
router.get('/thong-ke', verifyToken, bacSiController.layThongKeCaNhan);
router.get('/thong-ke/theo-thang', verifyToken, bacSiController.layThongKeTheoThang);

// Lấy lịch khám của bác sĩ (cần auth)
router.get('/lich-kham', verifyToken, bacSiController.layLichKham);

// Cập nhật trạng thái lịch khám (cần auth)
router.put('/lich-kham/:id/trang-thai', verifyToken, bacSiController.capNhatTrangThaiLichKham);

// Lấy danh sách bệnh nhân đã khám (cần auth)
router.get('/benh-nhan', verifyToken, bacSiController.layDanhSachBenhNhan);

// Lấy hồ sơ bệnh án của bệnh nhân (cần auth)
router.get('/benh-nhan/:benhNhanId/ho-so', verifyToken, bacSiController.layHoSoBenhNhan);

// Tạo hồ sơ bệnh án (cần auth)
router.post('/ho-so-benh-an', verifyToken, bacSiController.taoHoSoBenhAn);

// Lấy danh sách bác sĩ theo chuyên khoa (public - không cần auth)
// Route này phải đặt TRƯỚC route /:id để tránh conflict
router.get('/chuyen-khoa/:chuyen_khoa_id', bacSiController.layDanhSachTheoChuyenKhoa);

// Lấy danh sách bác sĩ (public - không cần auth)
router.get('/', bacSiController.layDanhSach);

// Lấy chi tiết bác sĩ (public - không cần auth)
// Route này phải ở CUỐI vì :id sẽ match bất kỳ path nào
router.get('/:id', bacSiController.chiTiet);

module.exports = router;
