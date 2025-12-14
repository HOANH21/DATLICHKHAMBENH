const { HoSoBenhAn, BenhNhan, BacSi, NguoiDung, ChuyenKhoa, DatLich, DonThuoc, DonThuocItem, Thuoc } = require('../models');
const { Op } = require('sequelize');

// Lấy danh sách hồ sơ bệnh án của bệnh nhân
const layDanhSach = async (req, res) => {
    try {
        // Lấy benh_nhan_id từ user đã đăng nhập
        const userId = req.user?.id;
        console.log('🔍 [Hồ sơ bệnh án] User ID:', userId);

        // Tìm bệnh nhân theo nguoi_dung_id
        const benhNhan = await BenhNhan.findOne({ where: { nguoi_dung_id: userId } });
        console.log('👤 [Hồ sơ bệnh án] Bệnh nhân:', benhNhan ? `ID: ${benhNhan.id}` : 'Không tìm thấy');

        if (!benhNhan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bệnh nhân'
            });
        }

        const {
            tu_ngay,
            den_ngay,
            bac_si_id,
            chuyen_khoa_id,
            keyword,
            page = 1,
            limit = 10
        } = req.query;

        // Điều kiện lọc - luôn lọc theo benh_nhan_id của user đăng nhập
        const whereClause = {
            benh_nhan_id: benhNhan.id
        };

        if (tu_ngay || den_ngay) {
            whereClause.ngay_kham = {};
            if (tu_ngay) whereClause.ngay_kham[Op.gte] = tu_ngay;
            if (den_ngay) whereClause.ngay_kham[Op.lte] = den_ngay;
        }

        if (bac_si_id) {
            whereClause.bac_si_id = bac_si_id;
        }

        if (keyword) {
            whereClause[Op.or] = [
                { chan_doan: { [Op.like]: `%${keyword}%` } },
                { trieu_chung: { [Op.like]: `%${keyword}%` } }
            ];
        }

        // Include để join các bảng liên quan
        const includeClause = [
            {
                model: BenhNhan,
                as: 'benhNhan',
                include: [{
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['ho_ten', 'email', 'so_dien_thoai', 'ngay_sinh', 'gioi_tinh']
                }]
            },
            {
                model: BacSi,
                as: 'bacSi',
                include: [
                    {
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'email']
                    },
                    {
                        model: ChuyenKhoa,
                        as: 'chuyenKhoa',
                        attributes: ['ten_chuyen_khoa', 'icon']
                    }
                ]
            },
            {
                model: DatLich,
                as: 'datLich',
                attributes: ['ma_dat_lich', 'ngay_kham', 'gio_kham', 'ly_do_kham', 'loai_lich_kham', 'kham_dinh_ky_id']
            }
        ];

        // Nếu có chuyen_khoa_id, filter qua BacSi
        if (chuyen_khoa_id) {
            includeClause[1].where = { chuyen_khoa_id };
        }

        const offset = (page - 1) * limit;

        const { count, rows } = await HoSoBenhAn.findAndCountAll({
            where: whereClause,
            include: includeClause,
            order: [['ngay_kham', 'DESC']],
            limit: parseInt(limit),
            offset: offset
        });

        console.log('📋 [Hồ sơ bệnh án] Số lượng tìm thấy:', count, '- Trang:', page);

        return res.status(200).json({
            success: true,
            data: {
                ho_so_benh_an: rows,
                pagination: {
                    total: count,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(count / limit)
                }
            }
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách hồ sơ bệnh án:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Lấy chi tiết hồ sơ bệnh án
const chiTiet = async (req, res) => {
    try {
        const { id } = req.params;

        const hoSo = await HoSoBenhAn.findByPk(id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'email', 'so_dien_thoai', 'ngay_sinh', 'gioi_tinh', 'dia_chi']
                    }]
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [
                        {
                            model: NguoiDung,
                            as: 'nguoiDung',
                            attributes: ['ho_ten', 'email']
                        },
                        {
                            model: ChuyenKhoa,
                            as: 'chuyenKhoa',
                            attributes: ['ten_chuyen_khoa', 'icon']
                        }
                    ]
                },
                {
                    model: DatLich,
                    as: 'datLich',
                    attributes: ['ma_dat_lich', 'ngay_kham', 'gio_kham', 'ly_do_kham']
                }
            ]
        });

        if (!hoSo) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy hồ sơ bệnh án'
            });
        }

        // Lấy danh sách đơn thuốc
        const donThuocs = await DonThuoc.findAll({
            where: { ho_so_benh_an_id: id },
            include: [{
                model: DonThuocItem,
                as: 'chiTiet' // Alias đúng theo model
            }]
        });

        // Format lại để frontend dễ dùng
        const donThuocsFormatted = donThuocs.map(dt => ({
            ...dt.toJSON(),
            donThuocItems: dt.chiTiet // Map chiTiet -> donThuocItems cho frontend
        }));

        return res.status(200).json({
            success: true,
            data: {
                ...hoSo.toJSON(),
                don_thuocs: donThuocsFormatted
            }
        });
    } catch (error) {
        console.error('Lỗi lấy chi tiết hồ sơ bệnh án:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Tạo hồ sơ bệnh án mới (cho bác sĩ)
const taoHoSo = async (req, res) => {
    try {
        const {
            dat_lich_id,
            benh_nhan_id,
            bac_si_id,
            ngay_kham,
            chan_doan,
            trieu_chung,
            huyet_ap,
            nhip_tim,
            nhiet_do,
            can_nang,
            chieu_cao,
            ket_qua_xet_nghiem,
            ke_hoach_dieu_tri,
            loi_khuyen,
            hen_tai_kham,
            ghi_chu
        } = req.body;

        const hoSo = await HoSoBenhAn.create({
            dat_lich_id,
            benh_nhan_id,
            bac_si_id,
            ngay_kham,
            chan_doan,
            trieu_chung,
            huyet_ap,
            nhip_tim,
            nhiet_do,
            can_nang,
            chieu_cao,
            ket_qua_xet_nghiem,
            ke_hoach_dieu_tri,
            loi_khuyen,
            hen_tai_kham,
            ghi_chu
        });

        return res.status(201).json({
            success: true,
            message: 'Tạo hồ sơ bệnh án thành công',
            data: hoSo
        });
    } catch (error) {
        console.error('Lỗi tạo hồ sơ bệnh án:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

module.exports = {
    layDanhSach,
    chiTiet,
    taoHoSo
};
