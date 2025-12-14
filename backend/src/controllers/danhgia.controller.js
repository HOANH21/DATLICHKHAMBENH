const { DanhGia, BenhNhan, BacSi, DatLich, NguoiDung } = require('../models');
const { Op } = require('sequelize');

// Lấy danh sách đánh giá
exports.layDanhSach = async (req, res) => {
    try {
        const {
            keyword,
            bac_si_id,
            benh_nhan_id,
            diem_min,
            diem_max,
            page = 1,
            limit = 20
        } = req.query;

        let whereCondition = {};

        if (keyword) {
            whereCondition.noi_dung = {
                [Op.like]: `%${keyword}%`
            };
        }

        if (bac_si_id) {
            whereCondition.bac_si_id = bac_si_id;
        }

        if (benh_nhan_id) {
            whereCondition.benh_nhan_id = benh_nhan_id;
        }

        if (diem_min && diem_max) {
            whereCondition.diem = {
                [Op.between]: [parseInt(diem_min), parseInt(diem_max)]
            };
        }

        const offset = (parseInt(page) - 1) * parseInt(limit);

        const { count, rows } = await DanhGia.findAndCountAll({
            where: whereCondition,
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    attributes: ['id', 'ho_ten', 'ngay_sinh', 'gioi_tinh'],
                    include: [
                        {
                            model: NguoiDung,
                            as: 'nguoiDung',
                            attributes: ['email', 'so_dien_thoai']
                        }
                    ]
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    attributes: ['id', 'ho_ten', 'chuyen_khoa_id', 'kinh_nghiem'],
                    include: [
                        {
                            model: NguoiDung,
                            as: 'nguoiDung',
                            attributes: ['email', 'so_dien_thoai']
                        }
                    ]
                },
                {
                    model: DatLich,
                    as: 'datLich',
                    attributes: ['id', 'ngay_kham', 'gio_kham']
                }
            ],
            limit: parseInt(limit),
            offset: offset,
            order: [['createdAt', 'DESC']]
        });

        res.json({
            success: true,
            data: {
                danhgias: rows,
                pagination: {
                    current_page: parseInt(page),
                    total_pages: Math.ceil(count / parseInt(limit)),
                    total_items: count,
                    items_per_page: parseInt(limit)
                }
            }
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách đánh giá:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách đánh giá',
            error: error.message
        });
    }
};

// Lấy chi tiết đánh giá
exports.layChiTiet = async (req, res) => {
    try {
        const { id } = req.params;

        const danhGia = await DanhGia.findByPk(id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    attributes: ['id', 'ho_ten', 'ngay_sinh', 'gioi_tinh'],
                    include: [
                        {
                            model: NguoiDung,
                            as: 'nguoiDung',
                            attributes: ['email', 'so_dien_thoai']
                        }
                    ]
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    attributes: ['id', 'ho_ten', 'chuyen_khoa_id', 'kinh_nghiem'],
                    include: [
                        {
                            model: NguoiDung,
                            as: 'nguoiDung',
                            attributes: ['email', 'so_dien_thoai']
                        }
                    ]
                },
                {
                    model: DatLich,
                    as: 'datLich',
                    attributes: ['id', 'ngay_kham', 'gio_kham']
                }
            ]
        });

        if (!danhGia) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy đánh giá'
            });
        }

        res.json({
            success: true,
            data: { danhgia: danhGia }
        });
    } catch (error) {
        console.error('Lỗi lấy chi tiết đánh giá:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy chi tiết đánh giá',
            error: error.message
        });
    }
};

