const express = require('express');
const router = express.Router();
const baoCaoController = require('../controllers/baocao.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');

// Protected routes - Chỉ Admin, Ban giám đốc, Trưởng khoa truy cập
router.get('/tong-quan',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Ban giám đốc', 'Trưởng khoa']),
    baoCaoController.baoCaoTongQuan
);

router.get('/dat-lich-theo-thoi-gian',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Ban giám đốc', 'Trưởng khoa']),
    baoCaoController.baoCaoDatLichTheoThoiGian
);

router.get('/doanh-thu-theo-thoi-gian',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Ban giám đốc']),
    baoCaoController.baoCaoDoanhThuTheoThoiGian
);

router.get('/theo-bac-si',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Ban giám đốc', 'Trưởng khoa']),
    baoCaoController.baoCaoTheoBacSi
);

router.get('/theo-chuyen-khoa',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Ban giám đốc', 'Trưởng khoa']),
    baoCaoController.baoCaoTheoChuyenKhoa
);

router.get('/dich-vu-pho-bien',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Ban giám đốc']),
    baoCaoController.baoCaoDichVuPhoBien
);

module.exports = router;
