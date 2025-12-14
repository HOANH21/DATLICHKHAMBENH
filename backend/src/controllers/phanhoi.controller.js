const { ThongBao, NguoiDung, VaiTro, sequelize } = require('../models');
const { Op } = require('sequelize');
const { sendMail } = require('../utils/sendMail');

// Lấy danh sách phản hồi (Admin)
exports.layDanhSach = async (req, res) => {
    try {
        const {
            trang_thai,
            loai_phan_hoi,
            do_uu_tien,
            keyword,
            tu_ngay,
            den_ngay,
            page = 1,
            limit = 10
        } = req.query;

        const whereClause = {
            loai: 'Phản hồi'  // Chỉ lấy loại Phản hồi
        };

        if (trang_thai) {
            whereClause.trang_thai_phan_hoi = trang_thai;
        }

        if (loai_phan_hoi) {
            whereClause.loai_phan_hoi = loai_phan_hoi;
        }

        if (do_uu_tien) {
            whereClause.do_uu_tien = do_uu_tien;
        }

        if (keyword) {
            whereClause[Op.or] = [
                { ma_ticket: { [Op.like]: `%${keyword}%` } },
                { tieu_de: { [Op.like]: `%${keyword}%` } },
                { noi_dung: { [Op.like]: `%${keyword}%` } }
            ];
        }

        if (tu_ngay || den_ngay) {
            whereClause.ngay_tao = {};
            if (tu_ngay) whereClause.ngay_tao[Op.gte] = tu_ngay;
            if (den_ngay) whereClause.ngay_tao[Op.lte] = den_ngay;
        }

        const offset = (page - 1) * limit;

        const { count, rows } = await ThongBao.findAndCountAll({
            where: whereClause,
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiGui',
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai', 'avatar'],
                    include: [{
                        model: VaiTro,
                        as: 'vaiTro',
                        attributes: ['ten_vai_tro']
                    }]
                },
                {
                    model: NguoiDung,
                    as: 'nguoiTraLoi',
                    attributes: ['id', 'ho_ten', 'email'],
                    required: false
                }
            ],
            order: [
                ['trang_thai_phan_hoi', 'ASC'], // Ưu tiên phản hồi mới trước
                ['do_uu_tien', 'DESC'],
                ['ngay_tao', 'DESC']
            ],
            limit: parseInt(limit),
            offset
        });

        res.json({
            success: true,
            data: {
                phan_hoi: rows,
                pagination: {
                    total: count,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(count / limit)
                }
            }
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách phản hồi:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Lấy thống kê phản hồi (Dashboard)
exports.thongKe = async (req, res) => {
    try {
        const whereClause = { loai: 'Phản hồi' };

        const [tongPhanHoi, phanHoiMoi, dangXuLy, daGiaiQuyet, daDong] = await Promise.all([
            ThongBao.count({ where: whereClause }),
            ThongBao.count({ where: { ...whereClause, trang_thai_phan_hoi: 'Chờ xử lý' } }),
            ThongBao.count({ where: { ...whereClause, trang_thai_phan_hoi: 'Đang xử lý' } }),
            ThongBao.count({ where: { ...whereClause, trang_thai_phan_hoi: 'Đã giải quyết' } }),
            ThongBao.count({ where: { ...whereClause, trang_thai_phan_hoi: 'Đã đóng' } })
        ]);

        // Tính đánh giá trung bình
        const danhGia = await ThongBao.findAll({
            attributes: [
                [sequelize.fn('AVG', sequelize.col('danh_gia')), 'trung_binh']
            ],
            where: {
                ...whereClause,
                danh_gia: { [Op.not]: null }
            }
        });

        const danhGiaTrungBinh = danhGia[0]?.getDataValue('trung_binh') || 0;

        res.json({
            success: true,
            data: {
                tong_phan_hoi: tongPhanHoi,
                phan_hoi_moi: phanHoiMoi,
                dang_xu_ly: dangXuLy,
                da_giai_quyet: daGiaiQuyet,
                da_dong: daDong,
                danh_gia_trung_binh: parseFloat(danhGiaTrungBinh).toFixed(1)
            }
        });
    } catch (error) {
        console.error('Lỗi thống kê phản hồi:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Lấy chi tiết phản hồi
exports.chiTiet = async (req, res) => {
    try {
        const { id } = req.params;

        const phanHoi = await ThongBao.findOne({
            where: {
                id,
                loai: 'Phản hồi'
            },
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai', 'avatar'],
                    include: [{
                        model: VaiTro,
                        as: 'vaiTro',
                        attributes: ['ten_vai_tro']
                    }]
                },
                {
                    model: NguoiDung,
                    as: 'nguoiTraLoi',
                    attributes: ['id', 'ho_ten', 'email']
                }
            ]
        });

        if (!phanHoi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy phản hồi'
            });
        }

        res.json({
            success: true,
            data: phanHoi
        });
    } catch (error) {
        console.error('Lỗi lấy chi tiết phản hồi:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Tạo phản hồi mới (User)
exports.taoMoi = async (req, res) => {
    try {
        const { tieu_de, noi_dung, loai_phan_hoi, do_uu_tien } = req.body;
        const nguoi_dung_id = req.nguoiDung.id;

        // Tạo mã ticket
        const nam = new Date().getFullYear();
        const thang = String(new Date().getMonth() + 1).padStart(2, '0');
        const soLuongPhanHoi = await ThongBao.count({ where: { loai: 'Phản hồi' } });
        const maTicket = `TK-${nam}${thang}-${String(soLuongPhanHoi + 1).padStart(6, '0')}`;

        const phanHoiMoi = await ThongBao.create({
            ma_ticket: maTicket,
            nguoi_dung_id,
            tieu_de,
            noi_dung,
            loai: 'Phản hồi',
            loai_phan_hoi: loai_phan_hoi || 'Câu hỏi',
            do_uu_tien: do_uu_tien || 'Trung bình',
            trang_thai_phan_hoi: 'Chờ xử lý',
            da_doc: false
        });

        // Gửi email thông báo cho admin
        await sendMail(
            process.env.ADMIN_EMAIL || 'admin@binhduong.vn',
            `Phản hồi mới - ${maTicket}`,
            `Có phản hồi mới từ ${req.nguoiDung.ho_ten}\n\nTiêu đề: ${tieu_de}\nLoại: ${loai_phan_hoi}\nĐộ ưu tiên: ${do_uu_tien}\n\nNội dung: ${noi_dung}`
        );

        res.status(201).json({
            success: true,
            message: 'Gửi phản hồi thành công',
            data: phanHoiMoi
        });
    } catch (error) {
        console.error('Lỗi tạo phản hồi:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Trả lời phản hồi (Admin)
exports.traLoi = async (req, res) => {
    try {
        const { id } = req.params;
        const { noi_dung_tra_loi, trang_thai } = req.body;
        const nguoi_tra_loi_id = req.nguoiDung.id;

        const phanHoi = await ThongBao.findOne({
            where: {
                id,
                loai: 'Phản hồi'
            },
            include: [{
                model: NguoiDung,
                as: 'nguoiDung',
                attributes: ['ho_ten', 'email']
            }]
        });

        if (!phanHoi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy phản hồi'
            });
        }

        phanHoi.noi_dung_tra_loi = noi_dung_tra_loi;
        phanHoi.nguoi_tra_loi_id = nguoi_tra_loi_id;
        phanHoi.ngay_tra_loi = new Date();
        phanHoi.da_doc = true;

        if (trang_thai) {
            phanHoi.trang_thai_phan_hoi = trang_thai;
        } else if (phanHoi.trang_thai_phan_hoi === 'Chờ xử lý') {
            phanHoi.trang_thai_phan_hoi = 'Đang xử lý';
        }

        await phanHoi.save();

        // Gửi email thông báo cho người gửi phản hồi
        await sendMail(
            phanHoi.nguoiDung.email,
            `Đã có phản hồi cho ticket ${phanHoi.ma_ticket}`,
            `Kính gửi ${phanHoi.nguoiDung.ho_ten},\n\nChúng tôi đã trả lời phản hồi của bạn:\n\nTiêu đề: ${phanHoi.tieu_de}\n\nNội dung trả lời:\n${noi_dung_tra_loi}\n\nTrân trọng,\nBệnh viện Bình Dương`
        );

        res.json({
            success: true,
            message: 'Trả lời phản hồi thành công',
            data: phanHoi
        });
    } catch (error) {
        console.error('Lỗi trả lời phản hồi:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Cập nhật trạng thái (Admin)
exports.capNhatTrangThai = async (req, res) => {
    try {
        const { id } = req.params;
        const { trang_thai } = req.body;

        const phanHoi = await ThongBao.findOne({
            where: {
                id,
                loai: 'Phản hồi'
            }
        });

        if (!phanHoi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy phản hồi'
            });
        }

        phanHoi.trang_thai_phan_hoi = trang_thai;
        await phanHoi.save();

        res.json({
            success: true,
            message: 'Cập nhật trạng thái thành công',
            data: phanHoi
        });
    } catch (error) {
        console.error('Lỗi cập nhật trạng thái:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Đánh giá phản hồi (User)
exports.danhGia = async (req, res) => {
    try {
        const { id } = req.params;
        const { danh_gia, nhan_xet_danh_gia } = req.body;
        const nguoi_dung_id = req.nguoiDung.id;

        const phanHoi = await ThongBao.findOne({
            where: {
                id,
                nguoi_dung_id,
                loai: 'Phản hồi'
            }
        });

        if (!phanHoi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy phản hồi hoặc bạn không có quyền đánh giá'
            });
        }

        if (phanHoi.trang_thai_phan_hoi !== 'Đã giải quyết' && phanHoi.trang_thai_phan_hoi !== 'Đã đóng') {
            return res.status(400).json({
                success: false,
                message: 'Chỉ có thể đánh giá phản hồi đã được giải quyết'
            });
        }

        phanHoi.danh_gia = danh_gia;
        phanHoi.nhan_xet_danh_gia = nhan_xet_danh_gia;
        await phanHoi.save();

        res.json({
            success: true,
            message: 'Đánh giá thành công',
            data: phanHoi
        });
    } catch (error) {
        console.error('Lỗi đánh giá phản hồi:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Xóa phản hồi (Admin)
exports.xoa = async (req, res) => {
    try {
        const { id } = req.params;

        const phanHoi = await ThongBao.findOne({
            where: {
                id,
                loai: 'Phản hồi'
            }
        });

        if (!phanHoi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy phản hồi'
            });
        }

        await phanHoi.destroy();

        res.json({
            success: true,
            message: 'Xóa phản hồi thành công'
        });
    } catch (error) {
        console.error('Lỗi xóa phản hồi:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Lấy phản hồi của người dùng hiện tại
exports.layPhanHoiCuaToi = async (req, res) => {
    try {
        const nguoi_dung_id = req.nguoiDung.id;
        const { page = 1, limit = 10, trang_thai } = req.query;

        const whereClause = {
            nguoi_dung_id,
            loai: 'Phản hồi'
        };

        if (trang_thai) {
            whereClause.trang_thai_phan_hoi = trang_thai;
        }

        const offset = (page - 1) * limit;

        const { count, rows } = await ThongBao.findAndCountAll({
            where: whereClause,
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiTraLoi',
                    attributes: ['id', 'ho_ten', 'email'],
                    required: false
                }
            ],
            order: [['ngay_tao', 'DESC']],
            limit: parseInt(limit),
            offset
        });

        res.json({
            success: true,
            data: {
                phan_hoi: rows,
                pagination: {
                    total: count,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(count / limit)
                }
            }
        });
    } catch (error) {
        console.error('Lỗi lấy phản hồi của tôi:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};
