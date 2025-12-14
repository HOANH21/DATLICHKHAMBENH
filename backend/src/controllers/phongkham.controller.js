const { PhongKham } = require('../models');
const { Op } = require('sequelize');

// Lấy danh sách phòng khám
exports.layDanhSach = async (req, res) => {
    try {
        const {
            keyword,
            trang_thai,
            page = 1,
            limit = 20
        } = req.query;

        let whereCondition = {};

        if (keyword) {
            whereCondition[Op.or] = [
                { ten_phong: { [Op.like]: `%${keyword}%` } },
                { vi_tri: { [Op.like]: `%${keyword}%` } },
                { mo_ta: { [Op.like]: `%${keyword}%` } }
            ];
        }

        if (trang_thai) {
            whereCondition.trang_thai = trang_thai;
        }

        const offset = (parseInt(page) - 1) * parseInt(limit);

        const { count, rows } = await PhongKham.findAndCountAll({
            where: whereCondition,
            limit: parseInt(limit),
            offset: offset,
            order: [['ten_phong', 'ASC']]
        });

        res.json({
            success: true,
            data: {
                phongkhams: rows,
                pagination: {
                    current_page: parseInt(page),
                    total_pages: Math.ceil(count / parseInt(limit)),
                    total_items: count,
                    items_per_page: parseInt(limit)
                }
            }
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách phòng khám:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách phòng khám',
            error: error.message
        });
    }
};

// Lấy tất cả phòng khám (không phân trang)
exports.layTatCa = async (req, res) => {
    try {
        const phongKhams = await PhongKham.findAll({
            where: { trang_thai: 'hoat_dong' },
            order: [['ten_phong', 'ASC']]
        });

        res.json({
            success: true,
            data: { phongkhams: phongKhams }
        });
    } catch (error) {
        console.error('Lỗi lấy tất cả phòng khám:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy tất cả phòng khám',
            error: error.message
        });
    }
};

// Lấy chi tiết phòng khám
exports.layChiTiet = async (req, res) => {
    try {
        const { id } = req.params;

        const phongKham = await PhongKham.findByPk(id);

        if (!phongKham) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy phòng khám'
            });
        }

        res.json({
            success: true,
            data: { phongkham: phongKham }
        });
    } catch (error) {
        console.error('Lỗi lấy chi tiết phòng khám:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy chi tiết phòng khám',
            error: error.message
        });
    }
};

// Tạo phòng khám mới
exports.taoMoi = async (req, res) => {
    try {
        const { ten_phong, vi_tri, mo_ta, trang_thai } = req.body;

        // Validate
        if (!ten_phong || !vi_tri) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp tên phòng và vị trí'
            });
        }

        // Kiểm tra tên phòng đã tồn tại
        const existingPhongKham = await PhongKham.findOne({
            where: { ten_phong }
        });

        if (existingPhongKham) {
            return res.status(400).json({
                success: false,
                message: 'Tên phòng khám đã tồn tại'
            });
        }

        const phongKham = await PhongKham.create({
            ten_phong,
            vi_tri,
            mo_ta: mo_ta || '',
            trang_thai: trang_thai || 'hoat_dong'
        });

        res.status(201).json({
            success: true,
            message: 'Tạo phòng khám thành công',
            data: { phongkham: phongKham }
        });
    } catch (error) {
        console.error('Lỗi tạo phòng khám:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi tạo phòng khám',
            error: error.message
        });
    }
};

// Cập nhật phòng khám
exports.capNhat = async (req, res) => {
    try {
        const { id } = req.params;
        const { ten_phong, vi_tri, mo_ta, trang_thai } = req.body;

        const phongKham = await PhongKham.findByPk(id);

        if (!phongKham) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy phòng khám'
            });
        }

        // Kiểm tra tên phòng trùng (nếu đổi tên)
        if (ten_phong && ten_phong !== phongKham.ten_phong) {
            const existingPhongKham = await PhongKham.findOne({
                where: { ten_phong }
            });

            if (existingPhongKham) {
                return res.status(400).json({
                    success: false,
                    message: 'Tên phòng khám đã tồn tại'
                });
            }
        }

        await phongKham.update({
            ten_phong: ten_phong || phongKham.ten_phong,
            vi_tri: vi_tri || phongKham.vi_tri,
            mo_ta: mo_ta !== undefined ? mo_ta : phongKham.mo_ta,
            trang_thai: trang_thai || phongKham.trang_thai
        });

        res.json({
            success: true,
            message: 'Cập nhật phòng khám thành công',
            data: { phongkham: phongKham }
        });
    } catch (error) {
        console.error('Lỗi cập nhật phòng khám:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi cập nhật phòng khám',
            error: error.message
        });
    }
};

// Xóa phòng khám
exports.xoa = async (req, res) => {
    try {
        const { id } = req.params;

        const phongKham = await PhongKham.findByPk(id);

        if (!phongKham) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy phòng khám'
            });
        }

        // Kiểm tra xem phòng khám có đang được sử dụng không
        const { LichLamViec } = require('../models');
        const countLichLamViec = await LichLamViec.count({
            where: { phong_kham_id: id }
        });

        if (countLichLamViec > 0) {
            return res.status(400).json({
                success: false,
                message: `Không thể xóa phòng khám này vì có ${countLichLamViec} lịch làm việc đang sử dụng`
            });
        }

        await phongKham.destroy();

        res.json({
            success: true,
            message: 'Xóa phòng khám thành công'
        });
    } catch (error) {
        console.error('Lỗi xóa phòng khám:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi xóa phòng khám',
            error: error.message
        });
    }
};

// Thay đổi trạng thái phòng khám
exports.thayDoiTrangThai = async (req, res) => {
    try {
        const { id } = req.params;
        const { trang_thai } = req.body;

        if (!trang_thai) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp trạng thái'
            });
        }

        const phongKham = await PhongKham.findByPk(id);

        if (!phongKham) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy phòng khám'
            });
        }

        await phongKham.update({ trang_thai });

        res.json({
            success: true,
            message: 'Thay đổi trạng thái phòng khám thành công',
            data: { phongkham: phongKham }
        });
    } catch (error) {
        console.error('Lỗi thay đổi trạng thái phòng khám:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi thay đổi trạng thái phòng khám',
            error: error.message
        });
    }
};

module.exports = exports;
