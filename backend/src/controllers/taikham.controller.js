const {
    DeXuatTaiKham,
    HoSoBenhAn,
    DatLich,
    BenhNhan,
    BacSi,
    ChuyenKhoa,
    NguoiDung
} = require('../models');
const { taoMaDatLich } = require('../utils/generateCode');
const { Op } = require('sequelize');

// ========== BÁC SĨ: TẠO ĐỀ XUẤT TÁI KHÁM ==========
exports.taoDeXuatTaiKham = async (req, res) => {
    try {
        const {
            ho_so_benh_an_id,
            ly_do_tai_kham,
            chan_doan,
            ghi_chu_bac_si,
            thoi_gian_khuyen_nghi,
            muc_do_khan
        } = req.body;

        const nguoiDungId = req.nguoiDung?.id;

        if (!nguoiDungId) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        // Tìm bác sĩ
        const bacSi = await BacSi.findOne({
            where: { nguoi_dung_id: nguoiDungId }
        });

        if (!bacSi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bác sĩ'
            });
        }

        // Kiểm tra hồ sơ bệnh án có tồn tại
        const hoSoBenhAn = await HoSoBenhAn.findByPk(ho_so_benh_an_id, {
            include: [
                {
                    model: DatLich,
                    as: 'datLich',
                    include: [
                        { model: BenhNhan, as: 'benhNhan' },
                        { model: ChuyenKhoa, as: 'chuyenKhoa' }
                    ]
                }
            ]
        });

        if (!hoSoBenhAn) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy hồ sơ bệnh án'
            });
        }

        // Kiểm tra bác sĩ có quyền tạo đề xuất (chỉ bác sĩ khám mới được đề xuất)
        if (hoSoBenhAn.bac_si_id !== bacSi.id) {
            return res.status(403).json({
                success: false,
                message: 'Bạn không có quyền tạo đề xuất tái khám cho hồ sơ này'
            });
        }

        // Tạo đề xuất tái khám
        const deXuat = await DeXuatTaiKham.create({
            ho_so_benh_an_id,
            dat_lich_goc_id: hoSoBenhAn.dat_lich_id,
            benh_nhan_id: hoSoBenhAn.benh_nhan_id,
            bac_si_id: bacSi.id,
            chuyen_khoa_id: hoSoBenhAn.datLich?.chuyen_khoa_id,
            ngay_de_xuat: new Date(),
            khoang_thoi_gian: thoi_gian_khuyen_nghi,
            ly_do_tai_kham,
            chan_doan_lien_quan: chan_doan,
            luu_y: ghi_chu_bac_si,
            muc_do_khan: muc_do_khan || 'Trung bình',
            trang_thai: 'Đang chờ'
        });

        // Lấy thông tin đầy đủ
        const deXuatDetail = await DeXuatTaiKham.findByPk(deXuat.id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{ model: NguoiDung, as: 'nguoiDung' }]
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [{ model: NguoiDung, as: 'nguoiDung' }]
                },
                { model: ChuyenKhoa, as: 'chuyenKhoa' },
                { model: HoSoBenhAn, as: 'hoSoBenhAn' }
            ]
        });

        res.status(201).json({
            success: true,
            message: 'Tạo đề xuất tái khám thành công',
            data: deXuatDetail
        });

    } catch (error) {
        console.error('Error creating follow-up suggestion:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi tạo đề xuất tái khám',
            error: error.message
        });
    }
};

