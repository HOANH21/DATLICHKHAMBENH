const { DatLich, BenhNhan, BacSi, ChuyenKhoa, LichLamViec, NguoiDung } = require('../models');
const { Op } = require('sequelize');
const Jimp = require('jimp');
const jsQR = require('jsqr');
const fs = require('fs');

/**
 * Controller xử lý check-in bằng QR code cho lễ tân
 */

/**
 * Xác thực QR Code và lấy thông tin lịch khám
 * POST /api/checkin/verify-qr
 */
exports.verifyQRCode = async (req, res) => {
    try {
        console.log('🔵 === VERIFY QR REQUEST ===');
        console.log('📦 Body:', req.body);

        const { qrData } = req.body;

        if (!qrData) {
            console.log('❌ Thiếu qrData');
            return res.status(400).json({
                success: false,
                message: 'Thiếu dữ liệu QR code'
            });
        }

        // Parse QR data
        let parsedData;
        try {
            parsedData = typeof qrData === 'string' ? JSON.parse(qrData) : qrData;
            console.log('✅ Parse OK:', parsedData);
        } catch (error) {
            console.log('❌ Parse FAIL:', error.message);
            return res.status(400).json({
                success: false,
                message: 'Dữ liệu QR code không hợp lệ'
            });
        }

        const { ma_dat_lich, benh_nhan_id } = parsedData;

        // HỖ TRỢ CẢ SNAKE_CASE VÀ CAMELCASE (do QR email dùng camelCase)
        const maDatLich = ma_dat_lich || parsedData.maDatLich;
        const benhNhanId = benh_nhan_id || parsedData.benhNhanId;
        const lichKhamId = parsedData.id; // ID của lịch khám (từ QR email)

        console.log('🔍 Dữ liệu tìm kiếm:', { maDatLich, benhNhanId, lichKhamId });

        // Tạo điều kiện tìm kiếm linh hoạt
        let whereCondition = {
            trang_thai: {
                [Op.in]: ['Đã xác nhận', 'Đã đến']
            }
        };

        // Ưu tiên tìm theo ma_dat_lich, nếu không có thì dùng ID lịch khám
        if (maDatLich) {
            whereCondition.ma_dat_lich = maDatLich;
            if (benhNhanId) {
                whereCondition.benh_nhan_id = benhNhanId;
            }
        } else if (lichKhamId) {
            whereCondition.id = lichKhamId;
        } else {
            return res.status(400).json({
                success: false,
                message: 'QR code thiếu thông tin mã đặt lịch hoặc ID lịch khám'
            });
        }

        // Tìm lịch khám
        const lichKham = await DatLich.findOne({ where: whereCondition });

        console.log('📋 Kết quả:', lichKham ? 'Tìm thấy' : 'KHÔNG tìm thấy');

        if (!lichKham) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy lịch khám hoặc lịch khám chưa được xác nhận',
                code: 'APPOINTMENT_NOT_FOUND'
            });
        }

        // ƯU TIÊN LẤY THÔNG TIN: QR Code → datlich → NguoiDung (LUÔN QUERY DATABASE)
        let benhNhanInfo = {
            id: lichKham.benh_nhan_id,
            ho_ten: parsedData.hoTenBenhNhan || lichKham.benh_nhan_ho_ten || 'Chưa có thông tin',
            so_dien_thoai: lichKham.benh_nhan_so_dien_thoai || 'Chưa có',
            ngay_sinh: lichKham.benh_nhan_ngay_sinh || null,
            gioi_tinh: lichKham.benh_nhan_gioi_tinh || null,
            dia_chi: lichKham.benh_nhan_dia_chi || null
        };

        console.log('📦 Data từ QR:', {
            hoTenBenhNhan: parsedData.hoTenBenhNhan,
            bacSi: parsedData.bacSi
        });
        console.log('📋 Data từ datlich:', {
            benh_nhan_ho_ten: lichKham.benh_nhan_ho_ten,
            benh_nhan_so_dien_thoai: lichKham.benh_nhan_so_dien_thoai
        });

        // ✅ LUÔN QUERY NguoiDung để lấy thông tin đầy đủ (đặc biệt cho khám xin việc)
        if (lichKham.benh_nhan_id) {
            console.log('🔍 Query database để lấy thông tin bệnh nhân...');
            try {
                const benhNhan = await BenhNhan.findByPk(lichKham.benh_nhan_id);
                if (benhNhan && benhNhan.nguoi_dung_id) {
                    const nguoiDung = await NguoiDung.findByPk(benhNhan.nguoi_dung_id);
                    if (nguoiDung) {
                        // ✅ Override với dữ liệu từ database nếu DatLich không có
                        if (!lichKham.benh_nhan_ho_ten) {
                            benhNhanInfo.ho_ten = nguoiDung.ho_ten || 'Chưa có thông tin';
                        }
                        if (!lichKham.benh_nhan_so_dien_thoai) {
                            benhNhanInfo.so_dien_thoai = nguoiDung.so_dien_thoai || 'Chưa có';
                        }
                        benhNhanInfo.ngay_sinh = benhNhanInfo.ngay_sinh || nguoiDung.ngay_sinh;
                        benhNhanInfo.gioi_tinh = benhNhanInfo.gioi_tinh || nguoiDung.gioi_tinh;
                        benhNhanInfo.dia_chi = benhNhanInfo.dia_chi || nguoiDung.dia_chi;

                        console.log('✅ Đã lấy thông tin từ NguoiDung:', {
                            ho_ten: nguoiDung.ho_ten,
                            so_dien_thoai: nguoiDung.so_dien_thoai
                        });
                    }
                }
            } catch (bnError) {
                console.warn('⚠️ Lỗi query database:', bnError.message);
            }
        }

        console.log('✅ Kết quả cuối cùng:', {
            ho_ten: benhNhanInfo.ho_ten,
            so_dien_thoai: benhNhanInfo.so_dien_thoai
        });

        // Lấy thông tin bác sĩ (QUERY TRỰC TIẾP)
        let bacSiInfo = {
            id: null,
            ho_ten: parsedData.bacSi || 'Chưa có thông tin',
            chuyen_khoa: 'Chưa có'
        };

        if (lichKham.bac_si_id) {
            try {
                const bacSi = await BacSi.findByPk(lichKham.bac_si_id);
                console.log('👨‍⚕️ BacSi raw data:', bacSi ? JSON.stringify(bacSi.toJSON()) : 'NULL');

                if (bacSi) {
                    bacSiInfo.id = bacSi.id;

                    // Query NguoiDung để lấy tên bác sĩ (vì BacSi không có trường ho_ten)
                    if (bacSi.nguoi_dung_id) {
                        try {
                            const nguoiDungBacSi = await NguoiDung.findByPk(bacSi.nguoi_dung_id);
                            if (nguoiDungBacSi) {
                                bacSiInfo.ho_ten = nguoiDungBacSi.ho_ten || parsedData.bacSi || 'Chưa có thông tin';
                            }
                        } catch (ndError) {
                            console.warn('⚠️ Không query được NguoiDung bác sĩ:', ndError.message);
                        }
                    }

                    // Query chuyên khoa riêng nếu có
                    if (bacSi.chuyen_khoa_id) {
                        try {
                            const chuyenKhoa = await ChuyenKhoa.findByPk(bacSi.chuyen_khoa_id);
                            if (chuyenKhoa) {
                                bacSiInfo.chuyen_khoa = chuyenKhoa.ten_chuyen_khoa || 'Chưa có';
                            }
                        } catch (ckError) {
                            console.warn('⚠️ Không query được chuyên khoa:', ckError.message);
                        }
                    }

                    console.log('✅ BacSi final info:', bacSiInfo);
                }
            } catch (bacSiError) {
                console.error('⚠️ Lỗi query bác sĩ:', bacSiError.message);
                // Fallback: dùng tên từ QR nếu có
                if (parsedData.bacSi) {
                    bacSiInfo.ho_ten = parsedData.bacSi;
                }
            }
        }        // Kiểm tra lịch khám đã quá hạn chưa
        const ngayKhamDate = new Date(lichKham.ngay_kham);
        ngayKhamDate.setHours(0, 0, 0, 0); // Set về 00:00:00

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        console.log('📅 So sánh ngày:', {
            ngay_kham_raw: lichKham.ngay_kham,
            ngayKhamDate: ngayKhamDate.toISOString(),
            today: today.toISOString(),
            ngayKhamTime: ngayKhamDate.getTime(),
            todayTime: today.getTime()
        });

        if (ngayKhamDate < today) {
            return res.status(400).json({
                success: false,
                message: 'Lịch khám đã quá hạn',
                code: 'APPOINTMENT_EXPIRED'
            });
        }

        // Kiểm tra có phải ngày hôm nay không
        const isToday = ngayKhamDate.getTime() === today.getTime();

        return res.json({
            success: true,
            message: 'Xác thực QR code thành công',
            data: {
                lich_kham: {
                    id: lichKham.id,
                    ma_dat_lich: lichKham.ma_dat_lich,
                    ngay_kham: lichKham.ngay_kham,
                    gio_kham: lichKham.gio_kham,
                    trang_thai: lichKham.trang_thai,
                    ly_do_kham: lichKham.ly_do_kham,
                    loai_dich_vu: lichKham.loai_dich_vu || lichKham.loai_lich_kham,
                    ghi_chu: lichKham.ghi_chu,
                    thoi_gian_dat: lichKham.ngay_dat || lichKham.createdAt
                },
                benh_nhan: benhNhanInfo,
                bac_si: bacSiInfo,
                is_today: isToday,
                can_checkin: isToday && lichKham.trang_thai === 'Đã xác nhận'
            }
        });

    } catch (error) {
        console.error('❌ Lỗi verify QR code:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server khi xác thực QR code',
            error: error.message
        });
    }
};

