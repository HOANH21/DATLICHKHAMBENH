const express = require('express');
const router = express.Router();
const caiDatController = require('../controllers/caidatheothong.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');

// Chỉ Admin mới được truy cập
const adminOnly = checkRole('Quản trị viên (Admin)');

// Lấy tất cả cài đặt
router.get('/', verifyToken, adminOnly, caiDatController.layTatCa);

// Lấy cài đặt theo nhóm
router.get('/nhom/:nhom', verifyToken, adminOnly, caiDatController.layTheoNhom);

// Lấy một cài đặt
router.get('/:khoa', verifyToken, adminOnly, caiDatController.layMotCaiDat);

// Cập nhật cài đặt (bulk)
router.put('/', verifyToken, adminOnly, caiDatController.capNhat);

// Cập nhật một cài đặt
router.put('/:khoa', verifyToken, adminOnly, caiDatController.capNhatMot);

// Reset về mặc định
router.post('/reset', verifyToken, adminOnly, caiDatController.resetMacDinh);

module.exports = router;
