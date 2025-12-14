const { ChungChi, NguoiDung } = require('../models');
const { Op } = require('sequelize');

// Lấy danh sách chứng chỉ
exports.layDanhSach = async (req, res) => {
    try {
        const {
            nguoi_dung_id,
            loai_chung_chi,
            keyword,
            sap_het_han, // true/false
            page = 1,
            limit = 50
        } = req.query;

        const where = {};

        // Filter theo người dùng
        if (nguoi_dung_id) {
            where.nguoi_dung_id = nguoi_dung_id;
        }

        // Filter theo loại
        if (loai_chung_chi) {
            where.loai_chung_chi = loai_chung_chi;
        }

        // Search
        if (keyword) {
            where[Op.or] = [
                { ten_chung_chi: { [Op.like]: `%${keyword}%` } },
                { noi_cap: { [Op.like]: `%${keyword}%` } }
            ];
        }

        // Filter sắp hết hạn (trong vòng 3 tháng)
        if (sap_het_han === 'true') {
            const today = new Date();
            const threeMonthsLater = new Date();
            threeMonthsLater.setMonth(today.getMonth() + 3);

            where.ngay_het_han = {
                [Op.between]: [today, threeMonthsLater]
            };
        }

        const offset = (page - 1) * limit;

        const { rows: data, count: total } = await ChungChi.findAndCountAll({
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
            order: [['ngay_cap', 'DESC']]
        });

        res.json({
            success: true,
            data: {
                chungChi: data,
                pagination: {
                    total,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(total / limit)
                }
            }
        });
    } catch (error) {
        console.error('❌ Lỗi lấy danh sách chứng chỉ:', error);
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

        const data = await ChungChi.findByPk(id, {
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai']
                }
            ]
        });

        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy chứng chỉ'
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
            ten_chung_chi,
            loai_chung_chi,
            noi_cap,
            ngay_cap,
            ngay_het_han,
            file_url,
            ghi_chu
        } = req.body;

        // Validation
        if (!nguoi_dung_id || !ten_chung_chi || !loai_chung_chi || !noi_cap || !ngay_cap) {
            return res.status(400).json({
                success: false,
                message: 'Thiếu thông tin bắt buộc'
            });
        }

        const data = await ChungChi.create({
            nguoi_dung_id,
            ten_chung_chi,
            loai_chung_chi,
            noi_cap,
            ngay_cap,
            ngay_het_han,
            file_url,
            ghi_chu
        });

        // Load lại với relationships
        const result = await ChungChi.findByPk(data.id, {
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email']
                }
            ]
        });

        res.status(201).json({
            success: true,
            message: 'Thêm chứng chỉ thành công',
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
            ten_chung_chi,
            loai_chung_chi,
            noi_cap,
            ngay_cap,
            ngay_het_han,
            file_url,
            ghi_chu
        } = req.body;

        const data = await ChungChi.findByPk(id);

        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy chứng chỉ'
            });
        }

        await data.update({
            ten_chung_chi,
            loai_chung_chi,
            noi_cap,
            ngay_cap,
            ngay_het_han,
            file_url,
            ghi_chu
        });

        // Load lại với relationships
        const result = await ChungChi.findByPk(id, {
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
            message: 'Cập nhật chứng chỉ thành công',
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

        const data = await ChungChi.findByPk(id);

        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy chứng chỉ'
            });
        }

        await data.destroy();

        res.json({
            success: true,
            message: 'Xóa chứng chỉ thành công'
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
        // Tổng chứng chỉ
        const tongChungChi = await ChungChi.count();

        // Còn hiệu lực
        const conHieuLuc = await ChungChi.count({
            where: {
                [Op.or]: [
                    { ngay_het_han: null },
                    { ngay_het_han: { [Op.gt]: new Date() } }
                ]
            }
        });

        // Hết hạn
        const hetHan = await ChungChi.count({
            where: {
                ngay_het_han: { [Op.lt]: new Date() }
            }
        });

        // Sắp hết hạn (trong 3 tháng)
        const today = new Date();
        const threeMonthsLater = new Date();
        threeMonthsLater.setMonth(today.getMonth() + 3);

        const sapHetHan = await ChungChi.count({
            where: {
                ngay_het_han: {
                    [Op.between]: [today, threeMonthsLater]
                }
            }
        });

        // Số nhân viên có chứng chỉ
        const nhanVienCoCC = await ChungChi.findAll({
            attributes: [[require('sequelize').fn('DISTINCT', require('sequelize').col('nguoi_dung_id')), 'nguoi_dung_id']],
            raw: true
        });

        // Theo loại
        const theoLoai = await ChungChi.findAll({
            attributes: [
                'loai_chung_chi',
                [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'so_luong']
            ],
            group: ['loai_chung_chi']
        });

        res.json({
            success: true,
            data: {
                tong_chung_chi: tongChungChi,
                con_hieu_luc: conHieuLuc,
                het_han: hetHan,
                sap_het_han: sapHetHan,
                so_nhan_vien_co_cc: nhanVienCoCC.length,
                theo_loai: theoLoai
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