/**
 * Check-in cho bệnh nhân
 * POST /api/checkin/confirm
 */
exports.confirmCheckIn = async (req, res) => {
    try {
        const { ma_dat_lich, benh_nhan_id, ghi_chu_le_tan } = req.body;
        const le_tan_id = req.user?.id; // Lấy từ middleware auth

        if (!ma_dat_lich || !benh_nhan_id) {
            return res.status(400).json({
                success: false,
                message: 'Thiếu thông tin mã đặt lịch hoặc bệnh nhân'
            });
        }

        // Tìm lịch khám
        const lichKham = await DatLich.findOne({
            where: {
                ma_dat_lich: ma_dat_lich,
                benh_nhan_id: benh_nhan_id,
                trang_thai: 'Đã xác nhận'
            }
        });

        if (!lichKham) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy lịch khám hoặc lịch khám không ở trạng thái có thể check-in'
            });
        }

        // Kiểm tra ngày khám phải là hôm nay
        const ngayKhamDate = new Date(lichKham.ngay_kham);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        ngayKhamDate.setHours(0, 0, 0, 0);

        if (ngayKhamDate.getTime() !== today.getTime()) {
            return res.status(400).json({
                success: false,
                message: 'Chỉ có thể check-in vào đúng ngày khám'
            });
        }

        // Cập nhật trạng thái sang "Đã đến"
        lichKham.trang_thai = 'Đã đến';
        lichKham.thoi_gian_check_in = new Date();

        if (ghi_chu_le_tan) {
            lichKham.ghi_chu = lichKham.ghi_chu
                ? `${lichKham.ghi_chu}\n[Lễ tân - ${new Date().toLocaleString('vi-VN')}]: ${ghi_chu_le_tan}`
                : `[Lễ tân - ${new Date().toLocaleString('vi-VN')}]: ${ghi_chu_le_tan}`;
        }

        await lichKham.save();

        // Lấy thông tin đầy đủ sau khi update
        const lichKhamUpdated = await DatLich.findByPk(lichKham.id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    attributes: ['id', 'ho_ten', 'so_dien_thoai', 'ngay_sinh', 'gioi_tinh']
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    attributes: ['id', 'ho_ten'],
                    include: [{
                        model: ChuyenKhoa,
                        as: 'chuyenKhoa',
                        attributes: ['ten_chuyen_khoa']
                    }]
                }
            ]
        });

        return res.json({
            success: true,
            message: 'Check-in thành công! Bệnh nhân đã đến',
            data: lichKhamUpdated
        });

    } catch (error) {
        console.error('❌ Lỗi check-in:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server khi check-in',
            error: error.message
        });
    }
};

