const express = require('express');
const router = express.Router();
const phanHoiController = require('../controllers/phanhoi.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');

// Routes cho Admin
router.get('/danh-sach', verifyToken, checkRole(['Quản trị viên']), phanHoiController.layDanhSach);
router.get('/thong-ke', verifyToken, checkRole(['Quản trị viên']), phanHoiController.thongKe);
router.post('/:id/tra-loi', verifyToken, checkRole(['Quản trị viên']), phanHoiController.traLoi);
router.put('/:id/trang-thai', verifyToken, checkRole(['Quản trị viên']), phanHoiController.capNhatTrangThai);
router.delete('/:id', verifyToken, checkRole(['Quản trị viên']), phanHoiController.xoa);

// Routes cho User
router.get('/cua-toi', verifyToken, phanHoiController.layPhanHoiCuaToi);
router.post('/tao-moi', verifyToken, phanHoiController.taoMoi);
router.post('/:id/danh-gia', verifyToken, phanHoiController.danhGia);

// Routes chung
router.get('/:id', verifyToken, phanHoiController.chiTiet);

module.exports = router;
