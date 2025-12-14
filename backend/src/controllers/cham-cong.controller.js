const { ChamCong, NguoiDung } = require('../models');
const { Op } = require('sequelize');

// Lấy danh sách chấm công
exports.layDanhSach = async (req, res) => {
    try {
        const {
            nguoi_dung_id,
            thang, // YYYY-MM
            trang_thai,
            page = 1,
            limit = 100
        } = req.query;

        const where = {};

        // Filter theo người dùng
        if (nguoi_dung_id) {
            where.nguoi_dung_id = nguoi_dung_id;
        }

        // Filter theo tháng
        if (thang) {
            const [year, month] = thang.split('-');
            const firstDay = new Date(year, month - 1, 1);
            const lastDay = new Date(year, month, 0);

            where.ngay = {
                [Op.between]: [firstDay, lastDay]
            };
        }

        // Filter theo trạng thái
        if (trang_thai) {
            where.trang_thai = trang_thai;
        }

        const offset = (page - 1) * limit;

        const { rows: data, count: total } = await ChamCong.findAndCountAll({
            where,
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email']
                }
            ],
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['ngay', 'DESC']]
        });

        res.json({
            success: true,
            data: {
                chamCong: data,
                pagination: {
                    total,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(total / limit)
                }
            }
        });
    } catch (error) {
        console.error('❌ Lỗi lấy danh sách chấm công:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách',
            error: error.message
        });
    }
};

// Chấm công (thêm/cập nhật)
exports.chamCong = async (req, res) => {
    try {
        const {
            nguoi_dung_id,
            ngay,
            gio_vao,
            gio_ra,
            ghi_chu
        } = req.body;

        // Validation
        if (!nguoi_dung_id || !ngay) {
            return res.status(400).json({
                success: false,
                message: 'Thiếu thông tin bắt buộc'
            });
        }

        // Tính tổng giờ làm việc
        let tong_gio = null;
        let trang_thai = 'Nghỉ';

        if (gio_vao && gio_ra) {
            const [vao_h, vao_m] = gio_vao.split(':').map(Number);
            const [ra_h, ra_m] = gio_ra.split(':').map(Number);

            const minutes_vao = vao_h * 60 + vao_m;
            const minutes_ra = ra_h * 60 + ra_m;

            tong_gio = ((minutes_ra - minutes_vao) / 60).toFixed(2);

            // Xác định trạng thái
            const gio_quy_dinh_vao = 8 * 60; // 08:00
            const gio_quy_dinh_ra = 17 * 60; // 17:00

            if (minutes_vao <= gio_quy_dinh_vao && minutes_ra >= gio_quy_dinh_ra) {
                trang_thai = 'Đúng giờ';
            } else if (minutes_vao > gio_quy_dinh_vao) {
                trang_thai = 'Đi muộn';
            } else if (minutes_ra < gio_quy_dinh_ra) {
                trang_thai = 'Về sớm';
            }
        }

        // Kiểm tra đã có chấm công ngày hôm đó chưa
        const existing = await ChamCong.findOne({
            where: { nguoi_dung_id, ngay }
        });

        let data;
        if (existing) {
            // Cập nhật
            await existing.update({
                gio_vao,
                gio_ra,
                tong_gio,
                trang_thai,
                ghi_chu
            });
            data = existing;
        } else {
            // Thêm mới
            data = await ChamCong.create({
                nguoi_dung_id,
                ngay,
                gio_vao,
                gio_ra,
                tong_gio,
                trang_thai,
                ghi_chu
            });
        }

        // Load lại với relationships
        const result = await ChamCong.findByPk(data.id, {
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email']
                }
            ]
        });

        res.json({
            success: true,
            message: 'Chấm công thành công',
            data: result
        });
    } catch (error) {
        console.error('❌ Lỗi chấm công:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi chấm công',
            error: error.message
        });
    }
};

// Xóa
exports.xoa = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await ChamCong.findByPk(id);

        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy bản ghi chấm công'
            });
        }

        await data.destroy();

        res.json({
            success: true,
            message: 'Xóa chấm công thành công'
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

// Thống kê chấm công theo tháng
exports.thongKe = async (req, res) => {
    try {
        const { thang } = req.query; // YYYY-MM

        if (!thang) {
            return res.status(400).json({
                success: false,
                message: 'Thiếu tham số tháng'
            });
        }

        const [year, month] = thang.split('-');
        const firstDay = new Date(year, month - 1, 1);
        const lastDay = new Date(year, month, 0);

        const where = {
            ngay: {
                [Op.between]: [firstDay, lastDay]
            }
        };

        // Tổng theo trạng thái
        const dungGio = await ChamCong.count({ where: { ...where, trang_thai: 'Đúng giờ' } });
        const diMuon = await ChamCong.count({ where: { ...where, trang_thai: 'Đi muộn' } });
        const veSom = await ChamCong.count({ where: { ...where, trang_thai: 'Về sớm' } });
        const nghi = await ChamCong.count({ where: { ...where, trang_thai: 'Nghỉ' } });

        res.json({
            success: true,
            data: {
                dung_gio: dungGio,
                di_muon: diMuon,
                ve_som: veSom,
                nghi: nghi,
                tong: dungGio + diMuon + veSom + nghi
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