// Tạo đánh giá mới
exports.taoMoi = async (req, res) => {
    try {
        const { benh_nhan_id, bac_si_id, dat_lich_id, diem, noi_dung } = req.body;

        // Validate
        if (!benh_nhan_id || !bac_si_id || !dat_lich_id || !diem) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp đầy đủ thông tin'
            });
        }

        if (diem < 1 || diem > 5) {
            return res.status(400).json({
                success: false,
                message: 'Điểm đánh giá phải từ 1 đến 5'
            });
        }

        // Kiểm tra đã đánh giá chưa
        const existingDanhGia = await DanhGia.findOne({
            where: { dat_lich_id }
        });

        if (existingDanhGia) {
            return res.status(400).json({
                success: false,
                message: 'Lịch khám này đã được đánh giá'
            });
        }

        // Kiểm tra lịch khám đã hoàn thành
        const datLich = await DatLich.findByPk(dat_lich_id);
        if (!datLich) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy lịch khám'
            });
        }

        if (datLich.trang_thai !== 'Hoàn thành') {
            return res.status(400).json({
                success: false,
                message: 'Chỉ có thể đánh giá sau khi hoàn thành khám bệnh'
            });
        }

        const danhGia = await DanhGia.create({
            benh_nhan_id,
            bac_si_id,
            dat_lich_id,
            diem,
            noi_dung: noi_dung || ''
        });

        const danhGiaWithDetails = await DanhGia.findByPk(danhGia.id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    attributes: ['id', 'ho_ten']
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    attributes: ['id', 'ho_ten']
                }
            ]
        });

        res.status(201).json({
            success: true,
            message: 'Tạo đánh giá thành công',
            data: { danhgia: danhGiaWithDetails }
        });
    } catch (error) {
        console.error('Lỗi tạo đánh giá:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi tạo đánh giá',
            error: error.message
        });
    }
};

// Cập nhật đánh giá
exports.capNhat = async (req, res) => {
    try {
        const { id } = req.params;
        const { diem, noi_dung } = req.body;

        const danhGia = await DanhGia.findByPk(id);

        if (!danhGia) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy đánh giá'
            });
        }

        if (diem && (diem < 1 || diem > 5)) {
            return res.status(400).json({
                success: false,
                message: 'Điểm đánh giá phải từ 1 đến 5'
            });
        }

        await danhGia.update({
            diem: diem || danhGia.diem,
            noi_dung: noi_dung !== undefined ? noi_dung : danhGia.noi_dung
        });

        const danhGiaUpdated = await DanhGia.findByPk(id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    attributes: ['id', 'ho_ten']
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    attributes: ['id', 'ho_ten']
                }
            ]
        });

        res.json({
            success: true,
            message: 'Cập nhật đánh giá thành công',
            data: { danhgia: danhGiaUpdated }
        });
    } catch (error) {
        console.error('Lỗi cập nhật đánh giá:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi cập nhật đánh giá',
            error: error.message
        });
    }
};

// Xóa đánh giá
exports.xoa = async (req, res) => {
    try {
        const { id } = req.params;

        const danhGia = await DanhGia.findByPk(id);

        if (!danhGia) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy đánh giá'
            });
        }

        await danhGia.destroy();

        res.json({
            success: true,
            message: 'Xóa đánh giá thành công'
        });
    } catch (error) {
        console.error('Lỗi xóa đánh giá:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi xóa đánh giá',
            error: error.message
        });
    }
};

// Lấy đánh giá theo bác sĩ
exports.layDanhGiaTheoBacSi = async (req, res) => {
    try {
        const { bac_si_id } = req.params;
        const { page = 1, limit = 10 } = req.query;

        const offset = (parseInt(page) - 1) * parseInt(limit);

        const { count, rows } = await DanhGia.findAndCountAll({
            where: { bac_si_id },
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    attributes: ['id', 'ho_ten']
                }
            ],
            limit: parseInt(limit),
            offset: offset,
            order: [['createdAt', 'DESC']]
        });

        // Tính điểm trung bình
        const danhGias = await DanhGia.findAll({
            where: { bac_si_id },
            attributes: ['diem']
        });

        const tongDiem = danhGias.reduce((sum, dg) => sum + dg.diem, 0);
        const diemTrungBinh = danhGias.length > 0 ? (tongDiem / danhGias.length).toFixed(1) : 0;

        res.json({
            success: true,
            data: {
                danhgias: rows,
                diem_trung_binh: parseFloat(diemTrungBinh),
                tong_danh_gia: count,
                pagination: {
                    current_page: parseInt(page),
                    total_pages: Math.ceil(count / parseInt(limit)),
                    total_items: count,
                    items_per_page: parseInt(limit)
                }
            }
        });
    } catch (error) {
        console.error('Lỗi lấy đánh giá theo bác sĩ:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy đánh giá theo bác sĩ',
            error: error.message
        });
    }
};

module.exports = exports;
