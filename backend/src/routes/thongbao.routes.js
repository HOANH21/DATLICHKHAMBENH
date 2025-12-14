const express = require('express');
const router = express.Router();
const thongBaoController = require('../controllers/thongbao.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const { checkRole } = require('../middlewares/role.middleware');

// Protected routes
router.get('/', verifyToken, thongBaoController.layDanhSach);
router.get('/cua-toi', verifyToken, thongBaoController.layThongBaoCuaToi);
router.get('/:id', verifyToken, thongBaoController.layChiTiet);
router.post('/',
    verifyToken,
    checkRole(['Quản trị viên (Admin)', 'Lễ tân']),
    thongBaoController.taoMoi
);
router.post('/hang-loat',
    verifyToken,
    checkRole(['Quản trị viên (Admin)']),
    thongBaoController.taoHangLoat
);
router.put('/:id/da-doc', verifyToken, thongBaoController.danhDauDaDoc);
router.put('/tat-ca/da-doc', verifyToken, thongBaoController.danhDauTatCaDaDoc);
router.delete('/:id', verifyToken, thongBaoController.xoa);
router.delete('/nhieu/xoa', verifyToken, thongBaoController.xoaNhieu);

module.exports = router;
