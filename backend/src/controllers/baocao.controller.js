const { NguoiDung, BenhNhan, BacSi, DatLich, ThanhToan, HoSoBenhAn, ChuyenKhoa, DichVu } = require('../models');
const { Op } = require('sequelize');
const sequelize = require('../config/db');

// Báo cáo tổng quan hệ thống
exports.baoCaoTongQuan = async (req, res) => {
    try {
        const { tu_ngay, den_ngay } = req.query;

        let whereCondition = {};
        if (tu_ngay && den_ngay) {
            whereCondition = {
                createdAt: {
                    [Op.between]: [new Date(tu_ngay), new Date(den_ngay)]
                }
            };
        }

        // Thống kê người dùng
        const tongNguoiDung = await NguoiDung.count();
        const tongBenhNhan = await BenhNhan.count();
        const tongBacSi = await BacSi.count();

        // Thống kê đặt lịch
        const tongDatLich = await DatLich.count({ where: whereCondition });
        const datLichChoXacNhan = await DatLich.count({
            where: { ...whereCondition, trang_thai: 'Chờ xác nhận' }
        });
        const datLichDaXacNhan = await DatLich.count({
            where: { ...whereCondition, trang_thai: 'Đã xác nhận' }
        });
        const datLichHoanThanh = await DatLich.count({
            where: { ...whereCondition, trang_thai: 'Hoàn thành' }
        });
        const datLichHuy = await DatLich.count({
            where: { ...whereCondition, trang_thai: 'Đã hủy' }
        });

        // Thống kê thanh toán
        const thanhToanData = await ThanhToan.findAll({
            where: whereCondition,
            attributes: [
                [sequelize.fn('SUM', sequelize.col('tong_tien')), 'tong_doanh_thu'],
                [sequelize.fn('COUNT', sequelize.col('id')), 'so_giao_dich']
            ],
            raw: true
        });

        const doanhThu = thanhToanData[0] || { tong_doanh_thu: 0, so_giao_dich: 0 };

        // Thống kê hồ sơ bệnh án
        const tongHoSoBenhAn = await HoSoBenhAn.count({ where: whereCondition });

        res.json({
            success: true,
            data: {
                nguoi_dung: {
                    tong: tongNguoiDung,
                    benh_nhan: tongBenhNhan,
                    bac_si: tongBacSi
                },
                dat_lich: {
                    tong: tongDatLich,
                    cho_xac_nhan: datLichChoXacNhan,
                    da_xac_nhan: datLichDaXacNhan,
                    hoan_thanh: datLichHoanThanh,
                    da_huy: datLichHuy
                },
                thanh_toan: {
                    tong_doanh_thu: parseFloat(doanhThu.tong_doanh_thu) || 0,
                    so_giao_dich: parseInt(doanhThu.so_giao_dich) || 0
                },
                ho_so_benh_an: {
                    tong: tongHoSoBenhAn
                }
            }
        });
    } catch (error) {
        console.error('Lỗi báo cáo tổng quan:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy báo cáo tổng quan',
            error: error.message
        });
    }
};

// Báo cáo đặt lịch theo thời gian
exports.baoCaoDatLichTheoThoiGian = async (req, res) => {
    try {
        const { tu_ngay, den_ngay, group_by = 'day' } = req.query;

        if (!tu_ngay || !den_ngay) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp từ ngày và đến ngày'
            });
        }

        let dateFormat;
        switch (group_by) {
            case 'month':
                dateFormat = '%Y-%m';
                break;
            case 'year':
                dateFormat = '%Y';
                break;
            default:
                dateFormat = '%Y-%m-%d';
        }

        const datLichTheoNgay = await DatLich.findAll({
            where: {
                ngay_dat: {
                    [Op.between]: [new Date(tu_ngay), new Date(den_ngay)]
                }
            },
            attributes: [
                [sequelize.fn('DATE_FORMAT', sequelize.col('ngay_dat'), dateFormat), 'ngay'],
                [sequelize.fn('COUNT', sequelize.col('id')), 'so_lich_kham']
            ],
            group: ['ngay'],
            order: [[sequelize.literal('ngay'), 'ASC']],
            raw: true
        });

        res.json({
            success: true,
            data: datLichTheoNgay
        });
    } catch (error) {
        console.error('Lỗi báo cáo đặt lịch theo thời gian:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy báo cáo đặt lịch',
            error: error.message
        });
    }
};

