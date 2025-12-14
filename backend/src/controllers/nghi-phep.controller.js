const { NghiPhep, NguoiDung } = require('../models');
const { Op } = require('sequelize');

// Lấy danh sách nghỉ phép
exports.layDanhSach = async (req, res) => {
    try {
        const {
            nguoi_dung_id,
            trang_thai,
            loai_nghi,
            thang, // YYYY-MM
            page = 1,
            limit = 50
        } = req.query;

        const where = {};

        // Filter theo người dùng
        if (nguoi_dung_id) {
            where.nguoi_dung_id = nguoi_dung_id;
        }

        // Filter theo trạng thái
        if (trang_thai) {
            where.trang_thai = trang_thai;
        }

        // Filter theo loại nghỉ
        if (loai_nghi) {
            where.loai_nghi = loai_nghi;
        }

        // Filter theo tháng
        if (thang) {
            const [year, month] = thang.split('-');
            const firstDay = new Date(year, month - 1, 1);
            const lastDay = new Date(year, month, 0);

            where[Op.or] = [
                {
                    tu_ngay: {
                        [Op.between]: [firstDay, lastDay]
                    }
                },
                {
                    den_ngay: {
                        [Op.between]: [firstDay, lastDay]
                    }
                }
            ];
        }

        const offset = (page - 1) * limit;

        const { rows: data, count: total } = await NghiPhep.findAndCountAll({
            where,
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email']
                },
                {
                    model: NguoiDung,
                    as: 'nguoiDuyet',
                    attributes: ['id', 'ho_ten', 'email']
                }
            ],
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['created_at', 'DESC']]
        });

        res.json({
            success: true,
            data: {
                nghiPhep: data,
                pagination: {
                    total,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(total / limit)
                }
            }
        });
    } catch (error) {
        console.error('❌ Lỗi lấy danh sách nghỉ phép:', error);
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

        const data = await NghiPhep.findByPk(id, {
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai']
                },
                {
                    model: NguoiDung,
                    as: 'nguoiDuyet',
                    attributes: ['id', 'ho_ten', 'email']
                }
            ]
        });

        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy đơn nghỉ phép'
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

// Thêm mới đơn nghỉ phép
exports.themMoi = async (req, res) => {
    try {
        const {
            nguoi_dung_id,
            loai_nghi,
            tu_ngay,
            den_ngay,
            ly_do,
            file_url
        } = req.body;

        // Validation
        if (!nguoi_dung_id || !loai_nghi || !tu_ngay || !den_ngay || !ly_do) {
            return res.status(400).json({
                success: false,
                message: 'Thiếu thông tin bắt buộc'
            });
        }

        // Tính số ngày nghỉ
        const start = new Date(tu_ngay);
        const end = new Date(den_ngay);
        const so_ngay = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

        const data = await NghiPhep.create({
            nguoi_dung_id,
            loai_nghi,
            tu_ngay,
            den_ngay,
            so_ngay,
            ly_do,
            file_url,
            trang_thai: 'Chờ duyệt'
        });

        // Load lại với relationships
        const result = await NghiPhep.findByPk(data.id, {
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
            message: 'Tạo đơn nghỉ phép thành công',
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

// Duyệt đơn nghỉ phép
exports.duyet = async (req, res) => {
    try {
        const { id } = req.params;
        const { ly_do_tu_choi } = req.body;

        const data = await NghiPhep.findByPk(id);

        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy đơn nghỉ phép'
            });
        }

        if (data.trang_thai !== 'Chờ duyệt') {
            return res.status(400).json({
                success: false,
                message: 'Đơn nghỉ phép đã được xử lý'
            });
        }

        await data.update({
            trang_thai: 'Đã duyệt',
            nguoi_duyet_id: req.userId,
            ngay_duyet: new Date()
        });

        // Load lại với relationships
        const result = await NghiPhep.findByPk(id, {
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email']
                },
                {
                    model: NguoiDung,
                    as: 'nguoiDuyet',
                    attributes: ['id', 'ho_ten', 'email']
                }
            ]
        });

        res.json({
            success: true,
            message: 'Duyệt đơn nghỉ phép thành công',
            data: result
        });
    } catch (error) {
        console.error('❌ Lỗi duyệt:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi duyệt',
            error: error.message
        });
    }
};

// Từ chối đơn nghỉ phép
exports.tuChoi = async (req, res) => {
    try {
        const { id } = req.params;
        const { ly_do_tu_choi } = req.body;

        if (!ly_do_tu_choi) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng nhập lý do từ chối'
            });
        }

        const data = await NghiPhep.findByPk(id);

        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy đơn nghỉ phép'
            });
        }

        if (data.trang_thai !== 'Chờ duyệt') {
            return res.status(400).json({
                success: false,
                message: 'Đơn nghỉ phép đã được xử lý'
            });
        }

        await data.update({
            trang_thai: 'Từ chối',
            nguoi_duyet_id: req.userId,
            ngay_duyet: new Date(),
            ly_do_tu_choi
        });

        // Load lại với relationships
        const result = await NghiPhep.findByPk(id, {
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email']
                },
                {
                    model: NguoiDung,
                    as: 'nguoiDuyet',
                    attributes: ['id', 'ho_ten', 'email']
                }
            ]
        });

        res.json({
            success: true,
            message: 'Từ chối đơn nghỉ phép thành công',
            data: result
        });
    } catch (error) {
        console.error('❌ Lỗi từ chối:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi từ chối',
            error: error.message
        });
    }
};

// Xóa (chỉ được xóa nếu chưa duyệt hoặc bị từ chối)
exports.xoa = async (req, res) => {
    try {
        const { id } = req.params;

        const data = await NghiPhep.findByPk(id);

        if (!data) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy đơn nghỉ phép'
            });
        }

        if (data.trang_thai === 'Đã duyệt') {
            return res.status(400).json({
                success: false,
                message: 'Không thể xóa đơn đã được duyệt'
            });
        }

        await data.destroy();

        res.json({
            success: true,
            message: 'Xóa đơn nghỉ phép thành công'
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
        const { thang } = req.query; // YYYY-MM

        const where = {};

        if (thang) {
            const [year, month] = thang.split('-');
            const firstDay = new Date(year, month - 1, 1);
            const lastDay = new Date(year, month, 0);

            where[Op.or] = [
                { tu_ngay: { [Op.between]: [firstDay, lastDay] } },
                { den_ngay: { [Op.between]: [firstDay, lastDay] } }
            ];
        }

        const choDuyet = await NghiPhep.count({ where: { ...where, trang_thai: 'Chờ duyệt' } });
        const daDuyet = await NghiPhep.count({ where: { ...where, trang_thai: 'Đã duyệt' } });
        const tuChoi = await NghiPhep.count({ where: { ...where, trang_thai: 'Từ chối' } });

        // Tổng số ngày nghỉ đã duyệt
        const tongSoNgay = await NghiPhep.sum('so_ngay', {
            where: { ...where, trang_thai: 'Đã duyệt' }
        });

        res.json({
            success: true,
            data: {
                cho_duyet: choDuyet,
                da_duyet: daDuyet,
                tu_choi: tuChoi,
                tong_so_ngay_nghi: tongSoNgay || 0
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
