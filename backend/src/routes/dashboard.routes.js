const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboard.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

// Tất cả routes đều cần authentication
router.use(verifyToken);

// Thống kê tổng quan
router.get('/thong-ke', dashboardController.thongKeTongQuan);

// Biểu đồ doanh thu
router.get('/bieu-do-doanh-thu', dashboardController.bieuDoDoanhThu);

// Hoạt động gần đây
router.get('/hoat-dong-gan-day', dashboardController.hoatDongGanDay);

module.exports = router;