// ========== BÁC SĨ: XEM DANH SÁCH ĐỀ XUẤT TÁI KHÁM CỦA MÌNH ==========
exports.layDanhSachDeXuatCuaBacSi = async (req, res) => {
    try {
        const nguoiDungId = req.nguoiDung?.id;

        if (!nguoiDungId) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        // Tìm bác sĩ
        const bacSi = await BacSi.findOne({
            where: { nguoi_dung_id: nguoiDungId }
        });

        if (!bacSi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bác sĩ'
            });
        }

        const { trang_thai } = req.query;

        const whereClause = { bac_si_id: bacSi.id };
        if (trang_thai) {
            whereClause.trang_thai = trang_thai;
        }

        const deXuatList = await DeXuatTaiKham.findAll({
            where: whereClause,
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'so_dien_thoai', 'email']
                    }]
                },
                { model: ChuyenKhoa, as: 'chuyenKhoa' },
                {
                    model: DatLich,
                    as: 'datLichTaiKham',
                    required: false
                }
            ],
            order: [['ngay_tao', 'DESC']]
        });

        // Format dữ liệu
        const result = deXuatList.map(dx => ({
            id: dx.id,
            ho_so_benh_an_id: dx.ho_so_benh_an_id,
            benh_nhan_id: dx.benh_nhan_id,
            ly_do_tai_kham: dx.ly_do_tai_kham,
            chan_doan: dx.chan_doan_lien_quan,
            ghi_chu_bac_si: dx.luu_y,
            thoi_gian_khuyen_nghi: dx.khoang_thoi_gian,
            muc_do_khan: dx.muc_do_khan,
            trang_thai: dx.trang_thai,
            ngay_de_xuat: dx.ngay_de_xuat,
            benhNhan: dx.benhNhan ? {
                ho_ten: dx.benhNhan.nguoiDung?.ho_ten,
                so_dien_thoai: dx.benhNhan.nguoiDung?.so_dien_thoai,
                email: dx.benhNhan.nguoiDung?.email
            } : null,
            chuyenKhoa: dx.chuyenKhoa,
            datLichTaiKham: dx.datLichTaiKham
        }));

        res.json({
            success: true,
            data: result
        });

    } catch (error) {
        console.error('Error fetching doctor follow-up suggestions:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách đề xuất tái khám',
            error: error.message
        });
    }
};

// ========== BỆNH NHÂN: XEM ĐỀ XUẤT TÁI KHÁM CỦA MÌNH ==========
exports.layDanhSachDeXuatCuaBenhNhan = async (req, res) => {
    try {
        const nguoiDungId = req.nguoiDung?.id;

        if (!nguoiDungId) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        // Tìm bệnh nhân từ user
        const benhNhan = await BenhNhan.findOne({
            where: { nguoi_dung_id: nguoiDungId }
        });

        if (!benhNhan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bệnh nhân'
            });
        }

        const { trang_thai } = req.query;

        const whereClause = { benh_nhan_id: benhNhan.id };
        if (trang_thai) {
            whereClause.trang_thai = trang_thai;
        }

        const deXuatList = await DeXuatTaiKham.findAll({
            where: whereClause,
            include: [
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [
                        {
                            model: NguoiDung,
                            as: 'nguoiDung',
                            attributes: ['ho_ten', 'so_dien_thoai']
                        },
                        {
                            model: ChuyenKhoa,
                            as: 'chuyenKhoa',
                            attributes: ['ten_chuyen_khoa']
                        }
                    ]
                },
                {
                    model: DatLich,
                    as: 'datLichGoc'
                },
                {
                    model: DatLich,
                    as: 'datLichTaiKham',
                    required: false
                }
            ],
            order: [['ngay_de_xuat', 'DESC']]
        });

        // Format dữ liệu cho frontend
        const result = deXuatList.map(dx => ({
            id: dx.id,
            ho_so_benh_an_id: dx.ho_so_benh_an_id,
            ly_do_tai_kham: dx.ly_do_tai_kham,
            chan_doan: dx.chan_doan_lien_quan,
            ghi_chu_bac_si: dx.luu_y,
            thoi_gian_khuyen_nghi: dx.khoang_thoi_gian,
            muc_do_khan: dx.muc_do_khan,
            trang_thai: dx.trang_thai,
            ngay_de_xuat: dx.ngay_de_xuat,
            bacSi: dx.bacSi ? {
                id: dx.bacSi.id,
                ho_ten: dx.bacSi.nguoiDung?.ho_ten,
                chuyen_khoa: dx.bacSi.chuyenKhoa?.ten_chuyen_khoa,
                anh_dai_dien: dx.bacSi.anh_dai_dien
            } : null,
            chuyenKhoa: dx.bacSi?.chuyenKhoa ? {
                id: dx.bacSi.chuyenKhoa.id,
                ten_chuyen_khoa: dx.bacSi.chuyenKhoa.ten_chuyen_khoa
            } : null,
            datLichGoc: dx.datLichGoc ? {
                id: dx.datLichGoc.id,
                ngay_kham: dx.datLichGoc.ngay_kham,
                gio_kham: dx.datLichGoc.gio_kham
            } : null,
            datLichTaiKham: dx.datLichTaiKham
        }));

        res.json({
            success: true,
            data: result
        });

    } catch (error) {
        console.error('Error fetching patient follow-up suggestions:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách đề xuất tái khám',
            error: error.message
        });
    }
};