/**
 * Lấy lịch sử check-in trong ngày
 * GET /api/checkin/history
 */
exports.getCheckInHistory = async (req, res) => {
    try {
        const { ngay } = req.query;

        const today = ngay ? new Date(ngay) : new Date();
        today.setHours(0, 0, 0, 0);

        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const danhSach = await DatLich.findAll({
            where: {
                trang_thai: 'Đã đến',
                thoi_gian_check_in: {
                    [Op.gte]: today,
                    [Op.lt]: tomorrow
                }
            },
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    attributes: ['id', 'ho_ten', 'so_dien_thoai', 'ngay_sinh']
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    attributes: ['id', 'ho_ten'],
                    include: [{
                        model: ChuyenKhoa,
                        as: 'chuyenKhoa',
                        attributes: ['ten_chuyen_khoa']
                    }]
                }
            ],
            order: [['thoi_gian_check_in', 'DESC']]
        });

        return res.json({
            success: true,
            message: 'Lấy lịch sử check-in thành công',
            data: {
                ngay: today,
                tong_check_in: danhSach.length,
                danh_sach: danhSach
            }
        });

    } catch (error) {
        console.error('❌ Lỗi lấy lịch sử check-in:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy lịch sử',
            error: error.message
        });
    }
};

/**
 * Xác thực QR Code từ ảnh upload
 * POST /api/checkin/verify-qr-image
 */
