const express = require('express');
const router = express.Router();
const truongKhoaController = require('../controllers/truongkhoa.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');

// Tất cả routes yêu cầu đăng nhập và vai trò Trưởng khoa
router.use(authenticateToken);
router.use(checkRole('Trưởng khoa'));

// =====================================================
// DASHBOARD
// =====================================================
router.get('/dashboard', truongKhoaController.getDashboard);

// =====================================================
// QUẢN LÝ BÁC SĨ
// =====================================================
router.get('/bac-si', truongKhoaController.getDoctorsByDepartment);
router.get('/bac-si/thong-ke', truongKhoaController.getDoctorStatistics);
router.put('/bac-si/:id', truongKhoaController.updateDoctor);

// =====================================================
// QUẢN LÝ CHUYÊN KHOA
// =====================================================
router.get('/chuyen-khoa', truongKhoaController.getDepartmentInfo);
router.get('/tat-ca-chuyen-khoa', truongKhoaController.getAllDepartments);
router.get('/chuyen-khoa/:id', truongKhoaController.getDepartmentById);
router.put('/chuyen-khoa', truongKhoaController.updateDepartment);
router.get('/benh-nhan', truongKhoaController.getPatientsByDepartment);

// =====================================================
// QUẢN LÝ DỊCH VỤ
// =====================================================
router.get('/dich-vu', truongKhoaController.getServicesByDepartment);
router.post('/dich-vu', truongKhoaController.createService);
router.put('/dich-vu/:id', truongKhoaController.updateService);
router.delete('/dich-vu/:id', truongKhoaController.deleteService);

// =====================================================
// BÁO CÁO THỐNG KÊ
// =====================================================
router.get('/bao-cao/tong-quan', truongKhoaController.getOverviewReport);
router.get('/bao-cao/hieu-qua-bac-si', truongKhoaController.getDoctorPerformanceReport);
router.get('/bao-cao/doanh-thu', truongKhoaController.getRevenueReport);

module.exports = router;