// ========== BỆNH NHÂN: ĐẶT LỊCH TÁI KHÁM ==========
exports.datLichTaiKham = async (req, res) => {
    try {
        const { de_xuat_id } = req.params;
        const { bac_si_id, ngay_kham, gio_kham, ly_do_kham, ghi_chu } = req.body;

        const nguoiDungId = req.nguoiDung?.id;

        if (!nguoiDungId) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        // Tìm bệnh nhân
        const benhNhan = await BenhNhan.findOne({
            where: { nguoi_dung_id: nguoiDungId }
        });

        if (!benhNhan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bệnh nhân'
            });
        }

        // Kiểm tra đề xuất tái khám
        const deXuat = await DeXuatTaiKham.findByPk(de_xuat_id, {
            include: [
                { model: BacSi, as: 'bacSi' },
                { model: ChuyenKhoa, as: 'chuyenKhoa' }
            ]
        });

        if (!deXuat) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy đề xuất tái khám'
            });
        }

        // Kiểm tra quyền
        if (deXuat.benh_nhan_id !== benhNhan.id) {
            return res.status(403).json({
                success: false,
                message: 'Bạn không có quyền đặt lịch tái khám này'
            });
        }

        // Kiểm tra đã đặt chưa
        if (deXuat.trang_thai === 'Đã đặt lịch') {
            return res.status(400).json({
                success: false,
                message: 'Đã đặt lịch tái khám cho đề xuất này rồi'
            });
        }

        // ✅ Nếu có chọn bác sĩ khác, kiểm tra bác sĩ có cùng chuyên khoa không
        let finalBacSiId = deXuat.bac_si_id; // Mặc định dùng bác sĩ đề xuất

        if (bac_si_id && bac_si_id !== deXuat.bac_si_id) {
            // Kiểm tra bác sĩ mới có thuộc cùng chuyên khoa không
            const bacSiMoi = await BacSi.findOne({
                where: {
                    id: bac_si_id,
                    chuyen_khoa_id: deXuat.chuyen_khoa_id
                }
            });

            if (!bacSiMoi) {
                return res.status(400).json({
                    success: false,
                    message: 'Bác sĩ được chọn không thuộc cùng chuyên khoa với bác sĩ đề xuất'
                });
            }

            finalBacSiId = bac_si_id; // Dùng bác sĩ mới
        }

        // ✅ Tạo mã đặt lịch duy nhất (UUID-based, thread-safe)
        const ma_dat_lich = taoMaDatLich();
        console.log('✅ Mã đặt lịch TK được tạo:', ma_dat_lich);

        // Tạo lịch tái khám
        const datLichTaiKham = await DatLich.create({
            ma_dat_lich,
            benh_nhan_id: benhNhan.id,
            bac_si_id: finalBacSiId, // ✅ Dùng bác sĩ đã kiểm tra
            chuyen_khoa_id: deXuat.chuyen_khoa_id,
            ngay_kham,
            gio_kham,
            ly_do_kham: ly_do_kham || `Tái khám: ${deXuat.ly_do_tai_kham}`,
            trieu_chung: deXuat.luu_y,
            trang_thai: 'Chờ xác nhận',
            ghi_chu,
            la_tai_kham: true,
            de_xuat_tai_kham_id: deXuat.id,
            dat_lich_goc_id: deXuat.dat_lich_goc_id
        });

        // Cập nhật đề xuất tái khám
        await deXuat.update({
            trang_thai: 'Đã đặt lịch',
            dat_lich_tai_kham_id: datLichTaiKham.id,
            ngay_cap_nhat: new Date()
        });

        // Lấy thông tin đầy đủ
        const datLichDetail = await DatLich.findByPk(datLichTaiKham.id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{ model: NguoiDung, as: 'nguoiDung' }]
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [
                        { model: NguoiDung, as: 'nguoiDung' },
                        { model: ChuyenKhoa, as: 'chuyenKhoa' }
                    ]
                },
                { model: ChuyenKhoa, as: 'chuyenKhoa' },
                { model: DeXuatTaiKham, as: 'deXuatTaiKham' }
            ]
        });

        res.status(201).json({
            success: true,
            message: 'Đặt lịch tái khám thành công',
            data: datLichDetail
        });

    } catch (error) {
        console.error('Error booking follow-up appointment:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi đặt lịch tái khám',
            error: error.message
        });
    }
};

