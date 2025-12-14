const { KhamDinhKy, GoiKhamDinhKy, BenhNhan, ChuyenKhoa, BacSi, NguoiDung, DatLich } = require('../models');
const { taoMaDatLich } = require('../utils/generateCode');
const { Op } = require('sequelize');

// ========== ĐĂNG KÝ KHÁM ĐỊNH KỲ ==========
exports.dangKyKhamDinhKy = async (req, res) => {
    try {
        const {
            loai_kham_dinh_ky,
            chu_ky,
            ngay_bat_dau,
            gio_kham, // ✅ THÊM: Nhận giờ khám từ frontend
            ngay_ket_thuc,
            chuyen_khoa_id,
            bac_si_id,
            ghi_chu,
            goi_kham_id,
            nhan_thong_bao,
            nhan_email,
            nhan_sms
        } = req.body;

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

        // Tính ngày khám tiếp theo
        const startDate = new Date(ngay_bat_dau);
        const nextDate = new Date(startDate);
        nextDate.setMonth(nextDate.getMonth() + parseInt(chu_ky));

        // Nếu chọn gói khám, lấy thông tin gói
        let gia_goi = null;
        if (goi_kham_id) {
            const goiKham = await GoiKhamDinhKy.findByPk(goi_kham_id);
            if (goiKham) {
                gia_goi = goiKham.gia_goi;
            }
        }

        // Tạo đăng ký khám định kỳ
        const khamDinhKy = await KhamDinhKy.create({
            benh_nhan_id: benhNhan.id,
            loai_kham_dinh_ky,
            chu_ky,
            ngay_bat_dau,
            ngay_ket_thuc,
            ngay_kham_tiep_theo: nextDate,
            chuyen_khoa_id,
            bac_si_id,
            ghi_chu,
            goi_kham_id,
            gia_goi,
            nhan_thong_bao: nhan_thong_bao !== undefined ? nhan_thong_bao : true,
            nhan_email: nhan_email !== undefined ? nhan_email : true,
            nhan_sms: nhan_sms !== undefined ? nhan_sms : false,
            trang_thai: 'Đang hoạt động'
        });

        // **TỰ ĐỘNG TẠO LỊCH HẸN CHO LẦN KHÁM ĐẦU TIÊN**
        let datLich = null;
        try {
            // ✅ Lấy chuyen_khoa_id từ bác sĩ nếu không có
            let finalChuyenKhoaId = chuyen_khoa_id;
            if (!finalChuyenKhoaId && bac_si_id) {
                const bacSi = await BacSi.findByPk(bac_si_id);
                if (bacSi) {
                    finalChuyenKhoaId = bacSi.chuyen_khoa_id;
                    console.log('📋 Lấy chuyên khoa từ bác sĩ:', finalChuyenKhoaId);
                }
            }

            if (!finalChuyenKhoaId) {
                throw new Error('Không có chuyen_khoa_id để tạo lịch hẹn');
            }

            // ✅ Tạo mã đặt lịch duy nhất (UUID-based, thread-safe)
            const maDatLich = taoMaDatLich();
            console.log('✅ Mã đặt lịch KDK được tạo:', maDatLich);

            const datLichData = {
                ma_dat_lich: maDatLich,
                benh_nhan_id: benhNhan.id,
                nguoi_dat_lich_id: nguoiDungId, // ✅ THÊM: ID người dùng đăng nhập
                bac_si_id: bac_si_id,
                chuyen_khoa_id: finalChuyenKhoaId, // ✅ Dùng chuyên khoa đã lấy được
                ngay_kham: ngay_bat_dau,
                gio_kham: gio_kham ? `${gio_kham}:00` : '08:00:00',
                ly_do_kham: `Khám định kỳ: ${loai_kham_dinh_ky}`,
                trang_thai: 'Chờ xác nhận',
                loai_lich_kham: 'Khám định kỳ',
                kham_dinh_ky_id: khamDinhKy.id,
                ghi_chu: ghi_chu || ''
            };

            console.log('📋 Dữ liệu tạo lịch hẹn:', JSON.stringify(datLichData, null, 2));

            datLich = await DatLich.create(datLichData);

            console.log('✅ Đã tự động tạo lịch hẹn:', maDatLich, 'vào', gio_kham || '08:00', '| ID:', datLich.id);
        } catch (error) {
            console.error('❌ LỖI KHI TẠO LỊCH HẸN TỰ ĐỘNG:');
            console.error('   Message:', error.message);
            console.error('   Name:', error.name);
            if (error.parent) {
                console.error('   SQL Error:', error.parent.message);
                console.error('   SQL:', error.parent.sql);
            }
            console.error('   Stack:', error.stack);
            // Không throw error, vẫn cho đăng ký định kỳ thành công
        }

        // Lấy thông tin đầy đủ
        const result = await KhamDinhKy.findByPk(khamDinhKy.id, {
            include: [
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa', 'mo_ta']
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'so_dien_thoai']
                    }]
                }
            ]
        });

        res.status(201).json({
            success: true,
            message: datLich
                ? 'Đăng ký khám định kỳ thành công và đã tự động tạo lịch hẹn ngày ' + new Date(ngay_bat_dau).toLocaleDateString('vi-VN')
                : 'Đăng ký khám định kỳ thành công',
            data: result,
            datLich: datLich ? {
                id: datLich.id, // ✅ THÊM: Trả về dat_lich_id
                ma_dat_lich: datLich.ma_dat_lich,
                ngay_kham: datLich.ngay_kham,
                gio_kham: datLich.gio_kham,
                trang_thai: datLich.trang_thai
            } : null
        });

    } catch (error) {
        console.error('Error creating periodic health check:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi đăng ký khám định kỳ',
            error: error.message
        });
    }
};

