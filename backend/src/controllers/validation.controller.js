const { NgayNghi, LichLamViec, DatLich, BacSi, NguoiDung } = require('../models');
const { Op } = require('sequelize');

/**
 * API kiểm tra ngày khám có hợp lệ không (ngày nghỉ, lễ)
 * GET /api/validation/check-ngay-kham?ngay=2025-11-10
 */
exports.checkNgayKham = async (req, res) => {
    try {
        const { ngay } = req.query;

        if (!ngay) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp ngày cần kiểm tra'
            });
        }

        // Kiểm tra ngày trong quá khứ
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const selectedDate = new Date(ngay + 'T00:00:00'); // Local timezone
        selectedDate.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            return res.json({
                success: false,
                valid: false,
                message: 'Không thể đặt lịch cho ngày trong quá khứ'
            });
        }

        // ✨ TÍNH TOÁN REALTIME: Kiểm tra weekend (KHÔNG cần lưu DB)
        const dayOfWeek = selectedDate.getDay(); // 0 = Chủ nhật, 6 = Thứ 7
        if (dayOfWeek === 0) {
            return res.json({
                success: false,
                valid: false,
                message: 'Chủ nhật - Bệnh viện nghỉ',
                data: {
                    loai: 'Nghỉ cuối tuần',
                    ten_ngay_le: 'Chủ nhật'
                }
            });
        }
        if (dayOfWeek === 6) {
            return res.json({
                success: false,
                valid: false,
                message: 'Thứ 7 - Bệnh viện nghỉ',
                data: {
                    loai: 'Nghỉ cuối tuần',
                    ten_ngay_le: 'Thứ 7'
                }
            });
        }

        // Kiểm tra ngày LỄ (chỉ lưu ngày lễ vào DB, không lưu weekend)
        const ngayNghi = await NgayNghi.findOne({
            where: { ngay_nghi: ngay }
        });

        if (ngayNghi) {
            return res.json({
                success: false,
                valid: false,
                message: `${ngayNghi.ten_ngay_le} - Bệnh viện nghỉ`,
                data: {
                    loai: ngayNghi.loai,
                    ten_ngay_le: ngayNghi.ten_ngay_le
                }
            });
        }

        // Ngày hợp lệ
        res.json({
            success: true,
            valid: true,
            message: 'Ngày khám hợp lệ'
        });

    } catch (error) {
        console.error('Lỗi check ngày khám:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server'
        });
    }
};

/**
 * API kiểm tra bác sĩ có làm việc vào ngày/giờ này không
 * GET /api/validation/check-bac-si-lam-viec?bac_si_id=1&ngay=2025-11-10&gio=10:00
 */