// ========== LỄ TÂN: XEM TẤT CẢ LỊCH TÁI KHÁM CẦN DUYỆT ==========
exports.layDanhSachLichTaiKham = async (req, res) => {
    try {
        const { trang_thai, page = 1, limit = 20, ngay_kham } = req.query;

        const whereClause = { la_tai_kham: true };

        if (trang_thai) {
            whereClause.trang_thai = trang_thai;
        }

        if (ngay_kham) {
            whereClause.ngay_kham = ngay_kham;
        }

        const offset = (page - 1) * limit;

        const { count, rows } = await DatLich.findAndCountAll({
            where: whereClause,
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{ model: NguoiDung, as: 'nguoiDung' }]
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [
                        { model: NguoiDung, as: 'nguoiDung' },
                        { model: ChuyenKhoa, as: 'chuyenKhoa' }
                    ]
                },
                { model: ChuyenKhoa, as: 'chuyenKhoa' },
                {
                    model: DeXuatTaiKham,
                    as: 'deXuatTaiKham',
                    include: [
                        {
                            model: DatLich,
                            as: 'datLichGoc',
                            attributes: ['ma_dat_lich', 'ngay_kham', 'trang_thai']
                        }
                    ]
                }
            ],
            order: [
                ['ngay_kham', 'ASC'],
                ['gio_kham', 'ASC']
            ],
            limit: parseInt(limit),
            offset: parseInt(offset)
        });

        res.json({
            success: true,
            data: {
                danhSach: rows,
                pagination: {
                    total: count,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(count / limit)
                }
            }
        });

    } catch (error) {
        console.error('Error fetching follow-up appointments:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách lịch tái khám',
            error: error.message
        });
    }
};

