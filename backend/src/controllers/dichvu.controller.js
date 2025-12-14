const { DichVu, ChuyenKhoa } = require('../models');
const { Op } = require('sequelize');

// Lấy danh sách dịch vụ
exports.layDanhSach = async (req, res) => {
    try {
        const { chuyen_khoa_id, keyword, trang_thai } = req.query;

        const whereClause = {};

        // Lọc theo chuyên khoa
        if (chuyen_khoa_id) {
            whereClause.chuyen_khoa_id = chuyen_khoa_id;
        }

        // Lọc theo trạng thái
        if (trang_thai) {
            whereClause.trang_thai = trang_thai;
        } else {
            // Mặc định chỉ lấy dịch vụ đang hoạt động
            whereClause.trang_thai = 'Hoạt động';
        }

        // Tìm kiếm theo từ khóa
        if (keyword) {
            whereClause[Op.or] = [
                { ten_dich_vu: { [Op.like]: `%${keyword}%` } },
                { mo_ta: { [Op.like]: `%${keyword}%` } }
            ];
        }

        const dichVus = await DichVu.findAll({
            where: whereClause,
            include: [
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa', 'icon']
                }
            ],
            order: [['ten_dich_vu', 'ASC']]
        });

        console.log(`✅ Lấy danh sách dịch vụ thành công: ${dichVus.length} dịch vụ`);

        res.json({
            success: true,
            data: dichVus,
            total: dichVus.length
        });

    } catch (error) {
        console.error('❌ Lỗi khi lấy danh sách dịch vụ:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách dịch vụ'
        });
    }
};

// Lấy chi tiết dịch vụ
exports.chiTiet = async (req, res) => {
    try {
        const { id } = req.params;

        const dichVu = await DichVu.findByPk(id, {
            include: [
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa', 'mo_ta', 'icon']
                }
            ]
        });

        if (!dichVu) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy dịch vụ'
            });
        }

        res.json({
            success: true,
            data: dichVu
        });

    } catch (error) {
        console.error('❌ Lỗi khi lấy chi tiết dịch vụ:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy chi tiết dịch vụ'
        });
    }
};

// Lấy dịch vụ theo chuyên khoa
exports.layTheoChuyenKhoa = async (req, res) => {
    try {
        const { id } = req.params; // ID chuyên khoa

        const dichVus = await DichVu.findAll({
            where: {
                chuyen_khoa_id: id,
                trang_thai: 'Hoạt động'
            },
            include: [
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa', 'icon']
                }
            ],
            order: [['ten_dich_vu', 'ASC']]
        });

        res.json({
            success: true,
            data: dichVus,
            total: dichVus.length
        });

    } catch (error) {
        console.error('❌ Lỗi khi lấy dịch vụ theo chuyên khoa:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy dịch vụ theo chuyên khoa'
        });
    }
};

module.exports = exports;
