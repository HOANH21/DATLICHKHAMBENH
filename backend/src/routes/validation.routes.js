const express = require('express');
const router = express.Router();
const validationController = require('../controllers/validation.controller');

// ===== PUBLIC ROUTES - Không cần authentication =====

/**
 * @route   GET /api/validation/check-ngay-kham
 * @desc    Kiểm tra ngày khám có hợp lệ không (ngày nghỉ, lễ, quá khứ)
 * @query   ngay (YYYY-MM-DD)
 * @access  Public
 * @example /api/validation/check-ngay-kham?ngay=2025-11-10
 */
router.get('/check-ngay-kham', validationController.checkNgayKham);

/**
 * @route   GET /api/validation/check-bac-si-lam-viec
 * @desc    Kiểm tra bác sĩ có làm việc vào ngày/giờ này không
 * @query   bac_si_id, ngay, gio (optional)
 * @access  Public
 * @example /api/validation/check-bac-si-lam-viec?bac_si_id=1&ngay=2025-11-10&gio=10:00
 */
router.get('/check-bac-si-lam-viec', validationController.checkBacSiLamViec);

/**
 * @route   GET /api/validation/bac-si-lam-viec
 * @desc    Lấy danh sách bác sĩ làm việc vào ngày cụ thể
 * @query   ngay (YYYY-MM-DD), chuyen_khoa_id (optional)
 * @access  Public
 * @example /api/validation/bac-si-lam-viec?ngay=2025-11-10&chuyen_khoa_id=1
 */
router.get('/bac-si-lam-viec', validationController.layBacSiLamViec);

/**
 * @route   GET /api/validation/ngay-nghi
 * @desc    Lấy danh sách ngày nghỉ trong khoảng thời gian
 * @query   tu_ngay, den_ngay (optional)
 * @access  Public
 * @example /api/validation/ngay-nghi?tu_ngay=2025-11-01&den_ngay=2025-11-30
 */
router.get('/ngay-nghi', validationController.layDanhSachNgayNghi);

/**
 * @route   POST /api/validation/check-all
 * @desc    Kiểm tra tất cả validation một lần (ngày, bác sĩ, giờ, số lượng)
 * @body    { bac_si_id, ngay_kham, gio_kham }
 * @access  Public
 * @example POST /api/validation/check-all
 *          Body: { "bac_si_id": 1, "ngay_kham": "2025-11-10", "gio_kham": "10:00" }
 */
router.post('/check-all', validationController.checkAllValidation);

module.exports = router;