exports.verifyQRFromImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Không tìm thấy file ảnh'
            });
        }

        console.log('📸 Đọc QR từ ảnh:', req.file.filename);
        console.log('📂 Đường dẫn file:', req.file.path);

        // Kiểm tra file tồn tại
        if (!fs.existsSync(req.file.path)) {
            console.error('❌ File không tồn tại:', req.file.path);
            return res.status(400).json({
                success: false,
                message: 'File không tồn tại'
            });
        }

        // Đọc ảnh bằng Jimp
        console.log('🔄 Bắt đầu đọc ảnh...');
        const image = await Jimp.read(req.file.path);
        console.log('✅ Đã đọc ảnh, kích thước:', image.bitmap.width, 'x', image.bitmap.height);

        const imageData = {
            data: new Uint8ClampedArray(image.bitmap.data),
            width: image.bitmap.width,
            height: image.bitmap.height
        };

        // Quét QR code
        console.log('🔍 Đang quét QR code...');
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        // Xóa file tạm
        fs.unlinkSync(req.file.path);
        console.log('🗑️ Đã xóa file tạm');

        if (!code) {
            return res.status(400).json({
                success: false,
                message: 'Không tìm thấy mã QR trong ảnh'
            });
        }

        console.log('✅ QR Data:', code.data);

        // Gọi lại hàm verifyQRCode với dữ liệu đã đọc
        req.body.qrData = code.data;
        return exports.verifyQRCode(req, res);

    } catch (error) {
        console.error('❌ Lỗi đọc QR từ ảnh:', error);

        // Xóa file nếu có lỗi
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

        return res.status(500).json({
            success: false,
            message: 'Lỗi khi đọc QR từ ảnh',
            error: error.message
        });
    }
};