// ========== LỄ TÂN: DUYỆT LỊCH TÁI KHÁM ==========
exports.duyetLichTaiKham = async (req, res) => {
    try {
        const { dat_lich_id } = req.params;
        const { trang_thai, phong_kham, ghi_chu } = req.body;

        // Kiểm tra trạng thái hợp lệ
        const validStatuses = ['Đã xác nhận', 'Đã hủy'];
        if (!validStatuses.includes(trang_thai)) {
            return res.status(400).json({
                success: false,
                message: 'Trạng thái không hợp lệ'
            });
        }

        // Tìm lịch tái khám
        const datLich = await DatLich.findByPk(dat_lich_id, {
            include: [
                { model: DeXuatTaiKham, as: 'deXuatTaiKham' }
            ]
        });

        if (!datLich) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy lịch tái khám'
            });
        }

        if (!datLich.la_tai_kham) {
            return res.status(400).json({
                success: false,
                message: 'Đây không phải là lịch tái khám'
            });
        }

        // Cập nhật lịch hẹn
        await datLich.update({
            trang_thai,
            phong_kham: trang_thai === 'Đã xác nhận' ? phong_kham : datLich.phong_kham,
            ghi_chu: ghi_chu || datLich.ghi_chu,
            ngay_cap_nhat: new Date()
        });

        // Nếu hủy, cập nhật đề xuất về trạng thái ban đầu
        if (trang_thai === 'Đã hủy' && datLich.deXuatTaiKham) {
            await datLich.deXuatTaiKham.update({
                trang_thai: 'Đang chờ',
                dat_lich_tai_kham_id: null,
                ngay_cap_nhat: new Date()
            });
        }

        // Lấy thông tin đầy đủ
        const datLichUpdated = await DatLich.findByPk(dat_lich_id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{ model: NguoiDung, as: 'nguoiDung' }]
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [
                        { model: NguoiDung, as: 'nguoiDung' },
                        { model: ChuyenKhoa, as: 'chuyenKhoa' }
                    ]
                },
                { model: ChuyenKhoa, as: 'chuyenKhoa' },
                { model: DeXuatTaiKham, as: 'deXuatTaiKham' }
            ]
        });

        res.json({
            success: true,
            message: `${trang_thai === 'Đã xác nhận' ? 'Duyệt' : 'Hủy'} lịch tái khám thành công`,
            data: datLichUpdated
        });

    } catch (error) {
        console.error('Error approving follow-up appointment:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi duyệt lịch tái khám',
            error: error.message
        });
    }
};

// ========== LẤY CHI TIẾT ĐỀ XUẤT TÁI KHÁM ==========
exports.layChiTietDeXuat = async (req, res) => {
    try {
        const { id } = req.params;

        const deXuat = await DeXuatTaiKham.findByPk(id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{ model: NguoiDung, as: 'nguoiDung' }]
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [
                        { model: NguoiDung, as: 'nguoiDung' },
                        { model: ChuyenKhoa, as: 'chuyenKhoa' }
                    ]
                },
                { model: ChuyenKhoa, as: 'chuyenKhoa' },
                {
                    model: HoSoBenhAn,
                    as: 'hoSoBenhAn'
                },
                {
                    model: DatLich,
                    as: 'datLichGoc',
                    attributes: ['id', 'ma_dat_lich', 'ngay_kham', 'gio_kham', 'trang_thai']
                },
                {
                    model: DatLich,
                    as: 'datLichTaiKham',
                    required: false
                }
            ]
        });

        if (!deXuat) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy đề xuất tái khám'
            });
        }

        // Format dữ liệu cho frontend
        const result = {
            id: deXuat.id,
            ho_so_benh_an_id: deXuat.ho_so_benh_an_id,
            ly_do_tai_kham: deXuat.ly_do_tai_kham,
            chan_doan: deXuat.chan_doan_lien_quan,
            ghi_chu_bac_si: deXuat.luu_y,
            thoi_gian_khuyen_nghi: deXuat.khoang_thoi_gian,
            muc_do_khan: deXuat.muc_do_khan,
            trang_thai: deXuat.trang_thai,
            ngay_de_xuat: deXuat.ngay_de_xuat,
            bacSi: deXuat.bacSi ? {
                id: deXuat.bacSi.id,
                ho_ten: deXuat.bacSi.nguoiDung?.ho_ten,
                chuyen_khoa: deXuat.bacSi.chuyenKhoa?.ten_chuyen_khoa,
                anh_dai_dien: deXuat.bacSi.anh_dai_dien
            } : null,
            chuyenKhoa: deXuat.bacSi?.chuyenKhoa || deXuat.chuyenKhoa,
            datLichGoc: deXuat.datLichGoc,
            datLichTaiKham: deXuat.datLichTaiKham
        };

        res.json({
            success: true,
            data: result
        });

    } catch (error) {
        console.error('Error fetching follow-up suggestion detail:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy chi tiết đề xuất tái khám',
            error: error.message
        });
    }
};

