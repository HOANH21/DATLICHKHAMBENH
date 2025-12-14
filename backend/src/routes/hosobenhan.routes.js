const express = require('express');
const router = express.Router();
const hoSoBenhAnController = require('../controllers/hosobenhan.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

// Lấy danh sách hồ sơ bệnh án (cần đăng nhập)
router.get('/', verifyToken, hoSoBenhAnController.layDanhSach);

// Lấy chi tiết hồ sơ bệnh án
router.get('/:id', verifyToken, hoSoBenhAnController.chiTiet);

// Tạo hồ sơ bệnh án mới (chỉ bác sĩ)
router.post('/', verifyToken, hoSoBenhAnController.taoHoSo);

module.exports = router;
