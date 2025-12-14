const express = require('express');
const router = express.Router();
const nguoiThanController = require('../controllers/nguoithan.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');

// Tất cả routes đều cần đăng nhập và là vai trò Bệnh nhân
router.use(verifyToken);
router.use(checkRole(['Bệnh nhân']));

// GET /api/nguoi-than - Lấy danh sách người thân
router.get('/', nguoiThanController.layDanhSach);

// GET /api/nguoi-than/:id - Lấy chi tiết 1 người thân
router.get('/:id', nguoiThanController.layChiTiet);

// POST /api/nguoi-than - Thêm người thân mới
router.post('/', nguoiThanController.themMoi);

// PUT /api/nguoi-than/:id - Cập nhật thông tin người thân
router.put('/:id', nguoiThanController.capNhat);

// DELETE /api/nguoi-than/:id - Xóa người thân
router.delete('/:id', nguoiThanController.xoa);

module.exports = router;