// ========== LẤY DANH SÁCH KHÁM ĐỊNH KỲ CỦA BỆNH NHÂN ==========
exports.layDanhSachKhamDinhKy = async (req, res) => {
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

        const { trang_thai } = req.query;

        const whereClause = { benh_nhan_id: benhNhan.id };
        if (trang_thai) {
            whereClause.trang_thai = trang_thai;
        }

        const danhSach = await KhamDinhKy.findAll({
            where: whereClause,
            include: [
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa', 'mo_ta', 'icon']
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'so_dien_thoai']
                    }]
                }
            ],
            order: [['created_at', 'DESC']]
        });

        res.json({
            success: true,
            data: danhSach
        });

    } catch (error) {
        console.error('Error fetching periodic health checks:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách khám định kỳ',
            error: error.message
        });
    }
};

// ========== LẤY CHI TIẾT KHÁM ĐỊNH KỲ ==========
exports.layChiTietKhamDinhKy = async (req, res) => {
    try {
        const { id } = req.params;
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

        const khamDinhKy = await KhamDinhKy.findOne({
            where: {
                id,
                benh_nhan_id: benhNhan.id
            },
            include: [
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa', 'mo_ta', 'icon']
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'so_dien_thoai', 'email']
                    }, {
                        model: ChuyenKhoa,
                        as: 'chuyenKhoa',
                        attributes: ['ten_chuyen_khoa']
                    }]
                }
            ]
        });

        if (!khamDinhKy) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin khám định kỳ'
            });
        }

        res.json({
            success: true,
            data: khamDinhKy
        });

    } catch (error) {
        console.error('Error fetching periodic health check detail:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy chi tiết khám định kỳ',
            error: error.message
        });
    }
};

// ========== CẬP NHẬT KHÁM ĐỊNH KỲ ==========
exports.capNhatKhamDinhKy = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            chu_ky,
            ngay_ket_thuc,
            chuyen_khoa_id,
            bac_si_id,
            ghi_chu,
            nhan_thong_bao,
            nhan_email,
            nhan_sms
        } = req.body;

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

        // Tìm khám định kỳ
        const khamDinhKy = await KhamDinhKy.findOne({
            where: {
                id,
                benh_nhan_id: benhNhan.id
            }
        });

        if (!khamDinhKy) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin khám định kỳ'
            });
        }

        // Cập nhật
        const updateData = {};
        if (chu_ky) updateData.chu_ky = chu_ky;
        if (ngay_ket_thuc !== undefined) updateData.ngay_ket_thuc = ngay_ket_thuc;
        if (chuyen_khoa_id !== undefined) updateData.chuyen_khoa_id = chuyen_khoa_id;
        if (bac_si_id !== undefined) updateData.bac_si_id = bac_si_id;
        if (ghi_chu !== undefined) updateData.ghi_chu = ghi_chu;
        if (nhan_thong_bao !== undefined) updateData.nhan_thong_bao = nhan_thong_bao;
        if (nhan_email !== undefined) updateData.nhan_email = nhan_email;
        if (nhan_sms !== undefined) updateData.nhan_sms = nhan_sms;

        // Nếu thay đổi chu kỳ, tính lại ngày khám tiếp theo
        if (chu_ky && khamDinhKy.ngay_kham_gan_nhat) {
            const lastDate = new Date(khamDinhKy.ngay_kham_gan_nhat);
            const nextDate = new Date(lastDate);
            nextDate.setMonth(nextDate.getMonth() + parseInt(chu_ky));
            updateData.ngay_kham_tiep_theo = nextDate;
        }

        await khamDinhKy.update(updateData);

        // Lấy thông tin đầy đủ sau khi cập nhật
        const result = await KhamDinhKy.findByPk(khamDinhKy.id, {
            include: [
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa', 'mo_ta']
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'so_dien_thoai']
                    }]
                }
            ]
        });

        res.json({
            success: true,
            message: 'Cập nhật khám định kỳ thành công',
            data: result
        });

    } catch (error) {
        console.error('Error updating periodic health check:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi cập nhật khám định kỳ',
            error: error.message
        });
    }
};

