const express = require('express');
const router = express.Router();
const datLichController = require('../controllers/datlich.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole, checkBenhNhan } = require('../middlewares/role.middleware');

// Routes cho bệnh nhân
router.post('/', verifyToken, checkRole('Bệnh nhân'), checkBenhNhan, datLichController.datLich);
router.get('/lich-su', verifyToken, checkRole('Bệnh nhân'), checkBenhNhan, datLichController.xemLichSuDatLich);
router.put('/:id/huy', verifyToken, checkRole('Bệnh nhân'), checkBenhNhan, datLichController.huyLich);

// Route lấy khung giờ khả dụng (Public - không cần auth để UX tốt hơn)
router.get('/bac-si/:bacSiId/available-slots', datLichController.layKhungGioKhaDung);

// Routes cho lễ tân, admin
router.get('/', verifyToken, checkRole('Lễ tân', 'Quản trị viên (Admin)'), datLichController.layDanhSachDatLich);
router.put('/:id/xac-nhan', verifyToken, checkRole('Lễ tân', 'Quản trị viên (Admin)'), datLichController.xacNhanLich);

module.exports = router;
