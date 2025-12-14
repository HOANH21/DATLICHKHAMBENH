const express = require('express');
const router = express.Router();
const lichLamViecController = require('../controllers/lichlamviec.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');

// Public routes
router.get('/bac-si/:bac_si_id', lichLamViecController.layLichTheoBacSi);

// Protected routes
router.get('/', verifyToken, lichLamViecController.layDanhSach);
router.get('/:id', verifyToken, lichLamViecController.layChiTiet);
router.post('/',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Trưởng khoa', 'Lễ tân']),
    lichLamViecController.taoMoi
);
router.post('/hang-loat',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Trưởng khoa']),
    lichLamViecController.taoHangLoat
);
router.put('/:id',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Trưởng khoa', 'Lễ tân']),
    lichLamViecController.capNhat
);
router.delete('/:id',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Trưởng khoa']),
    lichLamViecController.xoa
);

module.exports = router;