// ========== TẠM DỪNG/KÍCH HOẠT LẠI KHÁM ĐỊNH KỲ ==========
exports.thayDoiTrangThaiKhamDinhKy = async (req, res) => {
    try {
        const { id } = req.params;
        const { trang_thai, ly_do_huy } = req.body;

        const nguoiDungId = req.nguoiDung?.id;

        if (!nguoiDungId) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        // Kiểm tra trạng thái hợp lệ
        const validStatuses = ['Đang hoạt động', 'Tạm dừng', 'Đã hủy', 'Đã hoàn thành'];
        if (!validStatuses.includes(trang_thai)) {
            return res.status(400).json({
                success: false,
                message: 'Trạng thái không hợp lệ'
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

        // Tìm khám định kỳ
        const khamDinhKy = await KhamDinhKy.findOne({
            where: {
                id,
                benh_nhan_id: benhNhan.id
            }
        });

        if (!khamDinhKy) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin khám định kỳ'
            });
        }

        // Cập nhật trạng thái
        await khamDinhKy.update({
            trang_thai,
            ly_do_huy: (trang_thai === 'Đã hủy' || trang_thai === 'Tạm dừng') ? ly_do_huy : null
        });

        // ✅ Nếu hủy chương trình → Hủy tất cả lịch khám chưa diễn ra
        if (trang_thai === 'Đã hủy') {
            const now = new Date();
            await DatLich.update(
                {
                    trang_thai: 'Đã hủy',
                    ly_do_huy: ly_do_huy || 'Hủy chương trình khám định kỳ'
                },
                {
                    where: {
                        kham_dinh_ky_id: khamDinhKy.id,
                        trang_thai: {
                            [Op.notIn]: ['Đã hủy', 'Hoàn thành']
                        },
                        ngay_kham: {
                            [Op.gte]: now.toISOString().split('T')[0]
                        }
                    }
                }
            );
        }

        res.json({
            success: true,
            message: `${trang_thai === 'Đã hủy' ? 'Hủy' : trang_thai === 'Tạm dừng' ? 'Tạm dừng' : 'Kích hoạt lại'} khám định kỳ thành công`,
            data: khamDinhKy
        });

    } catch (error) {
        console.error('Error changing periodic health check status:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi thay đổi trạng thái khám định kỳ',
            error: error.message
        });
    }
};

// ========== LẤY DANH SÁCH GÓI KHÁM ĐỊNH KỲ ==========
exports.layDanhSachGoiKham = async (req, res) => {
    try {
        const { loai_kham, trang_thai } = req.query;

        const whereClause = {};
        if (loai_kham) {
            whereClause.loai_kham = loai_kham;
        }
        if (trang_thai) {
            whereClause.trang_thai = trang_thai;
        } else {
            whereClause.trang_thai = 'Hoạt động';
        }

        const danhSach = await GoiKhamDinhKy.findAll({
            where: whereClause,
            include: [
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa', 'icon']
                }
            ],
            order: [['gia_goi', 'ASC']]
        });

        res.json({
            success: true,
            data: danhSach
        });

    } catch (error) {
        console.error('Error fetching package list:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách gói khám',
            error: error.message
        });
    }
};

// ========== THỐNG KÊ KHÁM ĐỊNH KỲ ==========
exports.thongKeKhamDinhKy = async (req, res) => {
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

        // Thống kê theo trạng thái
        const tongSo = await KhamDinhKy.count({
            where: { benh_nhan_id: benhNhan.id }
        });

        const dangHoatDong = await KhamDinhKy.count({
            where: {
                benh_nhan_id: benhNhan.id,
                trang_thai: 'Đang hoạt động'
            }
        });

        const tamDung = await KhamDinhKy.count({
            where: {
                benh_nhan_id: benhNhan.id,
                trang_thai: 'Tạm dừng'
            }
        });

        const daHoanThanh = await KhamDinhKy.count({
            where: {
                benh_nhan_id: benhNhan.id,
                trang_thai: 'Đã hoàn thành'
            }
        });

        const daHuy = await KhamDinhKy.count({
            where: {
                benh_nhan_id: benhNhan.id,
                trang_thai: 'Đã hủy'
            }
        });

        // Tổng số lần đã khám
        const tongLanKham = await KhamDinhKy.sum('so_lan_da_kham', {
            where: { benh_nhan_id: benhNhan.id }
        });

        // Lịch khám sắp tới
        const lichKhamSapToi = await KhamDinhKy.findAll({
            where: {
                benh_nhan_id: benhNhan.id,
                trang_thai: 'Đang hoạt động',
                ngay_kham_tiep_theo: {
                    [Op.gte]: new Date()
                }
            },
            include: [
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa', 'icon']
                }
            ],
            order: [['ngay_kham_tiep_theo', 'ASC']],
            limit: 5
        });

        res.json({
            success: true,
            data: {
                thongKe: {
                    tongSo,
                    dangHoatDong,
                    tamDung,
                    daHoanThanh,
                    daHuy,
                    tongLanKham: tongLanKham || 0
                },
                lichKhamSapToi
            }
        });

    } catch (error) {
        console.error('Error fetching statistics:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy thống kê khám định kỳ',
            error: error.message
        });
    }
};
