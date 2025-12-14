const express = require('express');
const router = express.Router();
const nguoiDungController = require('../controllers/nguoidung.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const upload = require('../middlewares/upload.middleware');
const uploadBenhNhan = require('../middlewares/upload-benhnhan.middleware');

// Public routes - không cần authentication
router.post('/benh-nhan/:id/upload-anh', uploadBenhNhan.single('anh'), nguoiDungController.uploadAnhBenhNhan);

// Tất cả routes đều cần authentication
router.use(verifyToken);

// Routes cho người dùng hiện tại
router.get('/thong-tin', nguoiDungController.layThongTinCaNhan);
router.put('/cap-nhat', nguoiDungController.capNhatThongTinCaNhan);
router.post('/upload-avatar', upload.single('avatar'), nguoiDungController.uploadAvatar);

// CRUD người dùng
router.get('/', nguoiDungController.layDanhSach);
router.get('/:id', nguoiDungController.layChiTiet);
router.post('/', nguoiDungController.taoMoi);
router.put('/:id', nguoiDungController.capNhat);
router.delete('/:id', nguoiDungController.xoa);

// Chức năng đặc biệt
router.put('/:id/doi-mat-khau', nguoiDungController.doiMatKhau);
router.put('/:id/phe-duyet', nguoiDungController.pheDuyet);
router.put('/:id/trang-thai', nguoiDungController.thayDoiTrangThai);

module.exports = router;