exports.checkBacSiLamViec = async (req, res) => {
    try {
        const { bac_si_id, ngay, gio } = req.query;

        if (!bac_si_id || !ngay) {
            return res.status(400).json({
                success: false,
                valid: false,
                message: 'Vui lòng cung cấp bác sĩ và ngày cần kiểm tra'
            });
        }

        // Lấy thông tin bác sĩ
        const bacSi = await BacSi.findByPk(bac_si_id, {
            include: [{
                model: NguoiDung,
                as: 'nguoiDung',
                attributes: ['ho_ten']
            }]
        });

        if (!bacSi) {
            return res.json({
                success: false,
                valid: false,
                message: 'Không tìm thấy bác sĩ'
            });
        }

        // Kiểm tra ngày trong tuần (thứ 2-6)
        const selectedDate = new Date(ngay);
        const dayOfWeek = selectedDate.getDay(); // 0 = CN, 6 = T7

        if (dayOfWeek === 0 || dayOfWeek === 6) {
            const dayName = dayOfWeek === 0 ? 'Chủ nhật' : 'Thứ 7';
            return res.json({
                success: true,
                valid: false,
                message: `Bác sĩ không làm việc vào ${dayName}. Vui lòng chọn ngày khác (Thứ 2-6)`,
                suggest: 'Chọn ngày từ thứ 2 đến thứ 6'
            });
        }

        // Kiểm tra lịch làm việc (nếu có bảng lich_lam_viec)
        let lichLamViec = null;
        try {
            lichLamViec = await LichLamViec.findOne({
                where: {
                    bac_si_id,
                    ngay_lam_viec: ngay,
                    trang_thai: 'Đang làm việc'
                }
            });
        } catch (error) {
            console.log('⚠️ Bảng lich_lam_viec chưa có data, sử dụng mặc định thứ 2-6');
        }

        // Nếu không có lịch làm việc cụ thể, mặc định thứ 2-6 là làm việc 8h-17h
        if (!lichLamViec) {
            lichLamViec = {
                ca_lam_viec: 'Cả ngày',
                gio_bat_dau: '08:00:00',
                gio_ket_thuc: '17:00:00'
            };
        }

        // Kiểm tra giờ khám (nếu có)
        if (gio) {
            const gioKhamTime = new Date(`2000-01-01 ${gio}`);
            const gioBatDau = new Date(`2000-01-01 ${lichLamViec.gio_bat_dau || '08:00:00'}`);
            const gioKetThuc = new Date(`2000-01-01 ${lichLamViec.gio_ket_thuc || '17:00:00'}`);

            if (gioKhamTime < gioBatDau || gioKhamTime > gioKetThuc) {
                const batDau = (lichLamViec.gio_bat_dau || '08:00:00').substring(0, 5);
                const ketThuc = (lichLamViec.gio_ket_thuc || '17:00:00').substring(0, 5);

                return res.json({
                    success: true,
                    valid: false,
                    message: `Bác sĩ chỉ làm việc từ ${batDau} đến ${ketThuc}`,
                    data: {
                        ca_lam_viec: lichLamViec.ca_lam_viec,
                        gio_bat_dau: batDau,
                        gio_ket_thuc: ketThuc
                    }
                });
            }
        }

        // Kiểm tra số lượng đã đặt (tối đa 3 bệnh nhân/khung giờ)
        if (gio) {
            const MAX_BENH_NHAN = 3;
            try {
                const soLichDaDat = await DatLich.count({
                    where: {
                        bac_si_id,
                        ngay_kham: ngay,
                        gio_kham: gio,
                        trang_thai: {
                            [Op.notIn]: ['Đã hủy', 'Không đến']
                        }
                    }
                });

                if (soLichDaDat >= MAX_BENH_NHAN) {
                    return res.json({
                        success: true,
                        valid: false,
                        message: `Khung giờ ${gio} đã đầy (${soLichDaDat}/${MAX_BENH_NHAN} bệnh nhân)`,
                        suggest: 'Vui lòng chọn giờ khác'
                    });
                }
            } catch (error) {
                console.log('⚠️ Không thể kiểm tra số lượng đặt lịch:', error.message);
            }
        }

        // Bác sĩ có thể làm việc
        res.json({
            success: true,
            valid: true,
            message: lichLamViec ? 'Bác sĩ làm việc vào ngày này' : 'Bác sĩ làm việc vào ngày này (mặc định thứ 2-6)',
            data: {
                ca_lam_viec: lichLamViec.ca_lam_viec || 'Cả ngày',
                gio_bat_dau: (lichLamViec.gio_bat_dau || '08:00:00').substring(0, 5),
                gio_ket_thuc: (lichLamViec.gio_ket_thuc || '17:00:00').substring(0, 5),
                bac_si: bacSi.nguoiDung?.ho_ten || 'Bác sĩ'
            }
        });

    } catch (error) {
        console.error('Lỗi check bác sĩ làm việc:', error);
        res.status(500).json({
            success: false,
            valid: false,
            message: 'Lỗi server khi kiểm tra lịch làm việc'
        });
    }
};

/**
 * API lấy danh sách bác sĩ làm việc vào ngày cụ thể
 * GET /api/validation/bac-si-lam-viec?ngay=2025-11-10&chuyen_khoa_id=1
 */
exports.layBacSiLamViec = async (req, res) => {
    try {
        const { ngay, chuyen_khoa_id } = req.query;

        if (!ngay) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp ngày cần kiểm tra'
            });
        }

        // Lấy danh sách bác sĩ có lịch làm việc vào ngày này
        const lichLamViecList = await LichLamViec.findAll({
            where: {
                ngay_lam_viec: ngay,
                trang_thai: 'Đang làm việc'
            },
            include: [{
                model: BacSi,
                as: 'bacSi',
                where: chuyen_khoa_id ? { chuyen_khoa_id } : {},
                include: [{
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['ho_ten', 'avatar']
                }]
            }]
        });

        const bacSiList = lichLamViecList.map(lich => ({
            id: lich.bacSi.id,
            ho_ten: lich.bacSi.nguoiDung?.ho_ten,
            avatar: lich.bacSi.nguoiDung?.avatar,
            hoc_vi: lich.bacSi.hoc_vi,
            ca_lam_viec: lich.ca_lam_viec,
            gio_bat_dau: lich.gio_bat_dau,
            gio_ket_thuc: lich.gio_ket_thuc
        }));

        res.json({
            success: true,
            data: bacSiList,
            message: `Tìm thấy ${bacSiList.length} bác sĩ làm việc vào ngày này`
        });

    } catch (error) {
        console.error('Lỗi lấy bác sĩ làm việc:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server'
        });
    }
};

