const { ThongBao, NguoiDung } = require('../models');
const { Op } = require('sequelize');
const sendMail = require('../utils/sendMail');

// Lấy danh sách thông báo
exports.layDanhSach = async (req, res) => {
    try {
        const {
            nguoi_dung_id,
            loai,
            trang_thai,
            page = 1,
            limit = 20
        } = req.query;

        let whereCondition = {};

        if (nguoi_dung_id) {
            whereCondition.nguoi_dung_id = nguoi_dung_id;
        }

        if (loai) {
            whereCondition.loai = loai;
        }

        if (trang_thai) {
            whereCondition.trang_thai = trang_thai;
        }

        const offset = (parseInt(page) - 1) * parseInt(limit);

        const { count, rows } = await ThongBao.findAndCountAll({
            where: whereCondition,
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'email', 'so_dien_thoai']
                }
            ],
            limit: parseInt(limit),
            offset: offset,
            order: [['createdAt', 'DESC']]
        });

        res.json({
            success: true,
            data: {
                thongbaos: rows,
                pagination: {
                    current_page: parseInt(page),
                    total_pages: Math.ceil(count / parseInt(limit)),
                    total_items: count,
                    items_per_page: parseInt(limit)
                }
            }
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách thông báo:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách thông báo',
            error: error.message
        });
    }
};

// Lấy thông báo của người dùng hiện tại
exports.layThongBaoCuaToi = async (req, res) => {
    try {
        const nguoi_dung_id = req.user.id;
        const { page = 1, limit = 10, trang_thai } = req.query;

        let whereCondition = { nguoi_dung_id };

        if (trang_thai) {
            whereCondition.trang_thai = trang_thai;
        }

        const offset = (parseInt(page) - 1) * parseInt(limit);

        const { count, rows } = await ThongBao.findAndCountAll({
            where: whereCondition,
            limit: parseInt(limit),
            offset: offset,
            order: [['createdAt', 'DESC']]
        });

        // Đếm số thông báo chưa đọc
        const chuaDoc = await ThongBao.count({
            where: {
                nguoi_dung_id,
                trang_thai: 'chua_doc'
            }
        });

        res.json({
            success: true,
            data: {
                thongbaos: rows,
                so_chua_doc: chuaDoc,
                pagination: {
                    current_page: parseInt(page),
                    total_pages: Math.ceil(count / parseInt(limit)),
                    total_items: count,
                    items_per_page: parseInt(limit)
                }
            }
        });
    } catch (error) {
        console.error('Lỗi lấy thông báo của tôi:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy thông báo',
            error: error.message
        });
    }
};

// Lấy chi tiết thông báo
exports.layChiTiet = async (req, res) => {
    try {
        const { id } = req.params;

        const thongBao = await ThongBao.findByPk(id, {
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'email', 'so_dien_thoai']
                }
            ]
        });

        if (!thongBao) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông báo'
            });
        }

        res.json({
            success: true,
            data: { thongbao: thongBao }
        });
    } catch (error) {
        console.error('Lỗi lấy chi tiết thông báo:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy chi tiết thông báo',
            error: error.message
        });
    }
};

// Tạo thông báo mới
exports.taoMoi = async (req, res) => {
    try {
        const { nguoi_dung_id, tieu_de, noi_dung, loai } = req.body;

        // Validate
        if (!nguoi_dung_id || !tieu_de || !noi_dung) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp đầy đủ thông tin'
            });
        }

        // Kiểm tra người dùng tồn tại
        const nguoiDung = await NguoiDung.findByPk(nguoi_dung_id);
        if (!nguoiDung) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy người dùng'
            });
        }

        const thongBao = await ThongBao.create({
            nguoi_dung_id,
            tieu_de,
            noi_dung,
            loai: loai || 'thong_tin',
            trang_thai: 'chua_doc'
        });

        // Gửi email thông báo (nếu có email)
        if (nguoiDung.email) {
            try {
                await sendMail(
                    nguoiDung.email,
                    tieu_de,
                    noi_dung
                );
            } catch (emailError) {
                console.error('Lỗi gửi email thông báo:', emailError);
            }
        }

        res.status(201).json({
            success: true,
            message: 'Tạo thông báo thành công',
            data: { thongbao: thongBao }
        });
    } catch (error) {
        console.error('Lỗi tạo thông báo:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi tạo thông báo',
            error: error.message
        });
    }
};

