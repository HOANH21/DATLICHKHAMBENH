const { VaiTro } = require('../models');
const { Op } = require('sequelize');

// Lấy danh sách vai trò
exports.layDanhSach = async (req, res) => {
    try {
        const { keyword } = req.query;

        const whereClause = {};

        if (keyword) {
            whereClause.ten_vai_tro = {
                [Op.like]: `%${keyword}%`
            };
        }

        const vaiTros = await VaiTro.findAll({
            where: whereClause,
            attributes: ['id', 'ten_vai_tro', 'mo_ta', 'ngay_tao'],
            order: [['id', 'ASC']]
        });

        res.json({
            success: true,
            data: {
                vaitros: vaiTros
            }
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách vai trò:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách vai trò'
        });
    }
};

// Lấy danh sách vai trò (trừ Bệnh nhân) - Giữ lại cho backward compatibility
exports.layDanhSachVaiTro = async (req, res) => {
    try {
        const vaiTros = await VaiTro.findAll({
            where: {
                id: {
                    [Op.ne]: 1 // Không lấy vai trò Bệnh nhân
                }
            },
            attributes: ['id', 'ten_vai_tro', 'mo_ta'],
            order: [['id', 'ASC']]
        });

        res.json({
            success: true,
            data: vaiTros
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách vai trò:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách vai trò'
        });
    }
};

// Lấy tất cả vai trò (bao gồm Bệnh nhân)
exports.layTatCaVaiTro = async (req, res) => {
    try {
        const vaiTros = await VaiTro.findAll({
            attributes: ['id', 'ten_vai_tro', 'mo_ta'],
            order: [['id', 'ASC']]
        });

        res.json({
            success: true,
            data: {
                vaitros: vaiTros
            }
        });
    } catch (error) {
        console.error('Lỗi lấy tất cả vai trò:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy vai trò'
        });
    }
};

// Lấy chi tiết vai trò
exports.layChiTiet = async (req, res) => {
    try {
        const { id } = req.params;

        const vaiTro = await VaiTro.findByPk(id, {
            attributes: ['id', 'ten_vai_tro', 'mo_ta', 'ngay_tao']
        });

        if (!vaiTro) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy vai trò'
            });
        }

        res.json({
            success: true,
            data: {
                vaitro: vaiTro
            }
        });
    } catch (error) {
        console.error('Lỗi lấy chi tiết vai trò:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy chi tiết vai trò'
        });
    }
};

// Tạo vai trò mới
exports.taoMoi = async (req, res) => {
    try {
        const { ten_vai_tro, mo_ta } = req.body;

        // Validate
        if (!ten_vai_tro) {
            return res.status(400).json({
                success: false,
                message: 'Tên vai trò là bắt buộc'
            });
        }

        // Kiểm tra trùng tên
        const existing = await VaiTro.findOne({
            where: { ten_vai_tro }
        });

        if (existing) {
            return res.status(400).json({
                success: false,
                message: 'Tên vai trò đã tồn tại'
            });
        }

        const vaiTro = await VaiTro.create({
            ten_vai_tro,
            mo_ta: mo_ta || null
        });

        res.status(201).json({
            success: true,
            message: 'Tạo vai trò thành công',
            data: {
                vaitro: vaiTro
            }
        });
    } catch (error) {
        console.error('Lỗi tạo vai trò:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi tạo vai trò'
        });
    }
};

// Cập nhật vai trò
exports.capNhat = async (req, res) => {
    try {
        const { id } = req.params;
        const { ten_vai_tro, mo_ta } = req.body;

        const vaiTro = await VaiTro.findByPk(id);

        if (!vaiTro) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy vai trò'
            });
        }

        // Validate
        if (!ten_vai_tro) {
            return res.status(400).json({
                success: false,
                message: 'Tên vai trò là bắt buộc'
            });
        }

        // Kiểm tra trùng tên (trừ chính nó)
        const existing = await VaiTro.findOne({
            where: {
                ten_vai_tro,
                id: { [Op.ne]: id }
            }
        });

        if (existing) {
            return res.status(400).json({
                success: false,
                message: 'Tên vai trò đã tồn tại'
            });
        }

        await vaiTro.update({
            ten_vai_tro,
            mo_ta: mo_ta || null
        });

        res.json({
            success: true,
            message: 'Cập nhật vai trò thành công',
            data: {
                vaitro: vaiTro
            }
        });
    } catch (error) {
        console.error('Lỗi cập nhật vai trò:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi cập nhật vai trò'
        });
    }
};

// Xóa vai trò
exports.xoa = async (req, res) => {
    try {
        const { id } = req.params;

        // Không cho xóa vai trò hệ thống (1-4)
        if ([1, 2, 3, 4].includes(parseInt(id))) {
            return res.status(400).json({
                success: false,
                message: 'Không thể xóa vai trò hệ thống'
            });
        }

        const vaiTro = await VaiTro.findByPk(id);

        if (!vaiTro) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy vai trò'
            });
        }

        // Kiểm tra có người dùng nào đang dùng vai trò này không
        const { NguoiDung } = require('../models');
        const countUsers = await NguoiDung.count({
            where: { vai_tro_id: id }
        });

        if (countUsers > 0) {
            return res.status(400).json({
                success: false,
                message: `Không thể xóa vai trò này vì có ${countUsers} người dùng đang sử dụng`
            });
        }

        await vaiTro.destroy();

        res.json({
            success: true,
            message: 'Xóa vai trò thành công'
        });
    } catch (error) {
        console.error('Lỗi xóa vai trò:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi xóa vai trò'
        });
    }
};
