const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

// Public routes
router.post('/dang-ky', authController.dangKy); // Đăng ký bệnh nhân
router.post('/dang-ky-nhan-vien', authController.dangKyNhanVien); // Đăng ký nhân viên
router.post('/dang-nhap', authController.dangNhap); // Đăng nhập chung (deprecated)
router.post('/dang-nhap-quan-tri', authController.dangNhapQuanTri); // ✅ Đăng nhập quản trị (chỉ nhân viên)
router.post('/dang-nhap-benh-nhan', authController.dangNhapBenhNhan); // ✅ Đăng nhập bệnh nhân
router.post('/xac-thuc-email', authController.xacThucEmail);
router.post('/quen-mat-khau', authController.quenMatKhau);
router.post('/dat-lai-mat-khau', authController.datLaiMatKhau); // ✅ Đặt lại mật khẩu

// Protected routes
router.post('/doi-mat-khau', verifyToken, authController.doiMatKhau);

module.exports = router;
