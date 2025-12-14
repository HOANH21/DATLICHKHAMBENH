const express = require('express');
const router = express.Router();
const dichVuController = require('../controllers/dichvu.controller');

// Public routes - Không cần xác thực
router.get('/', dichVuController.layDanhSach);
router.get('/:id', dichVuController.chiTiet);
router.get('/chuyen-khoa/:id', dichVuController.layTheoChuyenKhoa);

module.exports = router;