// Tạo thông báo hàng loạt
exports.taoHangLoat = async (req, res) => {
    try {
        const { nguoi_dung_ids, tieu_de, noi_dung, loai } = req.body;

        // Validate
        if (!nguoi_dung_ids || !Array.isArray(nguoi_dung_ids) || nguoi_dung_ids.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp danh sách người dùng'
            });
        }

        if (!tieu_de || !noi_dung) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp tiêu đề và nội dung'
            });
        }

        // Tạo thông báo cho từng người dùng
        const thongBaos = nguoi_dung_ids.map(nguoi_dung_id => ({
            nguoi_dung_id,
            tieu_de,
            noi_dung,
            loai: loai || 'thong_tin',
            trang_thai: 'chua_doc'
        }));

        await ThongBao.bulkCreate(thongBaos);

        // Gửi email hàng loạt
        const nguoiDungs = await NguoiDung.findAll({
            where: { id: { [Op.in]: nguoi_dung_ids } },
            attributes: ['email']
        });

        for (const nguoiDung of nguoiDungs) {
            if (nguoiDung.email) {
                try {
                    await sendMail(nguoiDung.email, tieu_de, noi_dung);
                } catch (emailError) {
                    console.error('Lỗi gửi email:', emailError);
                }
            }
        }

        res.status(201).json({
            success: true,
            message: `Tạo thành công ${nguoi_dung_ids.length} thông báo`,
            data: { so_luong: nguoi_dung_ids.length }
        });
    } catch (error) {
        console.error('Lỗi tạo thông báo hàng loạt:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi tạo thông báo hàng loạt',
            error: error.message
        });
    }
};

// Đánh dấu đã đọc
exports.danhDauDaDoc = async (req, res) => {
    try {
        const { id } = req.params;

        const thongBao = await ThongBao.findByPk(id);

        if (!thongBao) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông báo'
            });
        }

        await thongBao.update({ trang_thai: 'da_doc' });

        res.json({
            success: true,
            message: 'Đánh dấu đã đọc thành công',
            data: { thongbao: thongBao }
        });
    } catch (error) {
        console.error('Lỗi đánh dấu đã đọc:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi đánh dấu đã đọc',
            error: error.message
        });
    }
};

// Đánh dấu tất cả đã đọc
exports.danhDauTatCaDaDoc = async (req, res) => {
    try {
        const nguoi_dung_id = req.user.id;

        await ThongBao.update(
            { trang_thai: 'da_doc' },
            {
                where: {
                    nguoi_dung_id,
                    trang_thai: 'chua_doc'
                }
            }
        );

        res.json({
            success: true,
            message: 'Đánh dấu tất cả đã đọc thành công'
        });
    } catch (error) {
        console.error('Lỗi đánh dấu tất cả đã đọc:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi đánh dấu tất cả đã đọc',
            error: error.message
        });
    }
};

// Xóa thông báo
exports.xoa = async (req, res) => {
    try {
        const { id } = req.params;

        const thongBao = await ThongBao.findByPk(id);

        if (!thongBao) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông báo'
            });
        }

        await thongBao.destroy();

        res.json({
            success: true,
            message: 'Xóa thông báo thành công'
        });
    } catch (error) {
        console.error('Lỗi xóa thông báo:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi xóa thông báo',
            error: error.message
        });
    }
};

// Xóa nhiều thông báo
exports.xoaNhieu = async (req, res) => {
    try {
        const { ids } = req.body;

        if (!ids || !Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp danh sách ID'
            });
        }

        await ThongBao.destroy({
            where: { id: { [Op.in]: ids } }
        });

        res.json({
            success: true,
            message: `Xóa thành công ${ids.length} thông báo`
        });
    } catch (error) {
        console.error('Lỗi xóa nhiều thông báo:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi xóa nhiều thông báo',
            error: error.message
        });
    }
};

module.exports = exports;
