const express = require('express');
const router = express.Router();
const phongKhamController = require('../controllers/phongkham.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');

// Public routes
router.get('/tat-ca', phongKhamController.layTatCa);

// Protected routes
router.get('/', verifyToken, phongKhamController.layDanhSach);
router.get('/:id', verifyToken, phongKhamController.layChiTiet);
router.post('/',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Trưởng khoa']),
    phongKhamController.taoMoi
);
router.put('/:id',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Trưởng khoa']),
    phongKhamController.capNhat
);
router.put('/:id/trang-thai',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Trưởng khoa']),
    phongKhamController.thayDoiTrangThai
);
router.delete('/:id',
    verifyToken,
    checkRole(['Quản trị viên (Admin)']),
    phongKhamController.xoa
);

module.exports = router;
