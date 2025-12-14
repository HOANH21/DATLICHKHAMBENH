const express = require('express');
const router = express.Router();
const leTanController = require('../controllers/letan.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');

// Middleware kiểm tra quyền Lễ tân hoặc Admin
const checkLeTan = checkRole('Lễ tân', 'Quản trị viên (Admin)');

// Dashboard
router.get('/dashboard', verifyToken, checkLeTan, leTanController.layThongKeDashboard);

// Quản lý lịch khám
router.get('/lich-kham', verifyToken, checkLeTan, leTanController.layDanhSachLichKham);
router.put('/lich-kham/:id/xac-nhan', verifyToken, checkLeTan, leTanController.xacNhanLichKham);
router.put('/lich-kham/:id/huy', verifyToken, checkLeTan, leTanController.huyLichKham);

// Quản lý hóa đơn
router.get('/hoa-don', verifyToken, checkLeTan, leTanController.layDanhSachHoaDon);
router.get('/hoa-don/:id', verifyToken, checkLeTan, leTanController.layChiTietHoaDon);
router.put('/hoa-don/:id/thanh-toan', verifyToken, checkLeTan, leTanController.xacNhanThanhToan);

// Thống kê doanh thu
router.get('/doanh-thu', verifyToken, checkLeTan, leTanController.layThongKeDoanhThu);

// Quản lý bệnh nhân
router.get('/benh-nhan', verifyToken, checkLeTan, leTanController.layDanhSachBenhNhan);

module.exports = router;