// ========== THỐNG KÊ TÁI KHÁM ==========
exports.thongKeTaiKham = async (req, res) => {
    try {
        const { thang, nam } = req.query;
        const currentDate = new Date();
        const year = nam || currentDate.getFullYear();
        const month = thang || currentDate.getMonth() + 1;

        // Đếm số đề xuất theo trạng thái
        const deXuatStats = await DeXuatTaiKham.findAll({
            attributes: [
                'trang_thai',
                [sequelize.fn('COUNT', sequelize.col('id')), 'so_luong']
            ],
            group: ['trang_thai']
        });

        // Đếm số lịch tái khám theo trạng thái
        const lichTaiKhamStats = await DatLich.findAll({
            where: {
                la_tai_kham: true,
                ngay_kham: {
                    [Op.gte]: new Date(year, month - 1, 1),
                    [Op.lt]: new Date(year, month, 1)
                }
            },
            attributes: [
                'trang_thai',
                [sequelize.fn('COUNT', sequelize.col('id')), 'so_luong']
            ],
            group: ['trang_thai']
        });

        // Tỷ lệ tái khám
        const tongDeXuat = await DeXuatTaiKham.count();
        const daDatLich = await DeXuatTaiKham.count({
            where: { trang_thai: 'Đã đặt lịch' }
        });

        const tyLeDatLich = tongDeXuat > 0 ? ((daDatLich / tongDeXuat) * 100).toFixed(2) : 0;

        res.json({
            success: true,
            data: {
                deXuatTheoTrangThai: deXuatStats,
                lichTaiKhamTheoTrangThai: lichTaiKhamStats,
                tongSo: {
                    tongDeXuat,
                    daDatLich,
                    tyLeDatLich: parseFloat(tyLeDatLich)
                }
            }
        });

    } catch (error) {
        console.error('Error fetching follow-up statistics:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy thống kê tái khám',
            error: error.message
        });
    }
};

// ========== BỆNH NHÂN: XEM LỊCH TÁI KHÁM ĐÃ ĐẶT ==========
exports.layDanhSachLichTaiKhamCuaBenhNhan = async (req, res) => {
    try {
        const nguoiDungId = req.nguoiDung?.id;

        if (!nguoiDungId) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        // Tìm bệnh nhân
        const benhNhan = await BenhNhan.findOne({
            where: { nguoi_dung_id: nguoiDungId }
        });

        if (!benhNhan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bệnh nhân'
            });
        }

        // Lấy danh sách lịch tái khám
        const lichTaiKham = await DatLich.findAll({
            where: {
                benh_nhan_id: benhNhan.id,
                la_tai_kham: true
            },
            include: [
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten']
                    }]
                },
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa']
                }
            ],
            order: [['ngay_kham', 'DESC'], ['gio_kham', 'DESC']]
        });

        // Format kết quả
        const result = lichTaiKham.map(lich => ({
            id: lich.id,
            ngay_kham: lich.ngay_kham,
            gio_kham: lich.gio_kham,
            trang_thai: lich.trang_thai,
            ly_do_kham: lich.ly_do_kham,
            bacSi: lich.bacSi ? {
                id: lich.bacSi.id,
                ho_ten: lich.bacSi.nguoiDung?.ho_ten
            } : null,
            chuyenKhoa: lich.chuyenKhoa
        }));

        res.json({
            success: true,
            data: result
        });

    } catch (error) {
        console.error('Error fetching patient follow-up appointments:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách lịch tái khám',
            error: error.message
        });
    }
};

