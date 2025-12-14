const express = require('express');
const router = express.Router();
const khamXinViecController = require('../controllers/khamxinviec.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

// ✅ API MỚI: Lấy danh sách bác sĩ theo loại khám (public)
router.get('/bac-si', khamXinViecController.layBacSiTheoLoaiKham);

// ✅ API VALIDATION: Kiểm tra ngày/giờ khám (public - để validate trước khi đăng nhập)
router.get('/check-ngay-lam-viec', khamXinViecController.kiemTraNgayLamViec);
router.get('/check-gio-kham', khamXinViecController.kiemTraGioKham);

// Routes cho bệnh nhân
router.post('/', verifyToken, khamXinViecController.taoLichKhamXinViec);
router.get('/', verifyToken, khamXinViecController.layDanhSachKhamXinViec);
router.get('/:id', verifyToken, khamXinViecController.layChiTietKhamXinViec);

// Routes cho bác sĩ
router.post('/:id/gui-email', verifyToken, khamXinViecController.guiEmailKetQuaChoHR);

// Routes cho admin
router.get('/thong-ke/cong-ty', verifyToken, khamXinViecController.thongKeTheoCongTy);

module.exports = router;