// Báo cáo doanh thu theo thời gian
exports.baoCaoDoanhThuTheoThoiGian = async (req, res) => {
    try {
        const { tu_ngay, den_ngay, group_by = 'day' } = req.query;

        if (!tu_ngay || !den_ngay) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp từ ngày và đến ngày'
            });
        }

        let dateFormat;
        switch (group_by) {
            case 'month':
                dateFormat = '%Y-%m';
                break;
            case 'year':
                dateFormat = '%Y';
                break;
            default:
                dateFormat = '%Y-%m-%d';
        }

        const doanhThuTheoNgay = await ThanhToan.findAll({
            where: {
                ngay_thanh_toan: {
                    [Op.between]: [new Date(tu_ngay), new Date(den_ngay)]
                },
                trang_thai: 'Đã thanh toán'  // Sửa từ 'da_thanh_toan' → 'Đã thanh toán'
            },
            attributes: [
                [sequelize.fn('DATE_FORMAT', sequelize.col('ngay_thanh_toan'), dateFormat), 'ngay'],
                [sequelize.fn('SUM', sequelize.col('benh_nhan_tra')), 'tong_doanh_thu'],  // Sửa từ tong_tien → benh_nhan_tra
                [sequelize.fn('COUNT', sequelize.col('id')), 'so_giao_dich']
            ],
            group: ['ngay'],
            order: [[sequelize.literal('ngay'), 'ASC']],
            raw: true
        });

        res.json({
            success: true,
            data: doanhThuTheoNgay
        });
    } catch (error) {
        console.error('Lỗi báo cáo doanh thu:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy báo cáo doanh thu',
            error: error.message
        });
    }
};

// Báo cáo theo bác sĩ
exports.baoCaoTheoBacSi = async (req, res) => {
    try {
        const { tu_ngay, den_ngay, limit } = req.query;

        let whereCondition = {};
        if (tu_ngay && den_ngay) {
            whereCondition = {
                ngay_dat: {
                    [Op.between]: [new Date(tu_ngay), new Date(den_ngay)]
                }
            };
        }

        const baoCaoBacSi = await DatLich.findAll({
            where: whereCondition,
            attributes: [
                'bac_si_id',
                [sequelize.fn('COUNT', sequelize.col('DatLich.id')), 'so_lich_kham'],
                [sequelize.literal('COUNT(CASE WHEN DatLich.trang_thai = "Hoàn thành" THEN 1 END)'), 'so_hoan_thanh'],
                [sequelize.literal('COUNT(CASE WHEN DatLich.trang_thai = "Đã hủy" THEN 1 END)'), 'so_huy'],
                [sequelize.literal('COALESCE(SUM(CASE WHEN DatLich.trang_thai = "Hoàn thành" AND thanhToan.trang_thai = "Đã thanh toán" THEN thanhToan.benh_nhan_tra ELSE 0 END), 0)'), 'tong_doanh_thu']
            ],
            include: [
                {
                    model: BacSi,
                    as: 'bacSi',
                    attributes: ['id', 'chuyen_khoa_id'],
                    include: [
                        {
                            model: NguoiDung,
                            as: 'nguoiDung',
                            attributes: ['ho_ten']
                        },
                        {
                            model: ChuyenKhoa,
                            as: 'chuyenKhoa',
                            attributes: ['ten_chuyen_khoa']
                        }
                    ]
                },
                {
                    model: ThanhToan,
                    as: 'thanhToan',
                    attributes: [],
                    required: false
                }
            ],
            group: ['bac_si_id', 'bacSi.id', 'bacSi->nguoiDung.id', 'bacSi->chuyenKhoa.id'],
            order: [[sequelize.literal('so_lich_kham'), 'DESC']],
            subQuery: false,
            limit: limit ? parseInt(limit) : undefined,
            raw: false
        });

        // Format data
        const formattedData = baoCaoBacSi.map(item => ({
            bac_si_id: item.bac_si_id,
            ho_ten: item.bacSi?.nguoiDung?.ho_ten || 'N/A',
            chuyen_khoa: item.bacSi?.chuyenKhoa?.ten_chuyen_khoa || 'N/A',
            so_lich_kham: parseInt(item.get('so_lich_kham')) || 0,
            so_hoan_thanh: parseInt(item.get('so_hoan_thanh')) || 0,
            so_huy: parseInt(item.get('so_huy')) || 0,
            tong_doanh_thu: parseFloat(item.get('tong_doanh_thu')) || 0
        }));

        res.json({
            success: true,
            data: formattedData
        });
    } catch (error) {
        console.error('Lỗi báo cáo theo bác sĩ:', error);
        console.error('Stack:', error.stack);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy báo cáo theo bác sĩ',
            error: error.message
        });
    }
};