// ========== TÌM BỆNH NHÂN THEO MÃ (MÃ BỆNH NHÂN HOẶC MÃ ĐẶT LỊCH) ==========
exports.timBenhNhanTheoMa = async (req, res) => {
    try {
        const { ma } = req.params;

        if (!ma) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp mã bệnh nhân hoặc mã đặt lịch'
            });
        }

        let benhNhan = null;
        let lichKhamGanNhat = null;

        // Kiểm tra xem mã có phải là mã bệnh nhân (BN******) hay mã đặt lịch (DL*******)
        if (ma.startsWith('BN')) {
            // Tìm theo mã bệnh nhân
            benhNhan = await BenhNhan.findOne({
                where: { ma_benh_nhan: ma },
                include: [{
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'ngay_sinh', 'gioi_tinh', 'so_dien_thoai']
                }]
            });

            if (!benhNhan) {
                return res.status(404).json({
                    success: false,
                    message: 'Không tìm thấy bệnh nhân với mã này'
                });
            }

            // Lấy lịch khám gần nhất
            const lichKham = await DatLich.findOne({
                where: {
                    benh_nhan_id: benhNhan.id,
                    trang_thai: ['Đã xác nhận', 'Hoàn thành']
                },
                include: [
                    {
                        model: BacSi,
                        as: 'bacSi',
                        include: [{
                            model: NguoiDung,
                            as: 'nguoiDung',
                            attributes: ['ho_ten']
                        }]
                    },
                    {
                        model: ChuyenKhoa,
                        as: 'chuyenKhoa',
                        attributes: ['id', 'ten_chuyen_khoa']
                    },
                    {
                        model: HoSoBenhAn,
                        as: 'hoSoBenhAn',
                        attributes: ['chan_doan', 'ket_luan']
                    }
                ],
                order: [['ngay_kham', 'DESC']],
                limit: 1
            });

            if (lichKham) {
                lichKhamGanNhat = {
                    id: lichKham.id,
                    ma_dat_lich: lichKham.ma_dat_lich,
                    ngay_kham: lichKham.ngay_kham,
                    chuyen_khoa_id: lichKham.chuyen_khoa_id,
                    chuyen_khoa_ten: lichKham.chuyenKhoa?.ten_chuyen_khoa,
                    bac_si_id: lichKham.bac_si_id,
                    bac_si_ten: lichKham.bacSi?.nguoiDung?.ho_ten,
                    chan_doan: lichKham.hoSoBenhAn?.chan_doan || lichKham.hoSoBenhAn?.ket_luan
                };
            }

        } else if (ma.startsWith('DL')) {
            // Tìm theo mã đặt lịch
            const datLich = await DatLich.findOne({
                where: { ma_dat_lich: ma },
                include: [
                    {
                        model: BenhNhan,
                        as: 'benhNhan',
                        include: [{
                            model: NguoiDung,
                            as: 'nguoiDung',
                            attributes: ['id', 'ho_ten', 'ngay_sinh', 'gioi_tinh', 'so_dien_thoai']
                        }]
                    },
                    {
                        model: BacSi,
                        as: 'bacSi',
                        include: [{
                            model: NguoiDung,
                            as: 'nguoiDung',
                            attributes: ['ho_ten']
                        }]
                    },
                    {
                        model: ChuyenKhoa,
                        as: 'chuyenKhoa',
                        attributes: ['id', 'ten_chuyen_khoa']
                    },
                    {
                        model: HoSoBenhAn,
                        as: 'hoSoBenhAn',
                        attributes: ['chan_doan', 'ket_luan']
                    }
                ]
            });

            if (!datLich) {
                return res.status(404).json({
                    success: false,
                    message: 'Không tìm thấy lịch khám với mã này'
                });
            }

            benhNhan = datLich.benhNhan;
            lichKhamGanNhat = {
                id: datLich.id,
                ma_dat_lich: datLich.ma_dat_lich,
                ngay_kham: datLich.ngay_kham,
                chuyen_khoa_id: datLich.chuyen_khoa_id,
                chuyen_khoa_ten: datLich.chuyenKhoa?.ten_chuyen_khoa,
                bac_si_id: datLich.bac_si_id,
                bac_si_ten: datLich.bacSi?.nguoiDung?.ho_ten,
                chan_doan: datLich.hoSoBenhAn?.chan_doan || datLich.hoSoBenhAn?.ket_luan
            };

        } else {
            return res.status(400).json({
                success: false,
                message: 'Mã không hợp lệ. Vui lòng nhập mã bệnh nhân (BN...) hoặc mã đặt lịch (DL...)'
            });
        }

        if (!lichKhamGanNhat) {
            return res.status(404).json({
                success: false,
                message: 'Bệnh nhân chưa có lịch khám nào được hoàn thành'
            });
        }

        res.json({
            success: true,
            data: {
                benhNhan: {
                    id: benhNhan.id,
                    ma_benh_nhan: benhNhan.ma_benh_nhan,
                    ho_ten: benhNhan.nguoiDung?.ho_ten,
                    ngay_sinh: benhNhan.nguoiDung?.ngay_sinh,
                    gioi_tinh: benhNhan.nguoiDung?.gioi_tinh,
                    so_dien_thoai: benhNhan.nguoiDung?.so_dien_thoai
                },
                lichKhamGanNhat
            }
        });

    } catch (error) {
        console.error('Error finding patient by code:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi tìm kiếm bệnh nhân',
            error: error.message
        });
    }
};

