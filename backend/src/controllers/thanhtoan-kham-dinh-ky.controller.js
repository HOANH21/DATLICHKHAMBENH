const { KhamDinhKy, GoiKhamDinhKy, BenhNhan, NguoiDung, ThanhToan } = require('../models');
const vnpayService = require('../services/vnpay.service');
const { Op } = require('sequelize');
const sequelize = require('../config/db');

// ========== TẠO THANH TOÁN VNPAY CHO KHÁM ĐỊNH KỲ ==========
exports.taoThanhToanKhamDinhKy = async (req, res) => {
    try {
        console.log('🔵 START taoThanhToanKhamDinhKy - req.body:', req.body);
        const { kham_dinh_ky_id, dat_lich_id } = req.body; // ✅ Nhận thêm dat_lich_id
        const nguoiDungId = req.nguoiDung?.id;
        console.log('🔵 nguoiDungId:', nguoiDungId, 'kham_dinh_ky_id:', kham_dinh_ky_id);

        if (!nguoiDungId) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        // Tìm đăng ký khám định kỳ
        const khamDinhKy = await KhamDinhKy.findOne({
            where: { id: kham_dinh_ky_id },
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    required: true,
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        where: { id: nguoiDungId }
                    }]
                },
                {
                    model: GoiKhamDinhKy,
                    as: 'goiKham',
                    required: false
                }
            ]
        });

        if (!khamDinhKy) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy đăng ký khám định kỳ'
            });
        }

        // Kiểm tra đã thanh toán chưa
        const thanhToanCu = await ThanhToan.findOne({
            where: {
                kham_dinh_ky_id,
                trang_thai: 'Đã thanh toán'
            }
        });

        if (thanhToanCu) {
            return res.status(400).json({
                success: false,
                message: 'Chương trình khám định kỳ này đã được thanh toán'
            });
        }

        // Tính số tiền cần thanh toán theo chu kỳ
        let soTien = 0;
        let moTa = '';
        const chuKy = khamDinhKy.chu_ky;

        // Ưu tiên 1: Nếu có gia_goi trực tiếp
        if (khamDinhKy.gia_goi) {
            soTien = parseFloat(khamDinhKy.gia_goi);
            moTa = `Thanh toán gói khám định kỳ: ${khamDinhKy.loai_kham_dinh_ky} - Chu kỳ ${chuKy} tháng`;
        }
        // Ưu tiên 2: Nếu có liên kết với goi_kham_dinh_ky
        else if (khamDinhKy.goiKham) {
            if (chuKy === 1 && khamDinhKy.goiKham.gia_goi_1_thang) {
                soTien = parseFloat(khamDinhKy.goiKham.gia_goi_1_thang);
            } else if (chuKy === 3 && khamDinhKy.goiKham.gia_goi_3_thang) {
                soTien = parseFloat(khamDinhKy.goiKham.gia_goi_3_thang);
            } else if (chuKy === 6 && khamDinhKy.goiKham.gia_goi_6_thang) {
                soTien = parseFloat(khamDinhKy.goiKham.gia_goi_6_thang);
            } else if (chuKy === 12 && khamDinhKy.goiKham.gia_goi_12_thang) {
                soTien = parseFloat(khamDinhKy.goiKham.gia_goi_12_thang);
            } else {
                soTien = parseFloat(khamDinhKy.goiKham.gia_goi || 0);
            }
            moTa = `Thanh toán ${khamDinhKy.goiKham.ten_goi} - Chu kỳ ${chuKy} tháng`;
        }
        // Ưu tiên 3: Tính giá mặc định theo chu kỳ (fallback)
        else {
            // Giá mặc định theo chu kỳ
            const giaMacDinh = {
                1: 250000,   // 250k/tháng
                3: 700000,   // 700k/3 tháng (tiết kiệm 7%)
                6: 1350000,  // 1.35M/6 tháng (tiết kiệm 10%)
                12: 2500000  // 2.5M/12 tháng (tiết kiệm 17%)
            };

            soTien = giaMacDinh[chuKy] || 250000;
            moTa = `Thanh toán gói khám định kỳ: ${khamDinhKy.loai_kham_dinh_ky} - Chu kỳ ${chuKy} tháng`;
        }

        if (soTien <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Giá gói khám không hợp lệ'
            });
        }

        // Tạo mã thanh toán duy nhất
        const { taoMaThanhToan } = require('../utils/generateCode');
        const ma_thanh_toan = taoMaThanhToan();

        // Tạo bản ghi thanh toán
        const thanhToan = await ThanhToan.create({
            ma_thanh_toan,
            dat_lich_id: dat_lich_id || null, // ✅ Lưu dat_lich_id nếu có
            benh_nhan_id: khamDinhKy.benh_nhan_id,
            kham_dinh_ky_id: kham_dinh_ky_id,
            loai_dich_vu: 'Khám định kỳ',
            loai_thanh_toan: 'Online',
            tong_tien: soTien,
            so_tien: soTien,
            benh_nhan_tra: soTien, // ✅ Bệnh nhân phải trả toàn bộ
            tien_kham: soTien,
            tien_thuoc: 0,
            tien_dich_vu: 0,
            giam_gia: 0,
            bao_hiem_chi_tra: 0,
            phuong_thuc_thanh_toan: 'VNPay',
            trang_thai: 'Chưa thanh toán',
            mo_ta: moTa,
            payment_gateway: 'VNPay',
            nguoi_thu: null, // Sẽ cập nhật sau khi thanh toán
            ghi_chu: `Thanh toán online cho chương trình khám định kỳ #${kham_dinh_ky_id}`
        });

        // ✅ Force flush to DB để tránh race condition với callback
        await thanhToan.reload();

        // ⏰ Đợi 1 giây để đảm bảo DB đã commit hoàn toàn
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log('✅ Payment created with ID:', thanhToan.id);

        // Tạo URL thanh toán VNPay
        const ipAddr = req.headers['x-forwarded-for'] ||
            req.connection.remoteAddress ||
            req.socket.remoteAddress ||
            '127.0.0.1';

        // ✅ Chỉ định returnUrl riêng cho khám định kỳ
        const vnpayUrl = vnpayService.createPaymentUrl({
            orderId: `KDK${thanhToan.id}`,
            amount: soTien,
            orderInfo: moTa,
            orderType: 'kham-dinh-ky',
            ipAddr: ipAddr,
            locale: 'vn',
            returnUrl: 'http://localhost:5000/api/kham-dinh-ky/vnpay-callback' // ✅ Route riêng cho khám định kỳ
        });

        return res.status(200).json({
            success: true,
            message: 'Tạo thanh toán thành công',
            data: {
                thanh_toan_id: thanhToan.id,
                payment_url: vnpayUrl,
                so_tien: soTien,
                mo_ta: moTa
            }
        });

    } catch (error) {
        console.error('❌ Lỗi tạo thanh toán khám định kỳ:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// ========== XỬ LÝ CALLBACK VNPAY CHO KHÁM ĐỊNH KỲ ==========
exports.vnpayCallbackKhamDinhKy = async (req, res) => {
    try {
        const vnpayParams = req.query;
        console.log('🔔 VNPay callback received:', vnpayParams.vnp_TxnRef);

        // Mock payment cho môi trường dev (detect qua mock_hash prefix)
        const isMockPayment = vnpayParams.vnp_SecureHash && vnpayParams.vnp_SecureHash.toString().startsWith('mock_hash');
        if (isMockPayment) {
            console.log('🧪 Mock payment detected - skip signature validation');
        }

        // Xác thực chữ ký (bỏ qua nếu là mock)
        if (!isMockPayment) {
            const isValid = vnpayService.verifyReturnUrl(vnpayParams);
            if (!isValid) {
                console.error('❌ VNPay signature invalid');
                return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/kham-dinh-ky?payment=invalid`);
            }
        }

        const orderId = vnpayParams.vnp_TxnRef;
        const responseCode = isMockPayment ? '00' : vnpayParams.vnp_ResponseCode;
        const transactionId = vnpayParams.vnp_TransactionNo || `MOCK${Date.now()}`;
        const amount = isMockPayment ? 0 : (parseInt(vnpayParams.vnp_Amount) / 100);

        console.log('📋 Payment info:', { orderId, responseCode, transactionId, amount, isMock: isMockPayment });

        // Lấy ID thanh toán từ orderId (format: KDK123)
        const thanhToanId = parseInt(orderId.replace('KDK', ''));
        console.log('🔍 Looking for ThanhToan ID:', thanhToanId);

        // ✅ Retry logic để tránh race condition
        let thanhToan = null;
        let retryCount = 0;
        const maxRetries = 3;

        while (!thanhToan && retryCount < maxRetries) {
            thanhToan = await ThanhToan.findByPk(thanhToanId, {
                include: [{
                    model: KhamDinhKy,
                    as: 'khamDinhKy',
                    required: false
                }]
            });

            if (!thanhToan && retryCount < maxRetries - 1) {
                console.log(`⏳ Retry ${retryCount + 1}/${maxRetries} - waiting 200ms...`);
                await new Promise(resolve => setTimeout(resolve, 200));
            }

            retryCount++;
        }

        console.log('📦 ThanhToan found:', thanhToan ? `ID ${thanhToan.id}, Status: ${thanhToan.trang_thai}` : 'NOT FOUND');

        if (!thanhToan) {
            console.error('❌ Không tìm thấy thanh toán sau', maxRetries, 'lần thử:', orderId);
            return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/kham-dinh-ky?payment=notfound`);
        }

        // Kiểm tra đã thanh toán chưa
        if (thanhToan.trang_thai === 'Đã thanh toán') {
            console.log('⚠️ Thanh toán đã được xử lý trước đó');
            return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/kham-dinh-ky?payment=success&id=${thanhToan.kham_dinh_ky_id}`);
        }

        // Xử lý kết quả thanh toán
        if (responseCode === '00') {
            // Thanh toán thành công
            await sequelize.transaction(async (t) => {
                // Cập nhật thanh toán
                await thanhToan.update({
                    trang_thai: 'Đã thanh toán',
                    transaction_id: transactionId,
                    payment_metadata: vnpayParams,
                    ngay_thanh_toan: new Date()
                }, { transaction: t });

                // Kích hoạt chương trình khám định kỳ
                await KhamDinhKy.update({
                    trang_thai: 'Đang hoạt động'
                }, {
                    where: { id: thanhToan.kham_dinh_ky_id },
                    transaction: t
                });

                console.log('✅ Thanh toán khám định kỳ thành công:', thanhToanId);
            });

            return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/kham-dinh-ky?payment=success&id=${thanhToan.kham_dinh_ky_id}`);
        } else {
            // Thanh toán thất bại
            await thanhToan.update({
                trang_thai: 'Thất bại',
                transaction_id: transactionId,
                payment_metadata: vnpayParams
            });

            console.log('❌ Thanh toán khám định kỳ thất bại:', responseCode);
            return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/kham-dinh-ky?payment=failed&code=${responseCode}`);
        }

    } catch (error) {
        console.error('❌ Lỗi xử lý callback VNPay khám định kỳ:', error);
        return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3000'}/kham-dinh-ky?payment=error`);
    }
};

// ========== KIỂM TRA TRẠNG THÁI THANH TOÁN ==========
exports.kiemTraThanhToan = async (req, res) => {
    try {
        const { kham_dinh_ky_id } = req.params;
        const nguoiDungId = req.nguoiDung?.id;

        if (!nguoiDungId) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        // Tìm thanh toán
        const thanhToan = await ThanhToan.findOne({
            where: { kham_dinh_ky_id },
            include: [{
                model: KhamDinhKy,
                as: 'khamDinhKy',
                required: true,
                include: [{
                    model: BenhNhan,
                    as: 'benhNhan',
                    required: true,
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        where: { id: nguoiDungId }
                    }]
                }]
            }],
            order: [['created_at', 'DESC']]
        });

        if (!thanhToan) {
            return res.status(404).json({
                success: false,
                message: 'Chưa có thanh toán cho chương trình này'
            });
        }

        return res.status(200).json({
            success: true,
            data: {
                id: thanhToan.id,
                trang_thai: thanhToan.trang_thai,
                so_tien: thanhToan.so_tien,
                loai_thanh_toan: thanhToan.loai_thanh_toan,
                transaction_id: thanhToan.transaction_id,
                ngay_thanh_toan: thanhToan.ngay_thanh_toan,
                mo_ta: thanhToan.mo_ta
            }
        });

    } catch (error) {
        console.error('❌ Lỗi kiểm tra thanh toán:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

module.exports = exports;
