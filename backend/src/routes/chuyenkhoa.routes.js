const express = require('express');
const router = express.Router();
const chuyenKhoaController = require('../controllers/chuyenkhoa.controller');

// Lấy danh sách chuyên khoa
router.get('/', chuyenKhoaController.layDanhSach);

// Lấy chi tiết chuyên khoa
router.get('/:id', chuyenKhoaController.chiTiet);

module.exports = router;
