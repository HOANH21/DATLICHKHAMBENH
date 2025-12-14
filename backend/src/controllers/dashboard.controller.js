const { NguoiDung, BenhNhan, BacSi, DatLich, ThanhToan, VaiTro, sequelize } = require('../models');
const { Op } = require('sequelize');

// Dashboard - Thống kê tổng quan
exports.thongKeTongQuan = async (req, res) => {
    try {
        // Thống kê số lượng
        const [tongNguoiDung, tongBenhNhan, tongBacSi, tongLichKham, tongLichHoanThanh] = await Promise.all([
            NguoiDung.count(),
            BenhNhan.count(),
            BacSi.count(),
            DatLich.count(),
            DatLich.count({ where: { trang_thai: 'Hoàn thành' } })
        ]);

        // Doanh thu hôm nay
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        let doanhThuHomNay = 0;
        let doanhThuThang = 0;

        try {
            doanhThuHomNay = await ThanhToan.sum('benh_nhan_tra', {
                where: {
                    ngay_thanh_toan: {
                        [Op.gte]: today,
                        [Op.lt]: tomorrow
                    },
                    trang_thai: 'Đã thanh toán'
                }
            }) || 0;

            // Doanh thu tháng này
            const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
            doanhThuThang = await ThanhToan.sum('benh_nhan_tra', {
                where: {
                    ngay_thanh_toan: {
                        [Op.gte]: firstDayOfMonth
                    },
                    trang_thai: 'Đã thanh toán'
                }
            }) || 0;
        } catch (err) {
            console.warn('Không thể tính doanh thu:', err.message);
        }

        // Doanh thu năm nay
        const firstDayOfYear = new Date(today.getFullYear(), 0, 1);
        let doanhThuNam = 0;
        try {
            doanhThuNam = await ThanhToan.sum('benh_nhan_tra', {
                where: {
                    ngay_thanh_toan: {
                        [Op.gte]: firstDayOfYear
                    },
                    trang_thai: 'Đã thanh toán'
                }
            }) || 0;
        } catch (err) {
            console.warn('Không thể tính doanh thu năm:', err.message);
        }

        // Lịch khám hôm nay
        const lichKhamHomNay = await DatLich.count({
            where: {
                ngay_kham: {
                    [Op.gte]: today,
                    [Op.lt]: tomorrow
                }
            }
        });

        // Người dùng mới trong 7 ngày
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const nguoiDungMoi = await NguoiDung.count({
            where: {
                ngay_tao: {
                    [Op.gte]: sevenDaysAgo
                }
            }
        });

        res.json({
            success: true,
            data: {
                tongQuan: {
                    tongNguoiDung,
                    tongBenhNhan,
                    tongBacSi,
                    tongLichKham,
                    tongLichHoanThanh,
                    doanhThuHomNay,
                    doanhThuThang,
                    doanhThuNam,
                    lichKhamHomNay,
                    nguoiDungMoi
                }
            }
        });

    } catch (error) {
        console.error('Lỗi thống kê dashboard:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy thống kê',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// Biểu đồ doanh thu 7 ngày gần đây
exports.bieuDoDoanhThu = async (req, res) => {
    try {
        const results = [];

        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            date.setHours(0, 0, 0, 0);

            const nextDate = new Date(date);
            nextDate.setDate(nextDate.getDate() + 1);

            const doanhThu = await ThanhToan.sum('benh_nhan_tra', {
                where: {
                    ngay_thanh_toan: {
                        [Op.gte]: date,
                        [Op.lt]: nextDate
                    },
                    trang_thai: 'Đã thanh toán'
                }
            }) || 0;

            results.push({
                ngay: date.toISOString().split('T')[0],
                doanh_thu: doanhThu
            });
        }

        res.json({
            success: true,
            data: results
        });

    } catch (error) {
        console.error('Lỗi biểu đồ doanh thu:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy biểu đồ'
        });
    }
};

// Hoạt động gần đây
exports.hoatDongGanDay = async (req, res) => {
    try {
        const { limit = 5 } = req.query;

        console.log('🔍 Fetching recent activities, limit:', limit);

        // Lấy lịch khám mới nhất
        const lichKham = await DatLich.findAll({
            limit: parseInt(limit),
            order: [['ngay_dat', 'DESC']],
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten']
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
                }
            ]
        });

        console.log('📊 Found appointments:', lichKham.length);
        if (lichKham.length > 0) {
            console.log('First appointment:', {
                id: lichKham[0].id,
                ma_dat_lich: lichKham[0].ma_dat_lich,
                trang_thai: lichKham[0].trang_thai,
                ngay_dat: lichKham[0].ngay_dat
            });
        }

        const activities = lichKham.map(item => {
            const tenBenhNhan = item.benhNhan?.nguoiDung?.ho_ten || 'Không xác định';
            const tenBacSi = item.bacSi?.nguoiDung?.ho_ten || 'Không xác định';

            let title = '';
            let type = '';

            if (item.trang_thai === 'Chờ xác nhận') {
                title = 'Đặt lịch khám mới';
                type = 'new';
            } else if (item.trang_thai === 'Đã xác nhận') {
                title = 'Xác nhận lịch khám';
                type = 'confirmed';
            } else if (item.trang_thai === 'Hoàn thành') {
                title = 'Hoàn thành lịch khám';
                type = 'completed';
            } else if (item.trang_thai === 'Đã hủy') {
                title = 'Hủy lịch khám';
                type = 'cancelled';
            }

            return {
                id: item.id,
                title,
                desc: `${tenBenhNhan} - ${tenBacSi}`,
                time: getTimeAgo(item.ngay_dat),
                type,
                created_at: item.ngay_dat
            };
        });

        console.log('✅ Returning activities:', activities.length);

        res.json({
            success: true,
            data: activities
        });

    } catch (error) {
        console.error('Lỗi hoạt động gần đây:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy hoạt động'
        });
    }
};

// Helper function: Tính thời gian đã qua
function getTimeAgo(date) {
    const now = new Date();
    const past = new Date(date);
    const diffMs = now - past;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Vừa xong';
    if (diffMins < 60) return `${diffMins} phút trước`;
    if (diffHours < 24) return `${diffHours} giờ trước`;
    if (diffDays < 7) return `${diffDays} ngày trước`;
    return past.toLocaleDateString('vi-VN');
}
