const express = require('express');
const router = express.Router();
const taiKhamController = require('../controllers/taikham.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');

// ========== BÁC SĨ ==========
// Tạo đề xuất tái khám (sau khi hoàn thành khám)
router.post(
    '/de-xuat',
    verifyToken,
    checkRole(['Bác sĩ']),
    taiKhamController.taoDeXuatTaiKham
);

// Xem danh sách đề xuất tái khám của bác sĩ
router.get(
    '/bac-si/de-xuat',
    verifyToken,
    checkRole(['Bác sĩ']),
    taiKhamController.layDanhSachDeXuatCuaBacSi
);

// ========== BỆNH NHÂN ==========
// Xem danh sách đề xuất tái khám của bệnh nhân
router.get(
    '/benh-nhan/de-xuat',
    verifyToken,
    checkRole(['Bệnh nhân']),
    taiKhamController.layDanhSachDeXuatCuaBenhNhan
);

// Đặt lịch tái khám từ đề xuất
router.post(
    '/benh-nhan/dat-lich/:de_xuat_id',
    verifyToken,
    checkRole(['Bệnh nhân']),
    taiKhamController.datLichTaiKham
);

// Lấy danh sách lịch tái khám đã đặt của bệnh nhân
router.get(
    '/benh-nhan/lich-tai-kham',
    verifyToken,
    checkRole(['Bệnh nhân']),
    taiKhamController.layDanhSachLichTaiKhamCuaBenhNhan
);

// ========== LỄ TÂN ==========
// Xem tất cả lịch tái khám cần duyệt
router.get(
    '/le-tan/danh-sach',
    verifyToken,
    checkRole(['Lễ tân', 'Admin']),
    taiKhamController.layDanhSachLichTaiKham
);

// Duyệt lịch tái khám
router.put(
    '/le-tan/duyet/:dat_lich_id',
    verifyToken,
    checkRole(['Lễ tân', 'Admin']),
    taiKhamController.duyetLichTaiKham
);

// ========== CHUNG ==========
// Tìm bệnh nhân theo mã bệnh nhân hoặc mã đặt lịch
router.get(
    '/tim-benh-nhan/:ma',
    verifyToken,
    checkRole(['Lễ tân', 'Admin', 'Bác sĩ']),
    taiKhamController.timBenhNhanTheoMa
);

// Đặt lịch tái khám trực tiếp (không qua đề xuất)
router.post(
    '/dat-lich-truc-tiep',
    verifyToken,
    checkRole(['Lễ tân', 'Admin']),
    taiKhamController.datLichTaiKhamTrucTiep
);

// Lấy chi tiết đề xuất tái khám
router.get(
    '/de-xuat/:id',
    verifyToken,
    taiKhamController.layChiTietDeXuat
);

// Thống kê tái khám
router.get(
    '/thong-ke',
    verifyToken,
    checkRole(['Admin', 'Giám đốc', 'Trưởng khoa']),
    taiKhamController.thongKeTaiKham
);

module.exports = router;
