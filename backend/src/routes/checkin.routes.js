const express = require('express');
const router = express.Router();
const checkinController = require('../controllers/checkin.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');
const multer = require('multer');
const upload = multer({ dest: 'temp/qrcodes/' });

// Route xác minh QR từ text/JSON
router.post('/verify-qr',
    verifyToken,
    checkRole(['Lễ tân', 'Quản trị viên (Admin)']),
    checkinController.verifyQRCode
);

// Route xác minh QR từ upload ảnh
router.post('/verify-qr-image',
    verifyToken,
    checkRole(['Lễ tân', 'Quản trị viên (Admin)']),
    upload.single('qrImage'),
    checkinController.verifyQRFromImage
);

// Route xác nhận check-in
router.post('/confirm',
    verifyToken,
    checkRole(['Lễ tân', 'Quản trị viên (Admin)']),
    checkinController.confirmCheckIn
);

// Route lấy lịch sử check-in
router.get('/history',
    verifyToken,
    checkRole(['Lễ tân', 'Quản trị viên (Admin)', 'Bác sĩ']),
    checkinController.getCheckInHistory
);

module.exports = router;
