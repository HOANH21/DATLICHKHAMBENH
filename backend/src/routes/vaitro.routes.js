const express = require('express');
const router = express.Router();
const vaiTroController = require('../controllers/vaitro.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');

// Public routes
router.get('/danh-sach', vaiTroController.layDanhSachVaiTro); // Backward compatibility
router.get('/tat-ca', vaiTroController.layTatCaVaiTro);

// Protected routes - Chỉ Admin
router.get('/',
    verifyToken,
    checkRole('Quản trị viên (Admin)'),
    vaiTroController.layDanhSach
);
router.get('/:id',
    verifyToken,
    checkRole('Quản trị viên (Admin)'),
    vaiTroController.layChiTiet
);
router.post('/',
    verifyToken,
    checkRole('Quản trị viên (Admin)'),
    vaiTroController.taoMoi
);
router.put('/:id',
    verifyToken,
    checkRole('Quản trị viên (Admin)'),
    vaiTroController.capNhat
);
router.delete('/:id',
    verifyToken,
    checkRole('Quản trị viên (Admin)'),
    vaiTroController.xoa
);

module.exports = router;
