const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settings.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');

// Tất cả routes yêu cầu đăng nhập và là Admin
router.use(verifyToken);
router.use(checkRole('Quản trị viên (Admin)'));

// GET /api/settings - Lấy tất cả cài đặt
router.get('/', settingsController.layTatCa);

// GET /api/settings/:khoa - Lấy cài đặt theo khóa
router.get('/:khoa', settingsController.layTheoKhoa);

// PUT /api/settings - Cập nhật hàng loạt cài đặt
router.put('/', settingsController.capNhat);

// PUT /api/settings/:khoa - Cập nhật một cài đặt
router.put('/:khoa', settingsController.capNhatMot);

// POST /api/settings/reset - Reset về mặc định
router.post('/reset', settingsController.resetMacDinh);

module.exports = router;