// Báo cáo theo chuyên khoa
exports.baoCaoTheoChuyenKhoa = async (req, res) => {
    try {
        const { tu_ngay, den_ngay } = req.query;

        let whereCondition = {};
        if (tu_ngay && den_ngay) {
            whereCondition = {
                ngay_dat: {
                    [Op.between]: [new Date(tu_ngay), new Date(den_ngay)]
                }
            };
        }

        // Query để lấy tất cả lịch khám với thanh toán
        const datLichList = await DatLich.findAll({
            where: whereCondition,
            attributes: ['id', 'bac_si_id', 'chuyen_khoa_id'],
            include: [
                {
                    model: BacSi,
                    as: 'bacSi',
                    attributes: ['chuyen_khoa_id'],
                    include: [
                        {
                            model: ChuyenKhoa,
                            as: 'chuyenKhoa',
                            attributes: ['id', 'ten_chuyen_khoa', 'mo_ta']
                        }
                    ]
                },
                {
                    model: ThanhToan,
                    as: 'thanhToan',
                    attributes: ['benh_nhan_tra'],
                    required: false // LEFT JOIN để lấy cả lịch chưa thanh toán
                }
            ],
            raw: false
        });

        // Gộp theo chuyên khoa
        const chuyenKhoaMap = new Map();

        datLichList.forEach(item => {
            const chuyenKhoaId = item.bacSi?.chuyenKhoa?.id;
            const tenChuyenKhoa = item.bacSi?.chuyenKhoa?.ten_chuyen_khoa;
            const moTa = item.bacSi?.chuyenKhoa?.mo_ta;
            const doanhThu = parseFloat(item.thanhToan?.benh_nhan_tra || 0);

            if (chuyenKhoaId) {
                if (chuyenKhoaMap.has(chuyenKhoaId)) {
                    const existing = chuyenKhoaMap.get(chuyenKhoaId);
                    existing.so_luong_kham += 1;
                    existing.tong_doanh_thu += doanhThu;
                } else {
                    chuyenKhoaMap.set(chuyenKhoaId, {
                        chuyen_khoa_id: chuyenKhoaId,
                        ten_chuyen_khoa: tenChuyenKhoa || 'N/A',
                        mo_ta: moTa || '',
                        so_luong_kham: 1,
                        tong_doanh_thu: doanhThu
                    });
                }
            }
        });

        const formattedData = Array.from(chuyenKhoaMap.values())
            .map(item => ({
                ...item,
                tong_doanh_thu: item.tong_doanh_thu.toString()
            }));

        res.json({
            success: true,
            data: formattedData
        });
    } catch (error) {
        console.error('Lỗi báo cáo theo chuyên khoa:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy báo cáo theo chuyên khoa',
            error: error.message
        });
    }
};

// Báo cáo dịch vụ sử dụng nhiều nhất
// LƯU Ý: Chức năng này tạm thời trả về empty array vì bảng datlich không có liên kết với dichvu
// Cần thêm cột dich_vu_id vào bảng datlich hoặc tạo bảng trung gian để sử dụng chức năng này
exports.baoCaoDichVuPhoBien = async (req, res) => {
    try {
        // Tạm thời trả về danh sách dịch vụ từ bảng DichVu thay vì từ DatLich
        // vì không có liên kết giữa 2 bảng
        const { limit = 10 } = req.query;

        const dichVuList = await DichVu.findAll({
            where: {
                trang_thai: 'Hoạt động'
            },
            attributes: [
                'id',
                'ten_dich_vu',
                'gia_dich_vu',
                'mo_ta',
                [sequelize.literal('0'), 'so_lan_su_dung'] // Tạm thời set = 0
            ],
            limit: parseInt(limit),
            raw: true
        });

        res.json({
            success: true,
            data: dichVuList,
            message: 'Chức năng thống kê dịch vụ đang được phát triển'
        });
    } catch (error) {
        console.error('Lỗi báo cáo dịch vụ phổ biến:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy báo cáo dịch vụ',
            error: error.message
        });
    }
};

module.exports = exports;
