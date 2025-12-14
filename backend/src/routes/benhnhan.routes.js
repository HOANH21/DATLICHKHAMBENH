const express = require('express');
const router = express.Router();
const { BenhNhan, NguoiDung } = require('../models');

// Public route - Lấy danh sách bệnh nhân (không cần authentication)
router.get('/', async (req, res) => {
    try {
        const benhNhans = await BenhNhan.findAll({
            include: [{
                model: NguoiDung,
                as: 'nguoiDung',
                attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai', 'avatar', 'gioi_tinh', 'ngay_sinh', 'dia_chi']
            }],
            order: [['id', 'ASC']]
        });

        // Merge thông tin bệnh nhân với thông tin người dùng
        const result = benhNhans.map(bn => ({
            id: bn.id,
            ma_benh_nhan: bn.ma_benh_nhan,
            ho_ten: bn.nguoiDung ? bn.nguoiDung.ho_ten : null,
            avatar: bn.nguoiDung ? bn.nguoiDung.avatar : null,
            email: bn.nguoiDung ? bn.nguoiDung.email : null,
            so_dien_thoai: bn.nguoiDung ? bn.nguoiDung.so_dien_thoai : null,
            gioi_tinh: bn.nguoiDung ? bn.nguoiDung.gioi_tinh : null,
            ngay_sinh: bn.nguoiDung ? bn.nguoiDung.ngay_sinh : null,
            dia_chi: bn.nguoiDung ? bn.nguoiDung.dia_chi : null,
            nhom_mau: bn.nhom_mau,
            chieu_cao: bn.chieu_cao,
            can_nang: bn.can_nang
        }));

        return res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách bệnh nhân:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách bệnh nhân',
            error: error.message
        });
    }
});

module.exports = router;