/**
 * API lấy danh sách ngày nghỉ trong khoảng thời gian
 * GET /api/validation/ngay-nghi?tu_ngay=2025-11-01&den_ngay=2025-11-30
 */
exports.layDanhSachNgayNghi = async (req, res) => {
    try {
        let { tu_ngay, den_ngay } = req.query;

        // Default: Từ hôm nay đến 3 tháng sau
        if (!tu_ngay) {
            const today = new Date();
            tu_ngay = today.toISOString().split('T')[0];
        }

        if (!den_ngay) {
            const threeMonthsLater = new Date();
            threeMonthsLater.setMonth(threeMonthsLater.getMonth() + 3);
            den_ngay = threeMonthsLater.toISOString().split('T')[0];
        }

        const whereClause = {
            ngay_nghi: {
                [Op.between]: [tu_ngay, den_ngay]
            }
        };

        const ngayNghiList = await NgayNghi.findAll({
            where: whereClause,
            order: [['ngay_nghi', 'ASC']],
            attributes: ['ngay_nghi', 'ten_ngay_le', 'loai']
        });

        res.json({
            success: true,
            count: ngayNghiList.length,
            data: ngayNghiList,
            message: `Tìm thấy ${ngayNghiList.length} ngày nghỉ`
        });

    } catch (error) {
        console.error('Lỗi lấy danh sách ngày nghỉ:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server'
        });
    }
};

/**
 * API kiểm tra tất cả validation một lần
 * POST /api/validation/check-all
 */
exports.checkAllValidation = async (req, res) => {
    try {
        const { bac_si_id, ngay_kham, gio_kham } = req.body;

        const errors = [];
        const warnings = [];

        // 1. Kiểm tra ngày trong quá khứ
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const selectedDate = new Date(ngay_kham);
        selectedDate.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            errors.push('Không thể đặt lịch cho ngày trong quá khứ');
        }

        // 2. Kiểm tra ngày nghỉ/lễ
        const ngayNghi = await NgayNghi.findOne({
            where: { ngay_nghi: ngay_kham }
        });

        if (ngayNghi) {
            errors.push(`${ngayNghi.ten_ngay_le} - Bệnh viện nghỉ`);
        }

        // 3. Kiểm tra lịch làm việc bác sĩ
        if (bac_si_id) {
            const lichLamViec = await LichLamViec.findOne({
                where: {
                    bac_si_id,
                    ngay_lam_viec: ngay_kham,
                    trang_thai: 'Đang làm việc'
                }
            });

            if (!lichLamViec) {
                errors.push('Bác sĩ không làm việc vào ngày này');
            } else if (gio_kham) {
                // 4. Kiểm tra giờ khám
                const gioKhamTime = new Date(`2000-01-01 ${gio_kham}`);
                const gioBatDau = new Date(`2000-01-01 ${lichLamViec.gio_bat_dau}`);
                const gioKetThuc = new Date(`2000-01-01 ${lichLamViec.gio_ket_thuc}`);

                if (gioKhamTime < gioBatDau || gioKhamTime > gioKetThuc) {
                    errors.push(`Bác sĩ chỉ làm việc từ ${lichLamViec.gio_bat_dau.substring(0, 5)} đến ${lichLamViec.gio_ket_thuc.substring(0, 5)}`);
                }

                // 5. Kiểm tra số lượng đã đặt
                const MAX_BENH_NHAN = 3;
                const soLichDaDat = await DatLich.count({
                    where: {
                        bac_si_id,
                        ngay_kham,
                        gio_kham,
                        trang_thai: {
                            [Op.notIn]: ['Đã hủy', 'Không đến']
                        }
                    }
                });

                if (soLichDaDat >= MAX_BENH_NHAN) {
                    errors.push(`Khung giờ ${gio_kham} đã đầy (${soLichDaDat}/${MAX_BENH_NHAN} bệnh nhân)`);
                } else if (soLichDaDat >= 2) {
                    warnings.push(`Khung giờ ${gio_kham} sắp đầy (${soLichDaDat}/${MAX_BENH_NHAN} bệnh nhân)`);
                }
            }
        }

        // Trả kết quả
        if (errors.length > 0) {
            return res.json({
                success: false,
                valid: false,
                errors,
                warnings,
                message: errors[0] // Lỗi đầu tiên
            });
        }

        res.json({
            success: true,
            valid: true,
            errors: [],
            warnings,
            message: warnings.length > 0 ? warnings[0] : 'Tất cả validation đều hợp lệ'
        });

    } catch (error) {
        console.error('Lỗi check all validation:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server'
        });
    }
};
