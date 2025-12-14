const express = require('express');
const router = express.Router();
const danhGiaController = require('../controllers/danhgia.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');

// Public routes
router.get('/bac-si/:bac_si_id', danhGiaController.layDanhGiaTheoBacSi);

// Protected routes
router.get('/', verifyToken, danhGiaController.layDanhSach);
router.get('/:id', verifyToken, danhGiaController.layChiTiet);
router.post('/', verifyToken, danhGiaController.taoMoi);
router.put('/:id', verifyToken, danhGiaController.capNhat);
router.delete('/:id', verifyToken, checkRole(['Quản trị viên (Admin)']), danhGiaController.xoa);

module.exports = router;
