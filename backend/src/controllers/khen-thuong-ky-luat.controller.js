const { KhenThuongKyLuat, NguoiDung } = require('../models');
const { Op } = require('sequelize');

// Lấy danh sách khen thưởng/kỷ luật
exports.layDanhSach = async (req, res) => {
    try {
        const {
            loai, // 'Khen thưởng' hoặc 'Kỷ luật'
            nam,
            keyword,
            page = 1,
            limit = 50
        } = req.query;

        const where = {};

        // Filter theo loại
        if (loai) {
            where.loai = loai;
        }

        // Filter theo năm
        if (nam) {
            where.ngay_ap_dung = {
                [Op.between]: [`${nam}-01-01`, `${nam}-12-31`]
            };
        }

        // Search
        if (keyword) {
            where[Op.or] = [
                { ly_do: { [Op.like]: `%${keyword}%` } },
                { hinh_thuc: { [Op.like]: `%${keyword}%` } }
            ];
        }

        const offset = (page - 1) * limit;

        const { rows: data, count: total } = await KhenThuongKyLuat.findAndCountAll({
            where,
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email']
                },
                {
                    model: NguoiDung,
                    as: 'nguoiQuyetDinh',
                    attributes: ['id', 'ho_ten', 'email']
                }
            ],
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['ngay_ap_dung', 'DESC']]
        });

        res.json({
            success: true,
            data: {
                khenThuongKyLuat: data,
                pagination: {
                    total,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(total / limit)
                }
            }
        });
    } catch (error) {
        console.error('❌ Lỗi lấy danh sách khen thưởng/kỷ luật:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách',
            error: error.message
        });
    }
};

// Lấy chi tiết
exports.layChiTiet = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await KhenThuongKyLuat.findByPk(id, {
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai']
                },
                {
                    model: NguoiDung,
                    as: 'nguoiQuyetDinh',
                    attributes: ['id', 'ho_ten', 'email']
                }
            ]
        });

        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy bản ghi'
            });
        }

        res.json({
            success: true,
            data
        });
    } catch (error) {
        console.error('❌ Lỗi lấy chi tiết:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Thêm mới
exports.themMoi = async (req, res) => {
    try {
        const {
            nguoi_dung_id,
            loai,
            hinh_thuc,
            ly_do,
            ngay_ap_dung,
            gia_tri,
            thoi_gian_ap_dung,
            file_url,
            ghi_chu
        } = req.body;

        // Validation
        if (!nguoi_dung_id || !loai || !hinh_thuc || !ly_do || !ngay_ap_dung) {
            return res.status(400).json({
                success: false,
                message: 'Thiếu thông tin bắt buộc'
            });
        }

        // Người quyết định là user hiện tại
        const nguoi_quyet_dinh_id = req.userId;

        const data = await KhenThuongKyLuat.create({
            nguoi_dung_id,
            loai,
            hinh_thuc,
            ly_do,
            ngay_ap_dung,
            gia_tri,
            thoi_gian_ap_dung,
            nguoi_quyet_dinh_id,
            file_url,
            ghi_chu
        });

        // Load lại với relationships
        const result = await KhenThuongKyLuat.findByPk(data.id, {
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email']
                },
                {
                    model: NguoiDung,
                    as: 'nguoiQuyetDinh',
                    attributes: ['id', 'ho_ten', 'email']
                }
            ]
        });

        res.status(201).json({
            success: true,
            message: `Thêm ${loai.toLowerCase()} thành công`,
            data: result
        });
    } catch (error) {
        console.error('❌ Lỗi thêm mới:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi thêm mới',
            error: error.message
        });
    }
};

// Cập nhật
exports.capNhat = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            hinh_thuc,
            ly_do,
            ngay_ap_dung,
            gia_tri,
            thoi_gian_ap_dung,
            file_url,
            ghi_chu
        } = req.body;

        const data = await KhenThuongKyLuat.findByPk(id);

        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy bản ghi'
            });
        }

        await data.update({
            hinh_thuc,
            ly_do,
            ngay_ap_dung,
            gia_tri,
            thoi_gian_ap_dung,
            file_url,
            ghi_chu
        });

        // Load lại với relationships
        const result = await KhenThuongKyLuat.findByPk(id, {
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email']
                },
                {
                    model: NguoiDung,
                    as: 'nguoiQuyetDinh',
                    attributes: ['id', 'ho_ten', 'email']
                }
            ]
        });

        res.json({
            success: true,
            message: 'Cập nhật thành công',
            data: result
        });
    } catch (error) {
        console.error('❌ Lỗi cập nhật:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi cập nhật',
            error: error.message
        });
    }
};

// Xóa
exports.xoa = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await KhenThuongKyLuat.findByPk(id);

        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy bản ghi'
            });
        }

        await data.destroy();

        res.json({
            success: true,
            message: 'Xóa thành công'
        });
    } catch (error) {
        console.error('❌ Lỗi xóa:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi xóa',
            error: error.message
        });
    }
};

// Thống kê
exports.thongKe = async (req, res) => {
    try {
        const { nam = new Date().getFullYear() } = req.query;

        const where = {
            ngay_ap_dung: {
                [Op.between]: [`${nam}-01-01`, `${nam}-12-31`]
            }
        };

        // Tổng khen thưởng
        const tongKhenThuong = await KhenThuongKyLuat.count({
            where: { ...where, loai: 'Khen thưởng' }
        });

        // Tổng kỷ luật
        const tongKyLuat = await KhenThuongKyLuat.count({
            where: { ...where, loai: 'Kỷ luật' }
        });

        // Tổng giá trị khen thưởng
        const tongGiaTri = await KhenThuongKyLuat.sum('gia_tri', {
            where: { ...where, loai: 'Khen thưởng' }
        });

        // Theo hình thức khen thưởng
        const theoHinhThucKT = await KhenThuongKyLuat.findAll({
            where: { ...where, loai: 'Khen thưởng' },
            attributes: [
                'hinh_thuc',
                [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'so_luong']
            ],
            group: ['hinh_thuc']
        });

        // Theo hình thức kỷ luật
        const theoHinhThucKL = await KhenThuongKyLuat.findAll({
            where: { ...where, loai: 'Kỷ luật' },
            attributes: [
                'hinh_thuc',
                [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'so_luong']
            ],
            group: ['hinh_thuc']
        });

        res.json({
            success: true,
            data: {
                tong_khen_thuong: tongKhenThuong,
                tong_ky_luat: tongKyLuat,
                tong_gia_tri: tongGiaTri || 0,
                theo_hinh_thuc_khen_thuong: theoHinhThucKT,
                theo_hinh_thuc_ky_luat: theoHinhThucKL
            }
        });
    } catch (error) {
        console.error('❌ Lỗi thống kê:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi thống kê',
            error: error.message
        });
    }
};