// ========== ĐẶT LỊCH TÁI KHÁM TRỰC TIẾP (KHÔNG QUA ĐỀ XUẤT) ==========
exports.datLichTaiKhamTrucTiep = async (req, res) => {
    try {
        const {
            benh_nhan_id,
            dat_lich_goc_id,
            bac_si_id,
            chuyen_khoa_id,
            ngay_kham,
            gio_kham,
            ly_do_kham,
            ghi_chu
        } = req.body;

        // Validation
        if (!benh_nhan_id || !bac_si_id || !chuyen_khoa_id || !ngay_kham || !gio_kham) {
            return res.status(400).json({
                success: false,
                message: 'Thiếu thông tin bắt buộc'
            });
        }

        // Kiểm tra bác sĩ có thuộc chuyên khoa không
        const bacSi = await BacSi.findOne({
            where: {
                id: bac_si_id,
                chuyen_khoa_id: chuyen_khoa_id
            }
        });

        if (!bacSi) {
            return res.status(400).json({
                success: false,
                message: 'Bác sĩ không thuộc chuyên khoa này'
            });
        }

        // ✅ Tạo mã đặt lịch duy nhất (UUID-based, thread-safe)
        const ma_dat_lich = taoMaDatLich();
        console.log('✅ Mã đặt lịch TK trực tiếp được tạo:', ma_dat_lich);

        // Tạo lịch tái khám
        const datLichTaiKham = await DatLich.create({
            ma_dat_lich,
            benh_nhan_id,
            bac_si_id,
            chuyen_khoa_id,
            ngay_kham,
            gio_kham,
            ly_do_kham: ly_do_kham || 'Tái khám',
            ghi_chu,
            trang_thai: 'Chờ xác nhận',
            la_tai_kham: true,
            dat_lich_goc_id
        });

        // Lấy thông tin đầy đủ
        const datLichDetail = await DatLich.findByPk(datLichTaiKham.id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{ model: NguoiDung, as: 'nguoiDung' }]
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [
                        { model: NguoiDung, as: 'nguoiDung' },
                        { model: ChuyenKhoa, as: 'chuyenKhoa' }
                    ]
                },
                { model: ChuyenKhoa, as: 'chuyenKhoa' }
            ]
        });

        res.status(201).json({
            success: true,
            message: 'Đặt lịch tái khám thành công',
            data: datLichDetail
        });

    } catch (error) {
        console.error('Error booking direct follow-up appointment:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi đặt lịch tái khám',
            error: error.message
        });
    }
};
